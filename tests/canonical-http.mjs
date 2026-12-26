import assert from 'node:assert/strict';
import http from 'node:http';

const local = new URL(process.env.TEST_MAIL_ORIGIN || 'http://127.0.0.1:4173');
const oldHost = 'flat-free-brasil.vercel.app';
const official = 'flatfreebrasil.com.br';
const origin = 'https://' + official;
const check = (host, path) => new Promise((resolve,reject) => {
  const req=http.request(new URL(path,local),{headers:{Host:host}},res=>{
    let body='';
    res.setEncoding('utf8');
    res.on('data',chunk=>body+=chunk);
    res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,body}));
  });
  req.on('error',reject);
  req.end();
});
const sitemap=await check(official,'/sitemap.xml');
assert.equal(sitemap.status,200);
const paths=[...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
assert(paths.length>=15);
for(const path of [...new Set([...paths,'/sitemap.xml','/solicitar'])]){
  const target=await check(official,path);
  assert.equal(target.status,200,'official '+path);
  const migrated=await check(oldHost,path);
  assert.equal(migrated.status,308,'legacy '+path);
  assert.equal(migrated.headers.location,origin+path,'same corresponding destination '+path);
}
for(const path of ['/calculadora?medida=295%2F80&quantidade=12','/solicitar?perfil=frota&utm_source=teste']){
  const migrated=await check(oldHost,path);
  assert.equal(migrated.status,308,path);
  assert.equal(migrated.headers.location,origin+path,'preserved query '+path);
}
for(const path of ['/frotas','/calculadora','/solicitar']){
  const migrated=await check(oldHost,path+'/');
  assert.equal(migrated.status,308);
  assert([path,origin+path].includes(migrated.headers.location),'trailing slash '+path+': '+migrated.headers.location);
}
for(const host of [official,oldHost,'example-preview.vercel.app','flat-free-brasilXvercelYapp']){
  for(const path of ['/app','/mail','/api/mail/status','/robots.txt']){
    const r=await check(host,path);
    assert.equal(r.status,200,host+' '+path);
    assert(!r.headers.location,host+' session/endpoint unchanged '+path);
    if(path==='/mail')assert(r.headers['x-robots-tag'].includes('noindex'));
  }
  const r=await check(host,'/api/solicitar');
  assert.equal(r.status,405,'API route not redirected '+host);
  if(host!==oldHost)assert.equal((await check(host,'/calculadora')).status,200,host+' no unexpected redirect');
}
const www=await check('www.flatfreebrasil.com.br','/calculadora');
assert.equal(www.status,308);
assert.equal(www.headers.location,origin+'/calculadora');
assert.equal((await check(oldHost,'/nao-existe')).status,404);
// Preserve the published search intent and conversion paths without changing canonical URLs.
const product = (await check(official, '/produto')).body;
assert(product.includes('Vacina de pneu é a mesma coisa que selante preventivo?'));
assert(product.includes('Isso não torna o pneu imune a furos'));
assert(product.includes('href="/calculadora"'));
const vehicle = (await check(official, '/meu-veiculo')).body;
assert.match(vehicle, /<title>Selante para pneus de carro \| Flat Free Brasil<\/title>/);
assert.match(vehicle, /<h1[^>]*>Selante para pneus de carro,/);
assert(vehicle.includes('href="/solicitar?perfil=particular&amp;interesse=onde-aplicar"'));
assert(vehicle.includes('href="/calculadora"'));
const fleets = (await check(official, '/frotas')).body;
assert.match(fleets, /<title>Selante para pneus de caminhão e frotas \| Flat Free Brasil<\/title>/);
assert.match(fleets, /<h1[^>]*>Selante para pneus de caminhões/);
assert(fleets.includes('href="/solicitar?perfil=frota&amp;interesse=produto"'));
assert(fleets.includes('href="/calculadora"'));
console.log('Organic page titles, product FAQ and conversion links: passed.');
console.log('Canonical HTTP: '+paths.length+' sitemap URLs, form, query strings, trailing slash, www, unaltered preview/admin/mail/API routes and 404.');

// Quote-only pages must not emit incomplete Product rich-result markup.
function structuredNodes(markup) {
  const nodes=[];
  function visit(x) {
    if (Array.isArray(x)) for (const item of x) visit(item);
    else if (x && typeof x==='object') {
      if (x['@type']) nodes.push(x);
      for (const v of Object.values(x)) visit(v);
    }
  }
  for (const match of markup.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) visit(JSON.parse(match[1]));
  return nodes;
}
const homeNodes=structuredNodes((await check(official,'/')).body);
const productNodes=structuredNodes(product);
assert(homeNodes.some(x=>x['@type']==='WebSite'));
assert(homeNodes.some(x=>x['@type']==='Organization'));
assert(productNodes.some(x=>x['@type']==='WebPage' && x.url===origin+'/produto'));
for (const x of [...homeNodes,...productNodes]) assert(![].concat(x['@type']).includes('Product'),'No incomplete Product markup on quote-only pages');
assert(product.includes('href="/solicitar"'));
console.log('Quote-only structured data and product inquiry links: passed.');
