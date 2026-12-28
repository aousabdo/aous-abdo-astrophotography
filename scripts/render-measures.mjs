// Render just this collection at build time. Other pages retain the usual site entry point.
import {readFile,readdir,writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import path from 'node:path'
import {createServer} from 'vite'
import {createElement} from 'react'
import {renderToString} from 'react-dom/server'

const root=fileURLToPath(new URL('../',import.meta.url))
const client=path.join(root,'dist/client')
const entries=JSON.parse(await readFile(path.join(root,'src/measure/collection.json'),'utf8'))
const assets=path.join(client,'assets')
const styles=[]
for (const file of (await readdir(assets)).filter(f=>f.endsWith('.css')).sort()) {
  const css=await readFile(path.join(assets,file),'utf8')
  if (['.blog-root{','.mm-hero{','KaTeX_Main','.mm-collection{'].some(s=>css.includes(s))) {
    styles.push('<link rel="stylesheet" crossorigin href="/assets/'+file+'">')
  }
}
if(!styles.length) throw new Error('No compiled story styles')
const vite=await createServer({
  root,mode:'production',appType:'custom',logLevel:'error',
  server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true},
})
try {
  const {default:Page}=await vite.ssrLoadModule('/src/measure/MeasurePage.tsx')
  for (const {id,path:route} of entries) {
    const file=path.join(client,route,'index.html')
    const html=await readFile(file,'utf8')
    const slot='<div id="root"></div>'
    if(!html.includes(slot)) throw new Error('No empty mount point at '+route)
    const body=renderToString(createElement(Page,{id}))
    const fallback='<noscript><style>.mm-options,.mm-plain,.mm-select,.mm-range input,.mm-end button{display:none!important}</style></noscript>'
    const ready=html.replace('</head>',()=>styles.filter(tag=>!html.includes(tag)).join('')+fallback+'</head>')
      .replace(slot,()=>'<div id="root" data-measure="'+id+'">'+body+'</div>')
    await writeFile(file,ready)
  }
} finally {
  await vite.close()
}
