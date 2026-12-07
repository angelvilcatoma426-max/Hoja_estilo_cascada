/* Genera css/frameworks/*.scoped.css: Bootstrap y Materialize "encerrados" en .fw-bs / .fw-mz
   uso: node scripts/scope-frameworks.js   (requiere: npm i bootstrap materialize-css postcss postcss-prefix-selector) */
const postcss=require('postcss'),prefix=require('postcss-prefix-selector'),fs=require('fs');
async function run(inp,out,scope){
  let css=fs.readFileSync(inp,'utf8');
  const r=await postcss([prefix({prefix:scope,transform(prefix,selector,prefixed){
    if(/^(:root|html|body)(?![\w-])/.test(selector)) return selector.replace(/^(:root|html|body)/,prefix);
    if(selector.startsWith('[data-bs-theme')) return prefix+selector;
    return prefixed;
  }})]).process(css,{from:undefined});
  let res=r.css;
  // El CSS propio ya define .card (style.css). En Materialize la tarjeta se renombra a .mz-card
  // para que no se mezclen los estilos de las dos.
  if(scope==='.fw-mz') res=res.replace(/\.card(?![\w-])/g,'.mz-card');
  fs.writeFileSync(out,res);console.log(out,res.length);
}
(async()=>{
 fs.mkdirSync('css/frameworks',{recursive:true});
 await run('node_modules/bootstrap/dist/css/bootstrap.min.css','css/frameworks/bootstrap.scoped.css','.fw-bs');
 await run('node_modules/materialize-css/dist/css/materialize.min.css','css/frameworks/materialize.scoped.css','.fw-mz');
})();
