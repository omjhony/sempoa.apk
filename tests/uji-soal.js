/* Uji massal pembuat soal: node tests/uji-soal.js [jumlah_paket]  (butuh Playwright)
   Pemeriksa terpisah dari kode aplikasi: jumlah berjalan tidak negatif, kunci jawaban cocok, rentang angka,
   tidak ada angka saling meniadakan, 80 soal per sesi (30 untuk Master), tanpa soal ganda atau jawaban kembar berurutan,
   level sesuai mode, dan paket yang sama selalu menghasilkan soal yang sama. */
const {chromium}=require('playwright');const path=require('path');
const N=+process.argv[2]||2000, WORKERS=4;
(async()=>{const b=await chromium.launch();const t0=Date.now();
const work=async(w)=>{const p=await b.newPage();p.on('pageerror',e=>console.log('pageerror',e.message));
await p.addInitScript(()=>localStorage.setItem('sempoaHelp','1'));
await p.goto('file://'+path.resolve(__dirname,'../www/index.html'));await p.waitForTimeout(300);
return p.evaluate(async({n,w})=>{
 const modes=[['bertahap',3],['campur',3],['sulit',3],['level',1],['level',2],['level',3],['level',4],['level',5],['master',6],['teknik','L'],['teknik','K'],['teknik','B'],['teknik','C'],['teknik','P']];
 const S={packets:0,sessions:0,soal:0,langkah:0,fail:[],det:0,perMode:{}};
 const bad=(m)=>{if(S.fail.length<8)S.fail.push(m)};
 for(let i=0;i<n;i++){
  const [m,lv]=modes[(i+w)%modes.length];SESSIONS=3+((i>>3)%3);MODE=m;if(m==='teknik')TECH=lv;else LVL=lv;body=newBody();buildPacket();
  const pk=PK,key=m+lv+SESSIONS;S.perMode[key]=(S.perMode[key]||0)+1;S.packets++;
  if(pk.sess.length!==SESSIONS)bad('jumlah sesi '+pk.code);
  pk.sess.forEach((s,si)=>{
   S.sessions++;
   if(s.qs.length!==(m==='master'?30:80))bad(`jumlah soal ${pk.code} s${si}: ${s.qs.length}`);
   if(s.an.pass!==s.an.checks.length){S.mutu=S.mutu||{};s.an.checks.filter(c=>!c.ok).forEach(c=>{const k=c.t+' | '+c.d+' | '+s.label.slice(0,28);S.mutu[k]=(S.mutu[k]||0)+1});S.mutuN=(S.mutuN||0)+1}
   if(m==='master'&&s.label!=='Level 6 · Master')bad('label master '+pk.code);
   if(m==='teknik'&&s.label!=='Teknik · '+TEK[lv].n)bad('label teknik '+pk.code);
   if(m==='level'&&!s.label.includes('Level '+lv))bad(`label level ${pk.code}: ${s.label}`);
   const seen=new Set();
   s.qs.forEach((q,qi)=>{
    S.soal++;S.langkah+=q.t.length-1;const t=q.t;
    // pemeriksa independen: jumlah berjalan, rentang, kunci jawaban
    let run=0,ok=true;
    if(!t.length||t.length<2)ok=false;
    for(let k=0;k<t.length;k++){
      if(!Number.isInteger(t[k])||t[k]===0||Math.abs(t[k])>(m==='master'?999:99))ok=false;
      if(k>0&&t[k]===-t[k-1])ok=false;
      run+=t[k];if(run<0)ok=false;
    }
    if(run!==q.a||q.a<1||(m==='master'&&(run>9999||q.fid.length<q.rows-1)))ok=false;
    if(m==='teknik'){const T=TEK[lv],c=q.steps.filter(T.ok).length;S.tk=S.tk||{};const o=S.tk[lv]||(S.tk[lv]={n:0,penuh:0});o.n++;if(c>=q.steps.length)o.penuh++;if(!c||(lv==='L'&&c<q.steps.length)){ok=false}}
    if(!ok)bad(`soal salah ${pk.code} s${si} #${qi+1}: ${t.join(',')} kunci=${q.a} hitung=${run}`);
    const kk=t.join(',');if(seen.has(kk))bad(`soal ganda ${pk.code} s${si} #${qi+1}`);seen.add(kk);
    if(qi>0){const pq=s.qs[qi-1];if(pq.a===q.a)bad(`jawaban kembar berurutan ${pk.code} s${si} #${qi+1}`);if(pq.t.join(',')===kk)bad(`pola kembar ${pk.code}`)}
   });
  });
  if(i%25===0){const sig=JSON.stringify(pk.sess.map(s=>s.qs.map(q=>[q.t,q.a])));buildPacket();if(JSON.stringify(PK.sess.map(s=>s.qs.map(q=>[q.t,q.a])))!==sig)bad('tidak deterministik '+pk.code);else S.det++}
  if(i%40===0)await new Promise(r=>setTimeout(r,0));
 }
 return S},{n:Math.ceil(N/WORKERS),w})};
const R=await Promise.all(Array.from({length:WORKERS},(_,w)=>work(w)));
const T={packets:0,sessions:0,soal:0,langkah:0,det:0,fail:[],mutuN:0,mutu:{}};R.forEach(r=>{for(const k of ['packets','sessions','soal','langkah','det'])T[k]+=r[k];T.mutuN+=r.mutuN||0;for(const [k,v] of Object.entries(r.mutu||{}))T.mutu[k]=(T.mutu[k]||0)+v;T.fail.push(...r.fail)});
console.log(JSON.stringify({...T,fail:T.fail.filter(f=>!f.startsWith('uji mutu')).slice(0,8),gagal:T.fail.length,gagalSelainMutuBawaan:T.fail.filter(f=>!f.startsWith('uji mutu')).length,detik:Math.round((Date.now()-t0)/1000)},null,1));await b.close()})()
