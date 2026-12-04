/* Kepo CPNS — Premium SKB (passcode). The question bank lives encrypted in skb.enc;
   a valid code unwraps its key in the browser. Loaded after the main app script. */
(()=>{
const PRICE='Rp25.000',WA='6282119394272',WA_SHOW='0821-1939-4272',PK='kepo-premium';
const PS=(()=>{try{return JSON.parse(localStorage.getItem(PK))||{}}catch(e){return {}}})();
const psave=()=>{try{localStorage.setItem(PK,JSON.stringify(PS))}catch(e){}};
let BANK=null;
const css=document.createElement('style');css.textContent=`
.mcard.skb{border-color:color-mix(in srgb,var(--tkp) 55%,var(--line));box-shadow:0 5px 0 color-mix(in srgb,var(--tkp) 55%,var(--line))}
.mcard.skb .qi{background:var(--tkp);color:#fff}
.pbadge{display:inline-block;vertical-align:middle;margin-left:6px;font:800 10px/1 var(--f-body,inherit);letter-spacing:.08em;padding:4px 7px;border-radius:6px;background:var(--accent);color:var(--accent-ink)}
.pbadge.on{background:var(--tkp);color:#fff}
.skbhead{display:flex;align-items:center;gap:10px;padding:14px 0 6px}
.skbhead .back{width:42px;height:42px;border-radius:14px;border:2px solid var(--line);display:grid;place-items:center;flex:none;color:var(--ink);background:var(--surface)}
.skbhead .back svg{width:22px;height:22px}
.skbhead h1{font-size:22px;margin:0;line-height:1.15}.skbhead small{display:block;color:var(--muted);font-size:13px;font-weight:600}
.skbhero{background:var(--tkp-bg);color:var(--ink);border-radius:20px;padding:14px 16px;margin:8px 0 16px;font-size:14px;line-height:1.45}
.skbhero b{color:var(--tkp-d)}
.skbl .qi{font-family:var(--f-display);font-size:20px;font-weight:800}
.skbl .dn{margin-left:auto;flex:none;font-size:12px;font-weight:800;color:var(--tkp-d);background:var(--tkp-bg);border-radius:8px;padding:4px 8px}
.pay h2{margin-bottom:2px}.pay .price{font-family:var(--f-display);font-size:30px;font-weight:800;color:var(--tkp-d);margin:2px 0 6px}
.pay ul{margin:0 0 12px;padding-left:20px;font-size:14px;line-height:1.5}
.pay .steps{counter-reset:s;list-style:none;padding:0}.pay .steps li{counter-increment:s;position:relative;padding-left:30px;margin-bottom:8px}
.pay .steps li:before{content:counter(s);position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:var(--tkp);color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center}
.qris{display:block;width:100%;max-width:300px;margin:4px auto 8px;border-radius:14px;border:2px solid var(--line)}
.payrow{display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap}.payrow>*{flex:1 1 140px}
.pbtn{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;border-radius:14px;border:2px solid var(--line);box-shadow:0 4px 0 var(--line);font-weight:800;font-size:14px;color:var(--ink);background:var(--surface);text-decoration:none;padding:8px 10px;text-align:center}
.pbtn.wa{background:#25D366;border-color:#1DA851;box-shadow:0 4px 0 #168A42;color:#06341A}
.codein{width:100%;font:700 18px/1.2 ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;padding:12px 14px;border-radius:14px;border:2px solid var(--line);background:var(--bg,var(--surface));color:var(--ink);margin:4px 0 6px}
.codein:focus{outline:none;border-color:var(--tkp)}
.perr{color:var(--bad,#d33);font-size:13px;font-weight:700;min-height:18px;margin:0 0 8px}
.pay .mute{color:var(--muted);font-size:12.5px;line-height:1.4;margin:10px 0 0}
.mbox.pay{max-height:92vh;overflow:auto}
.skbt{border-collapse:collapse;font-size:14px;width:100%}.skbt th,.skbt td{border:1px solid var(--line);padding:5px 8px;text-align:center}.skbt th{background:var(--tkp-bg)}
`;document.head.appendChild(css);

const KEY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 3a7 7 0 0 0-6.7 9.1L2 17.4V22h4.6v-2.3h2.3v-2.3h2.3l1.3-1.3A7 7 0 1 0 14 3Zm2.3 3.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z"/></svg>';
const BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const LEAF='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 3c-9 0-15 4.5-15 11.5 0 1.6.4 3 1 4.2L4 21l1.4 1.4 2.3-2.3c1.2.6 2.6.9 4.1.9C18.6 21 21 13 20 3Zm-8 15c-.9 0-1.8-.2-2.6-.5l6.3-6.3-1.4-1.4-6.3 6.3A6 6 0 0 1 7.5 14.5C7.5 9.5 11.5 6 18 5.1 18.4 12 16.6 18 12 18Z"/></svg>';

/* ---------- crypto ---------- */
const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const norm=c=>String(c||'').toUpperCase().replace(/[^0-9A-Z]/g,'');
let ENC=null;
async function getEnc(){if(ENC)return ENC;const r=await fetch('skb.enc',{cache:'no-cache'});if(!r.ok)throw new Error('net');return ENC=await r.json()}
async function unlock(code){
 const n=norm(code);if(!/^KEPO[0-9A-Z]{10}$/.test(n))return null;
 const E=await getEnc(),sub=crypto.subtle;
 const base=await sub.importKey('raw',new TextEncoder().encode(n),'PBKDF2',false,['deriveBits']);
 const bits=new Uint8Array(await sub.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:ub(E.salt),iterations:E.iter},base,384));
 const id=[...bits.slice(32)].map(b=>b.toString(16).padStart(2,'0')).join('');
 const en=E.keys.find(k=>k.id===id);if(!en)return null;
 try{const wk=await sub.importKey('raw',bits.slice(0,32),'AES-GCM',false,['decrypt']);
  const K=await sub.decrypt({name:'AES-GCM',iv:ub(en.iv)},wk,ub(en.wk));
  const kk=await sub.importKey('raw',K,'AES-GCM',false,['decrypt']);
  const pt=await sub.decrypt({name:'AES-GCM',iv:ub(E.iv)},kk,ub(E.data));
  return JSON.parse(new TextDecoder().decode(pt))}catch(e){return null}}
const fmtCode=c=>{const n=norm(c);return n.length===14?`${n.slice(0,4)}-${n.slice(4,9)}-${n.slice(9)}`:c};

/* ---------- home card ---------- */
function cardHTML(){const on=!!PS.code;
 return `<button class="mcard skb" id="bSkb"><span class="qi">${LEAF}</span><span><b>SKB Kemenhut <em class="pbadge ${on?'on':''}">${on?'PREMIUM AKTIF':'PREMIUM'}</em></b><small>Latihan soal SKB formasi Pengendali Ekosistem Hutan (PEH)${on?'':` · buka dengan kode akses, ${PRICE}`}</small></span></button>`}
const _home=window.home;
window.home=function(){const r=_home.apply(this,arguments);try{
 const anchor=document.getElementById('toCard')||document.getElementById('bQuick');
 if(anchor&&!document.getElementById('bSkb')){anchor.insertAdjacentHTML('afterend',cardHTML());document.getElementById('bSkb').onclick=openSkb}}catch(e){}return r};

async function openSkb(){sfx.tap();
 if(!PS.code)return payModal();
 if(BANK)return skbScreen();
 toast('Membuka materi premium…');
 try{const b=await unlock(PS.code);if(!b){toast('Kode tidak berlaku lagi. Hubungi admin.');delete PS.code;psave();return payModal()}BANK=b;skbScreen()}
 catch(e){toast('Gagal memuat. Periksa koneksi internet lalu coba lagi.')}}

/* ---------- payment / code modal ---------- */
function payModal(){
 const msg=encodeURIComponent('Halo Admin Kepo CPNS, saya sudah transfer Rp25.000 via QRIS untuk membuka Premium SKB Kemenhut (Pengendali Ekosistem Hutan).\nNama: \nBukti transfer saya lampirkan. Mohon kirim kode aksesnya. Terima kasih!');
 mbox.classList.add('pay');
 mbox.innerHTML=`<div style="display:flex;gap:12px;align-items:center">${kepo(56,'happy')}<div><h2>Premium SKB Kemenhut</h2><small style="color:var(--muted);font-weight:700">Formasi Pengendali Ekosistem Hutan</small></div></div>
 <div class="price">${PRICE} <small style="font-size:14px;color:var(--muted)">sekali bayar</small></div>
 <ul><li>Soal SKB teknis PEH: konservasi, kehati, analisis vegetasi, karhutla, perhutanan sosial</li><li>Studi kasus lapangan (HOTS) + pembahasan lengkap</li><li>Soal hitung analisis vegetasi selalu baru</li><li>Update formasi Kemenhut lain menyusul</li></ul>
 <ol class="steps"><li>Scan QRIS di bawah dengan GoPay, OVO, DANA, ShopeePay atau m-banking, bayar <b>${PRICE}</b>.</li>
 <li>Kirim bukti bayar ke WhatsApp <b>${WA_SHOW}</b>.</li><li>Admin membalas dengan <b>kode akses</b>. Masukkan di bawah.</li></ol>
 <img class="qris" src="assets/qris.jpg" alt="QRIS GoPay Merchant Garda Asa Muhammad, Digital & Kreatif" loading="lazy">
 <div class="payrow"><a class="pbtn" href="assets/qris.jpg" download="QRIS-Kepo-CPNS.jpg">Simpan gambar QRIS</a>
 <a class="pbtn wa" id="pWa" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">Konfirmasi via WhatsApp</a></div>
 <label for="pCode" style="font-weight:800;font-size:14px">Punya kode akses?</label>
 <input class="codein" id="pCode" placeholder="KEPO-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20">
 <p class="perr" id="pErr"></p>
 <button class="btn" id="pOk" style="--b:var(--tkp);--bd:var(--tkp-d);color:#fff">Buka Premium</button>
 <button class="btn ghost" id="pX" style="margin-top:8px">Nanti saja</button>
 <p class="mute">Tips: di HP, tekan "Simpan gambar QRIS" lalu pilih gambar itu dari galeri di aplikasi pembayaran. Satu kode untuk satu pembeli, jangan dibagikan.</p>`;
 modal.hidden=false;
 const inp=document.getElementById('pCode'),err=document.getElementById('pErr'),ok=document.getElementById('pOk');
 const close=()=>{modal.hidden=true;mbox.classList.remove('pay')};
 document.getElementById('pX').onclick=close;
 inp.onkeydown=e=>{if(e.key==='Enter')ok.click()};
 ok.onclick=async()=>{const v=inp.value.trim();err.textContent='';
  if(!/^KEPO[0-9A-Z]{10}$/.test(norm(v))){err.textContent='Format kode: KEPO-XXXXX-XXXXX';return}
  ok.disabled=true;ok.textContent='Memeriksa kode…';
  try{const b=await unlock(v);
   if(!b){err.textContent='Kode tidak valid. Periksa lagi atau hubungi admin.';sfx.bad&&sfx.bad();ok.disabled=false;ok.textContent='Buka Premium';return}
   BANK=b;PS.code=fmtCode(v);PS.since=PS.since||Date.now();psave();close();sfx.win&&sfx.win();toast('Premium aktif! Selamat belajar.');confetti&&confetti(160);skbScreen()}
  catch(e){err.textContent='Gagal memuat. Periksa koneksi internet.';ok.disabled=false;ok.textContent='Buka Premium'}};
 setTimeout(()=>{},0)}
const _mclick=modal.onclick;modal.onclick=e=>{if(e.target===modal&&mbox.classList.contains('pay')){modal.hidden=true;mbox.classList.remove('pay');return}_mclick&&_mclick(e)};

/* ---------- SKB screen ---------- */
let curF=null;
function skbScreen(fid){onCat=false;scrReset&&scrReset();
 const F=curF=BANK.formasi.find(f=>f.id===(fid||(curF&&curF.id)))||BANK.formasi[0];PS.done=PS.done||{};
 const nQ=F.lessons.reduce((s,L)=>s+L.qs.length,0);
 app.innerHTML=`<main class="screen"><div class="skbhead"><button class="back" id="sBack" aria-label="Kembali">${BACK}</button><div><h1>SKB ${esc(F.name)}</h1><small>${esc(F.inst)} · Premium</small></div></div>
 <div class="skbhero">${kepo(44,'happy')} <b>Kompetensi teknis</b> untuk formasi ${esc(F.name)}. ${nQ}+ soal dengan pembahasan, plus soal hitung analisis vegetasi yang selalu baru. Tiap sesi 10 soal acak.</div>
 ${F.lessons.map((L,i)=>`<button class="mcard skbl" data-k="${L.k}"><span class="qi">${i+1}</span><span><b>${esc(L.title)}</b><small>${esc(L.sub)} · ${L.qs.length}${L.gen?'+':''} soal${L.hard?' · HOTS':''}</small></span>${PS.done[F.id+'-'+L.k]?`<span class="dn">×${PS.done[F.id+'-'+L.k]}</span>`:''}</button>`).join('')}
 <button class="mcard skbl" data-k="__to"><span class="qi">${I.trophy||'★'}</span><span><b>Try Out Mini SKB</b><small>20 soal campuran semua materi PEH</small></span>${PS.done[F.id+'-__to']?`<span class="dn">×${PS.done[F.id+'-__to']}</span>`:''}</button>
 <p style="color:var(--muted);font-size:13px;text-align:center;margin:14px 0 4px">Kode aktif: <b>${esc(PS.code)}</b><br>Formasi Kemenhut lain menyusul lewat update.</p></main>`;
 document.getElementById('sBack').onclick=()=>{sfx.tap();home()};
 app.querySelectorAll('.skbl').forEach(b=>b.onclick=()=>startSkb(F.id,b.dataset.k));
 scrollTo(0,0)}

function startSkb(fid,k){if(!heartsGate())return;
 const F=BANK.formasi.find(f=>f.id===fid);const to=k==='__to';
 const lessons=to?F.lessons:[F.lessons.find(L=>L.k===k)];const N=to?20:10;
 let pool=[];lessons.forEach(L=>L.qs.forEach(q=>pool.push([L,q])));pool=shuffle(pool);
 const items=[];const gens=lessons.filter(L=>L.gen);
 const nGen=gens.length?(to?2:3):0;
 for(let i=0;i<nGen;i++){const L=gens[i%gens.length];const q=GEN[L.gen]&&GEN[L.gen]();if(q)items.push([L,q])}
 for(const p of pool){if(items.length>=N)break;items.push(p)}
 const qs=shuffle(items).map(([L,q])=>Object.assign({},q,{_tkp:false,_c:'tkp',_tag:`SKB ${F.id.toUpperCase()} · ${L.title.toUpperCase()}`}));
 begin(qs,{id:null,lv:to?3:2,c:'tkp',title:to?'Try Out Mini SKB':lessons[0].title,_skb:fid+'|'+k})}

const _finish=window.finish;
window.finish=function(){const tag=LS&&LS._skb;const r=_finish.apply(this,arguments);
 if(tag){try{const [fid,k]=tag.split('|');PS.done=PS.done||{};PS.done[fid+'-'+k]=(PS.done[fid+'-'+k]||0)+1;psave();
  const a=document.getElementById('rAgain'),h=document.getElementById('rHome');
  if(a){a.textContent='Ulangi dengan soal baru';a.onclick=()=>startSkb(fid,k)}
  if(h){h.textContent='Kembali ke SKB';h.onclick=()=>skbScreen(fid)}}catch(e){}}
 return r};

/* ---------- generators ---------- */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const r1=x=>Math.round(x*10)/10;
const fmt=x=>String(r1(x)).replace('.',',');
function opts(ans,unit,spread){const s=new Set([fmt(ans)]);const o=[fmt(ans)+unit];
 const cands=spread.map(f=>f(ans)).concat([ans*1.5,ans*0.5,ans+10,ans-5,ans*2,ans*0.25]);
 for(const c of cands){if(o.length>=5)break;if(!(c>0))continue;const t=fmt(c);if(s.has(t))continue;s.add(t);o.push(t+unit)}
 let k=2;while(o.length<5){const t=fmt(ans+k*7);if(!s.has(t)){s.add(t);o.push(t+unit)}k++}
 const ord=shuffle([0,1,2,3,4]);return {o:ord.map(i=>o[i]),a:ord.indexOf(0)}}
const SP=['Shorea leprosula','Dipterocarpus sp.','Macaranga gigantea','Ficus benjamina','Schima wallichii','Litsea sp.','Syzygium sp.','Artocarpus elasticus'];
const GEN={veg(){
 const np=pick([5,10,20]),plot=pick([[20,'20 × 20 m',0.04],[10,'10 × 10 m',0.01]]),sp=shuffle(SP).slice(0,3);
 const n=sp.map(()=>ri(4,30)),f=sp.map(()=>ri(1,np)),tot=n.reduce((a,b)=>a+b,0),ftot=f.reduce((a,b)=>a+b,0),T=ri(0,2);
 const table=`<table class="skbt"><tr><th>Jenis</th><th>Jumlah individu</th><th>Petak ditemukan</th></tr>${sp.map((s,i)=>`<tr><td><i>${s}</i></td><td>${n[i]}</td><td>${f[i]}</td></tr>`).join('')}</table>`;
 const intro='';const fig=`<p style="margin:0 0 8px;font-size:14px">Analisis vegetasi memakai <b>${np} petak</b> berukuran <b>${plot[1]}</b> (${fmt(plot[2]*10000)} m² per petak). Datanya:</p>`+table;
 const kind=ri(0,3),s=sp[T];
 if(kind===0){const luas=np*plot[2],K=n[T]/luas;const O=opts(K,' ind/ha',[x=>x/10,x=>x*10,x=>n[T]/np,x=>tot/luas]);
  return {q:`Berapa kerapatan jenis <i>${s}</i>?`,fig:fig,o:O.o,a:O.a,rich:1,ex:`Kerapatan = jumlah individu ÷ luas total petak. Luas = ${np} × ${fmt(plot[2])} ha = <b>${fmt(luas)} ha</b>. K = ${n[T]} ÷ ${fmt(luas)} = <b>${fmt(K)} ind/ha</b>.`}}
 if(kind===1){const KR=n[T]/tot*100;const O=opts(KR,'%',[x=>n[T]/np*10,x=>100-x,x=>f[T]/ftot*100,x=>x/3]);
  return {q:`Berapa kerapatan relatif (KR) jenis <i>${s}</i>?`,fig:fig,o:O.o,a:O.a,rich:1,ex:`KR = kerapatan satu jenis ÷ kerapatan semua jenis × 100%. Karena luasnya sama, cukup pakai jumlah individu: ${n[T]} ÷ ${tot} × 100% = <b>${fmt(KR)}%</b>.`}}
 if(kind===2){const F1=f[T]/np,FR=f[T]/ftot*100;const O=opts(FR,'%',[x=>F1*100,x=>n[T]/tot*100,x=>100-x,x=>x/2]);
  return {q:`Berapa frekuensi relatif (FR) jenis <i>${s}</i>?`,fig:fig,o:O.o,a:O.a,rich:1,ex:`Frekuensi jenis = petak ditemukan ÷ jumlah petak. F <i>${s}</i> = ${f[T]}/${np} = ${fmt(F1)}. Jumlah F semua jenis = ${ftot}/${np}. FR = ${f[T]} ÷ ${ftot} × 100% = <b>${fmt(FR)}%</b>.`}}
 const KR=n[T]/tot*100,FR=f[T]/ftot*100,DR=ri(80,450)/10,INP=KR+FR+DR;const O=opts(INP,'%',[x=>KR+FR,x=>x/3,x=>KR+DR,x=>x+DR]);
 return {q:`Jika dominansi relatif (DR) <i>${s}</i> = ${fmt(DR)}%, berapa Indeks Nilai Penting (INP) tingkat pohon jenis ini?`,fig:fig,o:O.o,a:O.a,rich:1,ex:`KR = ${n[T]}/${tot} × 100% = ${fmt(KR)}%. FR = ${f[T]}/${ftot} × 100% = ${fmt(FR)}%. INP pohon = KR + FR + DR = ${fmt(KR)} + ${fmt(FR)} + ${fmt(DR)} = <b>${fmt(INP)}%</b>.`}}};

/* refresh home so the card appears on first load */
try{if(!LS&&document.querySelector('.home'))home()}catch(e){}
window.__kepoPremium={unlock,GEN};
})();
