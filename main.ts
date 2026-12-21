import{readdirSync as R,readFileSync as F,writeFileSync as W}from"fs"
let{MAKEFUN_INPUT_DIR:d="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,f=R(d)[0]
W(o+"/"+f.slice(0,-2)+"out",(F(d+"/"+f)+"").slice(0,-1).split`\n`.map(x=>[x.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0)),x]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]).map(x=>x[1]).join`\n`+"\n")
