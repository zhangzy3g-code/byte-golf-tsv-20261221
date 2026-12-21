import*as F from'fs'
let[f]=F.readdirSync('/input'),r=(''+F.readFileSync('/input/'+f)).split('\n'),k=x=>x.split('\t')[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
F.writeFileSync('/output/'+f.slice(0,-2)+'out',r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join('\n')+'\n')
