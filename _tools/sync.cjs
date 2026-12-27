// Run with node _tools/sync.cjs. No packages or network required.
const fs = require('node:fs')
const path = require('node:path')
const { publications, renderPublications } = require('../assets/publications.js')
const articles = require('../assets/news.js')
process.chdir(path.resolve(__dirname, '..'))
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r\n','\n')
const write = (file,content) => {
  fs.mkdirSync(path.dirname(file), {recursive:true})
  fs.writeFileSync(file, content.trimEnd()+'\n')
}
const origin = 'https://' + read('CNAME').trim() + '/'
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const plain = html => html.replaceAll('<br>', ' / ').replace(/<[^>]+>/g,'').replaceAll('&amp;','&').trim()
const summary = text => text.length > 160 ? text.slice(0,157).replace(/\s+\S*$/,'')+'…' : text
const urls = []
const items = articles.map(row => {
  const [,date,body] = row.match(/<time>(.*?)<\/time>\s*<div>([\s\S]*?)<\/div>/)
  const iso = new Date(date+' UTC').toISOString().slice(0,10)
  return {date,body,iso,route:'news/'+iso.replaceAll('-','')+'/'}
})
for(const keys of [items.map(i=>i.iso),publications.map(p=>p.id)]) {
  if(new Set(keys).size !== keys.length) throw Error('Duplicate news dates or paper IDs')
}
function fill(html,key,content,script,attributes = '') {
  const start='    <!-- '+key+' -->', end='    <!-- /'+key+' -->'
  const i=html.indexOf(start), j=html.indexOf(end)
  if(i<0||j<=i) throw Error('Missing markers for '+key)
  return html.slice(0,i)+[start,'    <div class="entries">',content,'    </div>','    <script src="'+script+'"'+attributes+'></script>',end].join('\n')+html.slice(j+end.length)
}
function page(route,html,title,description,schema) {
  const url=origin+route
  const file=route==='404.html'?route:route+'index.html'
  const tags = [
    '<meta name="description" content="'+escape(description)+'">',
    '<meta name="author" content="Qingsong Yan">',
    '<link rel="alternate" type="application/atom+xml" title="Qingsong Yan · News" href="'+origin+'feed.xml">'
  ]
  if(route==='404.html') tags.push('<meta name="robots" content="noindex">')
  else {
    urls.push(url)
    tags.push('<link rel="canonical" href="'+url+'">')
    for(const [key,value] of Object.entries({
      type:'website',title,description,url,site_name:'Qingsong Yan',image:origin+'assets/img/share.png',
      'image:width':'1200','image:height':'630','image:alt':'Qingsong Yan · 3D Reconstruction Engineer · Trefoil point cloud'
    })) tags.push('<meta property="og:'+key+'" content="'+escape(value)+'">')
    tags.push('<meta name="twitter:card" content="summary_large_image">')
    tags.push('<meta name="twitter:creator" content="@yanqswhu">')
    if(schema)tags.push('<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...schema}).replaceAll('<','\\u003c')+'</script>')
  }
  const head='<title>'+escape(title)+'</title>\n  '+tags.join('\n  ')+'\n  '
  html=html.replace(/<title>[\s\S]*?(?=<link rel="icon")/,()=>head)
  write(file,html)
}
let home=fill(read('index.html'),'latest',articles.slice(0,3).join('\n'),'assets/news.js',' data-limit="3"')
home=fill(home,'selected',renderPublications(true),'assets/publications.js',' data-selected')
page('',home,'Qingsong Yan · 3D Reconstruction Engineer',
  'Qingsong Yan (颜青松) works on photogrammetry, neural rendering and 3D Gaussian Splatting at XGRIDS. Explore selected research, publications and news.',
  {'@type':'ProfilePage',url:origin,mainEntity:{'@type':'Person','@id':origin+'#person',name:'Qingsong Yan',alternateName:'颜青松',
    url:origin,image:origin+'assets/img/prof_pic-480.webp',jobTitle:'3D Reconstruction Engineer',
    worksFor:{'@type':'Organization',name:'XGRIDS'},alumniOf:{'@type':'CollegeOrUniversity',name:'Wuhan University'},
    sameAs:['https://scholar.google.com/citations?user=QHT-c8AAAAAJ','https://github.com/yanqswhu','https://www.linkedin.com/in/qingsong-yan-a20630151','https://twitter.com/yanqswhu']}})
page('publications/',fill(read('publications/index.html'),'catalog',renderPublications(),'../assets/publications.js'),
  'Publications · Qingsong Yan','Search research by Qingsong Yan and collaborators on multi-view stereo, neural radiance fields, photogrammetry and 3D Gaussian Splatting.',
  {'@type':'ItemList',itemListElement:[...publications].sort((a,b)=>b.year-a.year).map((p,i)=>({
    '@type':'ListItem',position:i+1,item:{'@type':'ScholarlyArticle',name:plain(p.title),datePublished:String(p.year),
    url:origin+'publications/#'+encodeURIComponent(p.id),sameAs:p.venue.match(/href="(https:[^"]+)"/)?.[1]}}))})
const archive=fill(read('news/index.html'),'archive',articles.join('\n'),'../assets/news.js')
page('news/',archive,'News · Qingsong Yan','Research updates, talks, awards, education and professional experience of Qingsong Yan.')
for(const {date,iso,route,body} of items) {
  const detail=archive.replace(/(href|src)="\.\.\//g,'$1="../../').replace(/<main>[\s\S]*?<\/main>/,()=>
    '<main>\n  <section><h1>'+date+'</h1><p>'+body+'</p><a href="../index.html">← All news</a></section>\n</main>')
  page(route,detail,date+' · Qingsong Yan',summary(plain(body)))
}
page('404.html',read('404.html'),'Page not found · Qingsong Yan','Page not found.')
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>')
const entries=items.map(({iso,body,route})=>`  <entry>
    <id>${origin+route}</id>
    <link href="${origin+route}"/>
    <updated>${iso}T00:00:00Z</updated>
    <title>${escape(summary(plain(body)))}</title>
    <content type="html">${escape(body)}</content>
  </entry>`)
write('feed.xml',`<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <id>${origin}feed.xml</id>
  <link href="${origin}feed.xml" rel="self"/>
  <link href="${origin}news/"/>
  <title>Qingsong Yan · News</title>
  <author><name>Qingsong Yan</name></author>
  <updated>${items[0].iso}T00:00:00Z</updated>
${entries.join('\n')}
</feed>`)
console.log(publications.length+' papers, '+items.length+' updates, '+urls.length+' URLs')
