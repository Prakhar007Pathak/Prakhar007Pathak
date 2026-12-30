import fs from 'node:fs'
const user='Prakhar007Pathak'
let calendar,languages={}
 async function api(query,variables={}){
 const res=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({query,variables:{user,...variables}})})
 if(!res.ok)throw Error('GitHub '+res.status)
 const {data,errors}=await res.json()
 if(errors)throw Error(JSON.stringify(errors))
 return data.user
 }
 const info=await api('query($user:String!){user(login:$user){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount weekday}}}} repositories(first:100,privacy:PUBLIC,isFork:false,ownerAffiliations:[OWNER],orderBy:{field:UPDATED_AT,direction:DESC}){nodes{primaryLanguage{name}}}}}')
 calendar=info.contributionsCollection.contributionCalendar
 for(const r of info.repositories.nodes)if(r.primaryLanguage){const l=r.primaryLanguage.name;languages[l]=(languages[l]||0)+1} 
let activity=''
if(calendar){
 let cells='',path=[]
 calendar.weeks.forEach((w,i)=>w.contributionDays.forEach(d=>{
 const x=12+i*17,y=12+d.weekday*17,n=d.contributionCount
 cells+='<rect x="'+x+'" y="'+y+'" width="14" height="14" rx="3" fill="'+['#1b3049','#255990','#378ade','#54c4db','#72f8d9'][n===0?0:n<3?1:n<6?2:n<10?3:4]+'"/>'
 if(n)path.push((x+7)+' '+(y+7))
 }))
 const line=path.length>1?'<path d="M'+path.join(' L')+'" pathLength="100" stroke="#fff" stroke-linecap="round" stroke-width="5" fill="none" stroke-dasharray="1.6 100"><animate attributeName="stroke-dashoffset" from="1.6" to="-100" dur="32s" repeatCount="indefinite"/></path>':''
 fs.writeFileSync('assets/activity.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(calendar.weeks.length*17+21)+' 140"><rect width="100%" height="100%" rx="10" fill="#0a1222"/>'+cells+line+'</svg>')
 activity+='\n\n![GitHub contribution calendar](assets/activity.svg)\n\n'+calendar.totalContributions+' contributions in the past year. Darker squares indicate less activity.'
 if(Object.keys(languages).length)activity+='\n\nPrimary languages by repository (up to 100 recently updated public, non-fork projects) · '+Object.entries(languages).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([l,n])=>l+' '+n).join(' · ')
}
let md=fs.readFileSync('README.md','utf8')
for(const [key,value] of Object.entries({activity})){
 const start='<!-- '+key+':start -->',end='<!-- '+key+':end -->'
 if(md.indexOf(start)<0||md.indexOf(end)<md.indexOf(start))throw Error('Missing markers')
 md=md.slice(0,md.indexOf(start)+start.length)+'\n\n'+value.trim()+'\n\n'+md.slice(md.indexOf(end))
}
fs.writeFileSync('README.md',md)

