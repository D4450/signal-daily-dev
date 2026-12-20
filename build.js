import fs from 'node:fs'
const read = name => fs.readFileSync('ui/'+name,'utf8')
const page=read('index.html')
  .replace('/*styles*/',()=>read('style.css'))
  .replace('/*client*/',()=>read('client.js'))
fs.cpSync('public','dist',{recursive:true})
fs.writeFileSync('dist/index.html',page)
// Three lightweight, scalable monochrome covers for the release feed.
const f = n => n.toFixed(1)
for (const kind of ['model','paper','tool']){
  let paths=''
  if(kind==='model'){
    for(let i=0;i<100;i++){
      paths+='<ellipse cx="300" cy="300" rx="239" ry="106" transform="rotate('+i*1.8+' 300 300)"/>'
    }
  }else if(kind==='paper'){
    for(let i=0;i<90;i++){
      let d=''
      for(let j=0;j<=100;j++){
        const x=j*5.6+20,y=184+i*3.4-145*Math.exp(-(((j-44-i*.17)/17)**2+((i-34)/28)**2))+38*Math.cos(i*.06+j*.07)
        d+=(j?'L':'M')+f(x)+' '+f(y)
      }
      paths+='<path d="'+d+'"/>'
    }
  }else{
    for(let i=0;i<36;i++){
      paths+='<path fill="black" transform="translate(0 '+(i*6.6)+')" d="M300 73 516 181 300 289 84 181Z"/>'
    }
  }
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><g fill="none" stroke="white" stroke-width="1.5">'+paths+'</g></svg>'
  fs.writeFileSync('dist/'+kind+'.svg',svg)
}
