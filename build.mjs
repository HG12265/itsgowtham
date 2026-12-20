import fs from 'node:fs'
const host = new URL(process.env.CF_PAGES_URL || 'https://itsgowtham.pages.dev').hostname
const project = host.split('.').slice(-3).join('.')
const origin = process.env.PORTFOLIO_ORIGIN || 'https://' + project
const base = new URL(origin).origin + '/'
fs.cpSync('public','dist',{recursive:true})
for(const file of ['index.html','robots.txt','sitemap.xml']){
 const path='dist/'+file
 fs.writeFileSync(path,fs.readFileSync(path,'utf8').replaceAll('https://portfolio.example/',base))
}
console.log('Built site for '+base)
