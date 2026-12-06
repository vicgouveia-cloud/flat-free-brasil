'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import HomeNav from '@/components/HomeNav'
import PublicFooter from '@/components/PublicFooter'
import { getOrders, saveOrders, uuid } from '@/lib/storage'
import { ozToLiters, ozToBucketsCeil, formatDoses } from '@/lib/dosage'
import type {
  Order,
  OrderItem,
  PendingOrderItem,
  PendingDosageReason,
  OrderDosageSource,
} from '@/lib/types'

interface CalcItem {
  medida: string
  quantidade: number
  doseUnitOz: number | null
  totalOz: number
  pendingReason?: PendingDosageReason
  dosageSource?: OrderDosageSource
  usageClass?: 'light_road' | 'heavy_road' | 'slow_machinery'
  rawCalculatedDose?: number
}

function normalizePendingReason(value: unknown): PendingDosageReason | undefined {
  return value === 'unknown_measure' ||
    value === 'needs_usage_class' ||
    value === 'insufficient_geometry' ||
    value === 'historical_conflict' ||
    value === 'needs_review'
    ? value
    : undefined
}

function normalizeDosageSource(value: unknown): OrderDosageSource | undefined {
  return value === 'table' || value === 'estimated' || value === 'technical'
    ? value
    : undefined
}

function normalizeUsageClass(value: unknown): CalcItem['usageClass'] {
  return value === 'light_road' || value === 'heavy_road' || value === 'slow_machinery'
    ? value
    : undefined
}

function SolicitarForm() {
  const searchParams = useSearchParams()
  const [calcItems, setCalcItems] = useState<CalcItem[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [website, setWebsite] = useState('')
  const [interest, setInterest] = useState<'geral' | 'produto' | 'gestao' | 'onde-aplicar' | 'parceria'>('geral')
  const [form, setForm] = useState({
    perfil: 'frota',
    nomeEmpresa: '', razaoSocial: '', cnpj: '',
    nomeResponsavel: '', email: '', telefone: '',
    endereco: '', cidade: '', estado: '', cep: '',
    observacoes: '',
  })

  useEffect(() => {
    const perfil = searchParams.get('perfil')
    const interesse = searchParams.get('interesse')
    if (perfil === 'frota' || perfil === 'particular' || perfil === 'parceiro') {
      setForm(prev => ({ ...prev, perfil }))
    }
    if (interesse === 'produto' || interesse === 'gestao' || interesse === 'onde-aplicar' || interesse === 'parceria') {
      setInterest(interesse)
    }

    const calc = searchParams.get('calc')
    if (calc) {
      try {
        const raw = JSON.parse(decodeURIComponent(calc))
        const normalized: CalcItem[] = raw.map((item: any) => ({
          medida: String(item.medida || ''),
          quantidade: Number(item.quantidade) || 1,
          doseUnitOz:
            item.doseUnitOz !== undefined
              ? item.doseUnitOz
              : item.appliedDose !== undefined
              ? item.appliedDose
              : item.doseUnit !== undefined
              ? item.doseUnit
              : item.doses !== undefined
              ? item.doses
              : null,
          totalOz:
            item.totalOz !== undefined
              ? Number(item.totalOz) || 0
              : item.lineTotalDoses !== undefined
              ? Number(item.lineTotalDoses) || 0
              : item.totalDoses !== undefined
              ? Number(item.totalDoses) || 0
              : 0,
          pendingReason: normalizePendingReason(item.pendingReason),
          dosageSource: normalizeDosageSource(item.dosageSource),
          usageClass: normalizeUsageClass(item.usageClass),
          rawCalculatedDose:
            Number.isFinite(Number(item.rawCalculatedDose))
              ? Number(item.rawCalculatedDose)
              : undefined,
        }))
        setCalcItems(normalized)
      } catch {}
    }
  }, [searchParams])

  const totalOz = calcItems.reduce((s, i) => s + (i.doseUnitOz !== null ? i.totalOz : 0), 0)

  const serviceContext =
    form.perfil === 'particular'
      ? {
          title: 'Consultar atendimento na minha região',
          description: 'Informe seus dados, cidade e, se possível, a medida dos pneus. A equipe poderá orientar sobre revenda ou aplicação na sua região.',
          submit: 'Solicitar orientação de atendimento',
        }
      : form.perfil === 'parceiro'
      ? {
          title: 'Fornecimento para revenda ou aplicação',
          description: 'Informe os dados do seu estabelecimento e como pretende trabalhar com Flat Free: aplicação, revenda ou as duas opções.',
          submit: 'Solicitar fornecimento',
        }
      : interest === 'gestao'
      ? {
          title: 'Acesso à gestão de pneus',
          description: 'Informe os dados da empresa para conversarmos sobre organização da frota, leituras, histórico e acompanhamento de testes.',
          submit: 'Solicitar acesso à gestão',
        }
      : {
          title: 'Flat Free para sua frota',
          description: 'Informe os dados da operação para conversar sobre compra direta, dosagem ou início de um teste piloto.',
          submit: 'Solicitar atendimento para a frota',
        }
  const hasPendingDosage = calcItems.some(i => i.doseUnitOz === null)
  const hasEstimatedDosage = calcItems.some(i => i.dosageSource === 'estimated')
  const totalLabel = hasPendingDosage
    ? 'Total parcial'
    : hasEstimatedDosage
    ? 'Total estimado'
    : 'Total de referência'

  function updateForm(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (field === 'perfil') {
      setInterest(value === 'particular' ? 'onde-aplicar' : value === 'parceiro' ? 'parceria' : 'produto')
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    const itens: OrderItem[] = calcItems
      .filter(i => i.doseUnitOz !== null)
      .map(i => ({
        medida: i.medida,
        quantidade: i.quantidade,
        doseUnitOz: i.doseUnitOz!,
        totalOz: i.totalOz,
        ...(i.dosageSource ? { dosageSource: i.dosageSource } : {}),
        ...(i.dosageSource === 'estimated' && i.usageClass
          ? {
              operationalBasis: {
                method: 'operational_class' as const,
                usageClass: i.usageClass,
                ...(i.rawCalculatedDose !== undefined
                  ? { calculatedDoseBeforeRounding: i.rawCalculatedDose }
                  : {}),
              },
            }
          : {}),
      }))

    const itensPendentes: PendingOrderItem[] = calcItems
      .filter(i => i.doseUnitOz === null)
      .map(i => ({
        medida: i.medida,
        quantidade: i.quantidade,
        status: 'pendente_confirmacao_dosagem',
        ...(i.pendingReason ? { reason: i.pendingReason } : {}),
      }))

    const initialStatus: Order['status'] = itensPendentes.length > 0 ? 'pendente_dosagem' : 'solicitado'
    const today = new Date().toISOString().split('T')[0]

    const contactName = form.perfil === 'particular' ? form.nomeResponsavel : form.nomeEmpresa

    const order: Order = {
      id: uuid(),
      companyId: 'manual',
      data: today,
      itens,
      ...(itensPendentes.length > 0 ? { itensPendentes } : {}),
      quantidadeEstimadaProduto: totalOz,
      enderecoEntrega: form.endereco,
      cidade: form.cidade,
      estado: form.estado,
      cep: form.cep,
      nomeEmpresa: contactName,
      razaoSocial: form.perfil !== 'particular' ? form.razaoSocial || undefined : undefined,
      cnpj: form.perfil !== 'particular' ? form.cnpj || undefined : undefined,
      nomeResponsavel: form.nomeResponsavel,
      email: form.email,
      telefone: form.telefone,
      observacoes: form.observacoes || undefined,
      status: initialStatus,
      statusHistory: [{ status: initialStatus, date: today }],
    }
    const existing = getOrders()
    saveOrders([...existing, order])

    try {
      const response = await fetch('/api/solicitar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          website,
          Perfil: form.perfil === 'frota' ? 'Empresa / frota' : form.perfil === 'particular' ? 'Veículo particular' : 'Instalador / revendedor',
          Interesse_inicial: interest === 'produto' ? 'Produto / teste na frota' : interest === 'gestao' ? 'Acesso à gestão de pneus' : interest === 'onde-aplicar' ? 'Onde comprar / aplicar no veículo' : interest === 'parceria' ? 'Compra para aplicar / revender' : 'Atendimento geral',
          Nome_ou_empresa: contactName,
          Razao_social: form.perfil !== 'particular' ? form.razaoSocial || 'Não informado' : 'Não se aplica',
          CNPJ: form.perfil !== 'particular' ? form.cnpj || 'Não informado' : 'Não se aplica',
          Responsavel: form.nomeResponsavel,
          Email: form.email,
          Telefone: form.telefone,
          Cidade: form.cidade,
          Estado: form.estado,
          Endereco: form.endereco || 'Não informado',
          CEP: form.cep || 'Não informado',
          Itens_calculados: calcItems.length ? calcItems.map(i => `${i.quantidade}x ${i.medida}`).join(', ') : 'Nenhum',
          Quantidade_referencia_oz: totalOz || 'Não calculada',
          Observacoes: form.observacoes || 'Sem observações',
        }),
      })
      if (!response.ok) throw new Error('Falha no envio')
      setSubmitted(true)
    } catch {
      alert('Sua solicitação foi registrada neste navegador, mas não conseguimos enviá-la para atendimento agora. Tente novamente em instantes.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <i className="fas fa-circle-check" style={{ fontSize: '3rem', color: 'var(--color-industrial-lime)', display: 'block', marginBottom: '1rem' }} />
        <h2 style={{ fontWeight: 800, marginBottom: '0.75rem' }}>Solicitação registrada!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Recebemos seus dados para iniciar o atendimento. Nossa equipe poderá confirmar aplicação, quantidade, disponibilidade e próximos passos.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link href="/" className="btn btn-primary">Voltar ao Início</Link>
          <Link href="/calculadora" className="btn btn-outline">Nova consulta de dosagem</Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
      </div>
      {calcItems.length > 0 && (
        <div className="card" style={{ marginBottom: '1.5rem', background: 'rgba(255,92,0,0.05)', border: '1px solid rgba(255,92,0,0.2)' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}><i className="fas fa-calculator" /> Itens da Calculadora</h3>
          <table className="table" style={{ marginBottom: '0.75rem' }}>
            <thead>
              <tr><th>Medida</th><th>Qtd. Pneus</th><th>Por Pneu</th><th>Total</th></tr>
            </thead>
            <tbody>
              {calcItems.map((item, i) => (
                <tr key={i}>
                  <td>{item.medida}</td>
                  <td>{item.quantidade}</td>
                  <td>{item.doseUnitOz !== null ? formatDoses(item.doseUnitOz) : 'Consultar dosagem'}</td>
                  <td>{item.doseUnitOz !== null && item.totalOz > 0 ? formatDoses(item.totalOz) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {totalOz > 0 && (
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <strong>{totalLabel}:</strong> {formatDoses(totalOz)} ≈ {ozToLiters(totalOz).toFixed(1).replace('.', ',')} L —
              {' '}<strong>{ozToBucketsCeil(totalOz)} {ozToBucketsCeil(totalOz) === 1 ? 'balde' : 'baldes'}</strong> para pedido
            </p>
          )}
        </div>
      )}

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>{serviceContext.title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{serviceContext.description}</p>
        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="form-label" htmlFor="perfil">Perfil de atendimento *</label>
          <select id="perfil" name="perfil" className="form-control" value={form.perfil} onChange={e => updateForm('perfil', e.target.value)}>
            <option value="frota">Empresa / frota</option>
            <option value="particular">Veículo particular</option>
            <option value="parceiro">Revenda ou aplicação</option>
          </select>
        </div>
        <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>{form.perfil === 'particular' ? 'Seus dados' : 'Dados de contato'}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem' }}>
          {([
            ...(form.perfil !== 'particular'
              ? ([['nomeEmpresa', 'Empresa / estabelecimento *', 'text', true]] as const)
              : []),
            ['nomeResponsavel', form.perfil === 'particular' ? 'Nome *' : 'Nome do responsável *', 'text', true],
            ['email', 'E-mail *', 'email', true],
            ['telefone', 'Telefone *', 'tel', true],
          ] as const).map(([field, label, type, req]) => (
            <div key={field} className="form-group">
              <label className="form-label" htmlFor={field}>{label}</label>
              <input id={field} name={field} type={type} className="form-control" required={req}
                autoComplete={field === 'nomeEmpresa' ? 'organization' : field === 'nomeResponsavel' ? 'name' : field === 'telefone' ? 'tel' : 'email'}
                value={(form as Record<string, string>)[field]}
                onChange={e => updateForm(field, e.target.value)} />
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '0.4rem' }}>Localização</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
          Informe cidade e estado para orientar o atendimento na sua região.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="cidade">Cidade *</label>
            <input id="cidade" name="cidade" autoComplete="address-level2" type="text" className="form-control" required value={form.cidade} onChange={e => updateForm('cidade', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="estado">Estado *</label>
            <input id="estado" name="estado" autoComplete="address-level1" type="text" className="form-control" required maxLength={2} value={form.estado} onChange={e => updateForm('estado', e.target.value)} />
          </div>
        </div>
        <details style={{ marginTop: '1rem' }}>
          <summary style={{ cursor: 'pointer', fontWeight: 600 }}>Dados complementares (opcional)</summary>
          <p style={{ color: 'var(--text-secondary)', margin: '0.75rem 0' }}>Preencha apenas se quiser adiantar informações para o atendimento.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem' }}>
            {([
              ...(form.perfil !== 'particular'
                ? ([['razaoSocial', 'Razão social', 'organization'], ['cnpj', 'CNPJ', 'off']] as const)
                : []),
              ['endereco', 'Endereço', 'street-address'],
              ['cep', 'CEP', 'postal-code'],
            ] as const).map(([field, label, autoComplete]) => (
              <div key={field} className="form-group">
                <label className="form-label" htmlFor={field}>{label}</label>
                <input id={field} name={field} type="text" className="form-control" autoComplete={autoComplete}
                  value={form[field]} onChange={e => updateForm(field, e.target.value)} />
              </div>
            ))}
          </div>
        </details>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="observacoes">Observações (opcional)</label>
          <textarea id="observacoes" name="observacoes" className="form-control" rows={4} value={form.observacoes}
            onChange={e => updateForm('observacoes', e.target.value)}
            placeholder={form.perfil === 'parceiro' ? 'Conte sobre seu estabelecimento, serviços e interesse em aplicar, revender ou fazer as duas coisas...' : form.perfil === 'particular' ? 'Se quiser, informe veículo, medida dos pneus ou outra informação que ajude no atendimento...' : 'Conte um pouco sobre a frota, veículos, pneus ou objetivo do teste...'} />
        </div>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
        Após o envio, a equipe entrará em contato pelos dados informados para orientar os próximos passos. Consulte nossa <Link href="/privacidade" style={{ textDecoration: 'underline' }}>Política de Privacidade</Link>.
      </p>
      <button type="submit" disabled={submitting} className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', opacity: submitting ? 0.7 : 1 }}>
        <i className={submitting ? 'fas fa-spinner fa-spin' : 'fas fa-paper-plane'} /> {submitting ? 'Enviando...' : serviceContext.submit}
      </button>
    </form>
  )
}

export default function SolicitarPage() {
  return (
    <>
      <HomeNav />
      <main id="conteudo-principal" tabIndex={-1} style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '3rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ marginBottom: '2rem' }}>
            <span className="section-tag">Atendimento Flat Free</span>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Montserrat', marginTop: '0.5rem', marginBottom: '0.5rem' }}>Solicite atendimento</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Esta etapa registra seu interesse para contato e orientação. Nenhum pagamento é processado aqui.</p>
          </div>
          <Suspense fallback={<div>Carregando...</div>}>
            <SolicitarForm />
          </Suspense>
        </div>
      </main>
      <PublicFooter />
    </>
  )
}