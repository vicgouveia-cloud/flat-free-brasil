import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const nextServer = pathToFileURL(require.resolve('next/server')).href;
const source = readFileSync(new URL('../app/api/solicitar/route.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText.replace(/from ['"]next\/server['"]/g, `from '${nextServer}'`);
const { POST } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const realFetch = globalThis.fetch;
const previousEndpoint = process.env.FORMSPREE_ENDPOINT;
afterEach(() => {
  globalThis.fetch = realFetch;
  if (previousEndpoint === undefined) delete process.env.FORMSPREE_ENDPOINT;
  else process.env.FORMSPREE_ENDPOINT = previousEndpoint;
});
const valid = { Perfil: 'Veículo particular', Nome_ou_empresa: 'Contato de teste', Responsavel: 'Contato de teste', Email: 'test@example.com', Telefone: '11999990000', Cidade: 'São Paulo', Estado: 'SP' };
const request = body => new Request('https://flatfreebrasil.com.br/api/solicitar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
function noNetwork() { globalThis.fetch = async () => { throw new Error('Unexpected network call'); }; }
test('incomplete public contact rejects before contacting provider', async () => {
  noNetwork(); assert.equal((await POST(request({}))).status, 400);
});
test('contact honeypot never reaches the provider', async () => {
  noNetwork(); assert.equal((await POST(request({ website: 'spam' }))).status, 200);
});
test('public contact requires an explicit Formspree destination', async () => {
  noNetwork(); delete process.env.FORMSPREE_ENDPOINT;
  assert.equal((await POST(request(valid))).status, 503);
  process.env.FORMSPREE_ENDPOINT = 'https://unrelated.example/f/abc';
  assert.equal((await POST(request(valid))).status, 503);
});
test('one personal name reaches the public provider with calculated items', async () => {
  const endpoint = 'https://formspree.io/f/testEndpoint'; process.env.FORMSPREE_ENDPOINT = endpoint;
  const calls = []; globalThis.fetch = async (url, options) => { calls.push({ url, options }); return new Response('{}', { status: 200 }); };
  const response = await POST(request({ ...valid, Itens_calculados: '10x 295/80 R22,5', Quantidade_referencia_oz: 320 }));
  assert.equal(response.status, 200); assert.equal(calls.length, 1); assert.equal(calls[0].url, endpoint);
  const body = JSON.parse(calls[0].options.body);
  assert.equal(body.Nome_ou_empresa, valid.Nome_ou_empresa); assert.equal(body.Responsavel, valid.Responsavel);
  assert.equal(body.email, valid.Email); assert.equal(body.Itens_calculados, '10x 295/80 R22,5'); assert.equal(body.Quantidade_referencia_oz, '320');
  assert.equal(calls[0].options.headers.Authorization, undefined);
});
test('provider failure is not reported as contact success', async () => {
  process.env.FORMSPREE_ENDPOINT = 'https://formspree.io/f/testEndpoint';
  globalThis.fetch = async () => new Response('private provider details', { status: 500 });
  const response = await POST(request(valid)); assert.equal(response.status, 502);
  assert.ok(!JSON.stringify(await response.json()).includes('private provider details'));
});
