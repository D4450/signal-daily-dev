import fs from 'node:fs'
const read = name => fs.readFileSync('ui/'+name,'utf8')
const page=read('index.html')
  .replace('/*styles*/',()=>read('style.css'))
  .replace('/*client*/',()=>read('client.js'))
fs.cpSync('public','dist',{recursive:true})
fs.writeFileSync('dist/index.html',page)
