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
console.log('Canonical HTTP: '+paths.length+' sitemap URLs, form, query strings, trailing slash, www, unaltered preview/admin/mail/API routes and 404.');
