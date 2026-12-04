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
.skbtabs{display:flex;gap:6px;background:var(--line);padding:4px;border-radius:14px;margin:0 0 14px}.skbtabs button{flex:1;padding:9px;border-radius:10px;font-weight:800;font-size:14px;color:var(--muted)}.skbtabs button.on{background:var(--surface);color:var(--ink)}
.kuota{color:var(--tkp-d);font-weight:800}
.skbinst{border:2px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:10px;background:var(--surface)}.skbinst .ih{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.skbinst .ih span{flex:none;font-size:12.5px;font-weight:800;color:var(--muted)}
.skbinst .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.pchip{font-size:12.5px;font-weight:800;padding:6px 10px;border-radius:10px;background:var(--tkp-bg);color:var(--tkp-d)}.pchip small{opacity:.75;font-weight:700}.skbinst .none{display:block;color:var(--muted);font-size:12.5px;margin-top:6px}
.mcard.skbread{border-color:var(--accent);box-shadow:0 5px 0 var(--accent-d)}.mcard.skbread .qi{background:color-mix(in srgb,var(--accent) 22%,var(--surface));color:var(--accent-d)}
.reading .rh{font-size:17px;margin:18px 0 8px}.rnote{color:var(--muted);font-size:12px;margin:4px 0 0}
.jinfo{border:2px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:10px;background:var(--surface)}.jinfo .jh{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.jinfo .jh span{flex:none;font-size:12.5px;font-weight:800;color:var(--tkp-d)}
.jinfo p{font-size:13.5px;line-height:1.5;margin:6px 0;color:var(--ink)}.jmeta{display:flex;flex-wrap:wrap;gap:6px}.jmeta span{font-size:12px;font-weight:700;background:var(--tkp-bg);color:var(--tkp-d);border-radius:8px;padding:4px 8px}
.rtoc{display:flex;flex-direction:column;gap:4px;margin-bottom:6px}.rtoc a{color:var(--tkp-d);font-weight:700;font-size:14px;text-decoration:none;padding:6px 0;border-bottom:1px dashed var(--line)}
.rsec{border-top:2px solid var(--line);padding-top:14px;margin-top:16px;scroll-margin-top:12px}.rsec h2{font-size:20px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px}.rn{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:9px;background:var(--tkp);color:#fff;font-size:15px;flex:none}
.rsum{font-size:15px;line-height:1.65}
.rsec details{margin-top:12px;border:2px solid var(--line);border-radius:14px;background:var(--surface)}.rsec summary{cursor:pointer;padding:12px 14px;font-weight:800;color:var(--tkp-d)}
.kcards{margin:0;padding:0 14px 6px 34px}.kcards li{margin:0 0 14px;font-size:14px;line-height:1.5}.kq{margin:0 0 4px;font-weight:600}.kq mark{background:color-mix(in srgb,var(--accent) 35%,transparent);color:inherit;border-radius:4px;padding:0 3px;font-weight:800}.kans{display:block;margin-top:4px}.kex{color:var(--muted);font-size:13.5px}
.ract{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.ract .pbtn{flex:1 1 150px}.pbtn.go{background:var(--tkp);border-color:var(--tkp-d);box-shadow:0 4px 0 var(--tkp-d);color:#fff}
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

/* ---------- public catalog (SSCASN 2026, Seleksi CASN Nasional) ---------- */
const CAT={"names":{"polhut":"Polisi Kehutanan","magni":"Manggala Agni","peh":"Pengendali Ekosistem Hutan","satwa":"Pelatih & Perawat Satwa Liar","pkh":"Penyuluh Kehutanan","statistisi":"Statistisi","pas":"Pemasyarakatan","imigrasi":"Keimigrasian","app":"Analis Perkara Peradilan","auditor":"Auditor & Pemeriksa","beacukai":"Bea Cukai (Lalu Lintas Barang)","jaksa":"Jaksa","hukum":"Analis Hukum, Perancang & KI","ham":"Analis HAM","nakes":"Tenaga Medis & Kesehatan","dosen":"Dosen","umum":"Formasi Umum Lintas Instansi","kkp":"Kelautan & Perikanan"},"inst":[{"n":"Kementerian Kehutanan","t":70000,"p":[["polhut",60000],["magni",5465],["pkh",1147],["peh",1136],["satwa",1000],["umum",180],["auditor",51]]},{"n":"Kementerian Kesehatan","t":12612,"p":[["nakes",12612]]},{"n":"Kementerian Imigrasi dan Pemasyarakatan","t":10629,"p":[["pas",4395],["imigrasi",1322],["umum",1179],["statistisi",266],["auditor",9],["hukum",5]]},{"n":"Badan Pusat Statistik","t":7285,"p":[["statistisi",7002],["umum",283]]},{"n":"Kementerian Agama","t":5840,"p":[["dosen",5840]]},{"n":"Mahkamah Agung RI","t":4430,"p":[["umum",1756],["app",1700]]},{"n":"Kementerian Pendidikan Dasar dan Menengah","t":3187,"p":[["umum",1091],["auditor",49],["hukum",7],["statistisi",1]]},{"n":"Kementerian Pertanian","t":2364,"p":[["umum",701],["hukum",19],["auditor",15],["statistisi",7]]},{"n":"Kementerian Kelautan dan Perikanan","t":2132,"p":[["kkp",1399],["umum",67],["auditor",56],["statistisi",32],["hukum",22]]},{"n":"Badan Pengawasan Keuangan dan Pembangunan","t":2007,"p":[["auditor",1500],["umum",368],["statistisi",8],["hukum",5]]},{"n":"Kementerian Keuangan","t":1915,"p":[["umum",1108],["beacukai",568]]},{"n":"Kejaksaan Republik Indonesia","t":1660,"p":[["jaksa",600],["umum",520]]},{"n":"Badan Gizi Nasional","t":1618,"p":[["umum",1355],["auditor",72],["hukum",17],["statistisi",8]]},{"n":"Kementerian Hukum","t":1297,"p":[["umum",663],["hukum",369]]},{"n":"Kemendukbangga/BKKBN","t":1049,"p":[["umum",27],["auditor",3]]},{"n":"Kementerian Hak Asasi Manusia","t":1000,"p":[["ham",639],["umum",273],["auditor",30]]},{"n":"Kementerian Koperasi","t":986,"p":[["umum",200],["hukum",16],["statistisi",15],["auditor",11]]},{"n":"Badan Pemeriksa Keuangan","t":952,"p":[["auditor",570],["umum",313],["hukum",11]]},{"n":"Kepolisian Negara","t":750,"p":[["umum",297],["hukum",34],["auditor",3],["statistisi",3]]},{"n":"Badan Intelijen Negara","t":300,"p":[]},{"n":"Kementerian Luar Negeri","t":285,"p":[["umum",30],["auditor",16],["hukum",2]]},{"n":"Badan Siber dan Sandi Negara","t":200,"p":[["umum",200]]}]};
const fnum=n=>n.toLocaleString('id-ID');
/* ---------- home card ---------- */
function cardHTML(){const on=!!PS.code;
 return `<button class="mcard skb" id="bSkb"><span class="qi">${LEAF}</span><span><b>SKB Kementerian & Lembaga <em class="pbadge ${on?'on':''}">${on?'PREMIUM AKTIF':'PREMIUM'}</em></b><small>18 paket SKB untuk instansi di SSCASN 2026: Polhut, Manggala Agni, PEH, KKP, Statistisi, Pemasyarakatan, Imigrasi, Hukum, Jaksa, Auditor, dll.${on?'':` · ${PRICE} buka semua`}</small></span></button>`}
const _home=window.home;
window.home=function(){const r=_home.apply(this,arguments);try{
 const anchor=document.getElementById('toCard')||document.getElementById('bQuick');
 if(anchor&&!document.getElementById('bSkb')){anchor.insertAdjacentHTML('afterend',cardHTML());document.getElementById('bSkb').onclick=openSkb}}catch(e){}return r};

async function openSkb(){sfx.tap();
 if(!PS.code)return payModal();
 if(BANK)return skbHome();
 toast('Membuka materi premium…');
 try{const b=await unlock(PS.code);if(!b){toast('Kode tidak berlaku lagi. Hubungi admin.');delete PS.code;psave();return payModal()}BANK=b;skbHome()}
 catch(e){toast('Gagal memuat. Periksa koneksi internet lalu coba lagi.')}}

/* ---------- payment / code modal ---------- */
function payModal(){
 const msg=encodeURIComponent('Halo Admin Kepo CPNS, saya sudah transfer Rp25.000 via QRIS untuk membuka Premium SKB Kepo CPNS (semua formasi).\nNama: \nBukti transfer saya lampirkan. Mohon kirim kode aksesnya. Terima kasih!');
 mbox.classList.add('pay');
 mbox.innerHTML=`<div style="display:flex;gap:12px;align-items:center">${kepo(56,'happy')}<div><h2>Premium SKB</h2><small style="color:var(--muted);font-weight:700">Semua paket formasi, satu kode</small></div></div>
 <div class="price">${PRICE} <small style="font-size:14px;color:var(--muted)">sekali bayar</small></div>
 <ul><li><b>Kemenhut</b>: Polisi Kehutanan, Manggala Agni, Pengendali Ekosistem Hutan, Perawat Satwa Liar, Penyuluh Kehutanan</li><li><b>KKP</b>: perikanan tangkap, akuakultur, mutu hasil perikanan, pesisir & konservasi laut</li><li><b>Lainnya</b>: Statistisi (BPS), Pemasyarakatan & Imigrasi, Analis Perkara (MA), Jaksa, Analis Hukum & Perancang Peraturan (Kemenkum), Analis HAM, Auditor (BPKP/BPK), Bea Cukai, Nakes, Dosen, Formasi Umum</li><li><b>Materi bacaan SKB</b>: ringkasan tiap materi, kartu konsep kunci, dan gambaran jabatan (tugas, kualifikasi, penghasilan) dari SSCASN</li><li>Pembahasan lengkap + soal hitung yang selalu baru</li><li>Peta formasi dari SSCASN 2026 per instansi</li></ul>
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
   BANK=b;PS.code=fmtCode(v);PS.since=PS.since||Date.now();psave();close();sfx.win&&sfx.win();toast('Premium aktif! Selamat belajar.');confetti&&confetti(160);skbHome()}
  catch(e){err.textContent='Gagal memuat. Periksa koneksi internet.';ok.disabled=false;ok.textContent='Buka Premium'}};
 setTimeout(()=>{},0)}
const _mclick=modal.onclick;modal.onclick=e=>{if(e.target===modal&&mbox.classList.contains('pay')){modal.hidden=true;mbox.classList.remove('pay');return}_mclick&&_mclick(e)};

/* ---------- SKB catalog ---------- */
let skbTab='paket';
function skbHome(){onCat=false;scrReset&&scrReset();PS.done=PS.done||{};
 const have=new Set(BANK.formasi.map(f=>f.id));
 const pk={};CAT.inst.forEach(o=>o.p.forEach(([k,v])=>{pk[k]=(pk[k]||0)+v}));
 const packs=BANK.formasi.slice().sort((a,b)=>(pk[b.id]||0)-(pk[a.id]||0));
 const tabs=`<div class="skbtabs"><button data-t="paket" class="${skbTab==='paket'?'on':''}">Paket formasi</button><button data-t="inst" class="${skbTab==='inst'?'on':''}">Per instansi</button></div>`;
 const packHTML=packs.map(f=>{const n=f.lessons.reduce((s,L)=>s+L.qs.length,0),d=f.lessons.reduce((s,L)=>s+(PS.done[f.id+'-'+L.k]||0),0);
  return `<button class="mcard skbp" data-f="${f.id}"><span class="qi">${LEAF}</span><span><b>${esc(f.name)}</b><small>${esc(f.inst)} · ${n}+ soal${pk[f.id]?` · <span class="kuota">${fnum(pk[f.id])} formasi</span>`:''}</small></span>${d?`<span class="dn">${d}×</span>`:''}</button>`}).join('');
 const instHTML=CAT.inst.map(o=>`<div class="skbinst"><div class="ih"><b>${esc(o.n)}</b><span>${fnum(o.t)} formasi</span></div>${o.p.length?`<div class="chips">${o.p.filter(([k])=>have.has(k)).map(([k,v])=>`<button class="pchip" data-f="${k}">${esc(CAT.names[k]||k)} <small>${fnum(v)}</small></button>`).join('')}</div>`:'<small class="none">Paket khusus menyusul</small>'}</div>`).join('');
 app.innerHTML=`<main class="screen"><div class="skbhead"><button class="back" id="sBack" aria-label="Kembali">${BACK}</button><div><h1>SKB Premium</h1><small>Kode aktif ${esc(PS.code)}</small></div></div>
 <div class="skbhero">${kepo(44,'happy')} Data formasi dari <b>SSCASN · Seleksi CASN Nasional 2026</b>: ${fnum(CAT.inst.reduce((s,o)=>s+o.t,0))} formasi di ${CAT.inst.length} instansi. Pilih paket sesuai formasi incaranmu.</div>
 ${tabs}<div id="skbList">${skbTab==='paket'?packHTML:instHTML}</div>
 <p style="color:var(--muted);font-size:12.5px;text-align:center;margin:14px 0 4px">Angka formasi = jumlah kebutuhan di SSCASN 2026 dan bisa berubah. Pantau pengumuman resmi BKN.</p></main>`;
 document.getElementById('sBack').onclick=()=>{sfx.tap();home()};
 app.querySelectorAll('.skbtabs button').forEach(b=>b.onclick=()=>{skbTab=b.dataset.t;sfx.tap();skbHome()});
 app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{sfx.tap();skbScreen(b.dataset.f)});
 scrollTo(0,0)}

/* ---------- SKB screen ---------- */
let curF=null;
function skbScreen(fid){onCat=false;scrReset&&scrReset();
 const F=curF=BANK.formasi.find(f=>f.id===(fid||(curF&&curF.id)))||BANK.formasi[0];PS.done=PS.done||{};
 const nQ=F.lessons.reduce((s,L)=>s+L.qs.length,0);
 app.innerHTML=`<main class="screen"><div class="skbhead"><button class="back" id="sBack" aria-label="Kembali">${BACK}</button><div><h1>SKB ${esc(F.name)}</h1><small>${esc(F.inst)} · Premium</small></div></div>
 <div class="skbhero">${kepo(44,'happy')} <b>Kompetensi teknis</b> untuk formasi ${esc(F.name)}. ${nQ}+ soal dengan pembahasan, ${F.lessons.some(L=>L.gen)?'plus soal hitung yang selalu baru. ':''}Tiap sesi 10 soal acak.</div>
 <button class="mcard skbread" id="sRead"><span class="qi">${I.book||'📖'}</span><span><b>Materi Bacaan SKB <em class="pbadge on">BARU</em></b><small>Gambaran jabatan dari SSCASN, ringkasan ${F.lessons.length} materi, dan kartu konsep kunci</small></span></button>
 ${F.lessons.map((L,i)=>`<button class="mcard skbl" data-k="${L.k}"><span class="qi">${i+1}</span><span><b>${esc(L.title)}</b><small>${esc(L.sub)} · ${L.qs.length}${L.gen?'+':''} soal${L.hard?' · HOTS':''}</small></span>${PS.done[F.id+'-'+L.k]?`<span class="dn">×${PS.done[F.id+'-'+L.k]}</span>`:''}</button>`).join('')}
 <button class="mcard skbl" data-k="__to"><span class="qi">${I.trophy||'★'}</span><span><b>Try Out Mini SKB</b><small>${Math.min(20,nQ)} soal campuran semua materi formasi ini</small></span>${PS.done[F.id+'-__to']?`<span class="dn">×${PS.done[F.id+'-__to']}</span>`:''}</button>
 <p style="color:var(--muted);font-size:13px;text-align:center;margin:14px 0 4px">Kode aktif: <b>${esc(PS.code)}</b></p></main>`;
 document.getElementById('sBack').onclick=()=>{sfx.tap();skbHome()};
 app.querySelectorAll('.skbl').forEach(b=>b.onclick=()=>startSkb(F.id,b.dataset.k));
 document.getElementById('sRead').onclick=()=>{sfx.tap();skbRead(F.id)};
 scrollTo(0,0)}

/* ---------- reading material ---------- */
const rp=n=>n?'Rp'+Math.round(n).toLocaleString('id-ID'):'-';
function qCard(q){const ans=q.o[q.a];const parts=ans.split(/;\s*/);let t=q.q,c=(t.match(/\.\.\./g)||[]).length;
 if(c&&c===parts.length&&c>1){parts.forEach(pt=>{t=t.replace('...',`<mark>${pt}</mark>`)})}
 else if(c===1&&!q.ctx){t=t.replace('...',`<mark>${ans}</mark>`)}
 else t=`${t}<br><span class="kans">Jawaban: <mark>${ans}</mark></span>`;
 return `<li><p class="kq">${t}</p><div class="kex">${q.ex}</div></li>`}
function skbRead(fid,open){onCat=false;scrReset&&scrReset();
 const F=BANK.formasi.find(f=>f.id===fid);PS.read=PS.read||{};
 const info=(F.info||[]).map(j=>`<div class="jinfo"><div class="jh"><b>${esc(j.j)}</b><span>${fnum(j.n)} formasi</span></div>
  ${j.d?`<p>${esc(j.d)}${j.d.length>=420?'…':''}</p>`:''}<div class="jmeta">${j.p?`<span>🎓 ${esc(j.p)}</span>`:''}${j.g&&j.g[0]?`<span>💰 ${rp(j.g[0])} – ${rp(j.g[1])}/bulan</span>`:''}${j.u?`<span>🎂 usia maks. ${j.u[0]===j.u[1]?j.u[0]:j.u[0]+'–'+j.u[1]} th</span>`:''}</div></div>`).join('');
 const secs=F.lessons.map((L,i)=>{const rd=PS.read[F.id+'-'+L.k];
  const qs=L.qs.filter(q=>!q.fig);
  return `<section class="rsec" id="r-${L.k}"><h2><span class="rn">${i+1}</span>${esc(L.title)}${rd?' <em class="pbadge on">DIBACA</em>':''}</h2>
  <div class="rsum">${L.sum||''}</div>
  <details ${open===L.k?'open':''}><summary>Kartu konsep kunci (${qs.length})</summary><ol class="kcards">${qs.map(qCard).join('')}</ol></details>
  <div class="ract"><button class="pbtn" data-done="${L.k}">${rd?'Sudah dibaca ✓':'Tandai sudah dibaca'}</button><button class="pbtn go" data-go="${L.k}">Latihan materi ini →</button></div></section>`}).join('');
 app.innerHTML=`<main class="screen reading"><div class="skbhead"><button class="back" id="rBack" aria-label="Kembali">${BACK}</button><div><h1>Materi SKB ${esc(F.name)}</h1><small>${esc(F.inst)}</small></div></div>
 ${info?`<h3 class="rh">Gambaran jabatan (SSCASN 2026)</h3>${info}<p class="rnote">Uraian tugas, kualifikasi, dan penghasilan diringkas dari data formasi SSCASN. Rincian per lokasi bisa berbeda; cek pengumuman resmi instansi.</p>`:''}
 <h3 class="rh">Ringkasan materi</h3><nav class="rtoc">${F.lessons.map((L,i)=>`<a href="#r-${L.k}" data-j="${L.k}">${i+1}. ${esc(L.title)}</a>`).join('')}</nav>
 ${secs}</main>`;
 document.getElementById('rBack').onclick=()=>{sfx.tap();skbScreen(F.id)};
 app.querySelectorAll('.rtoc a').forEach(a=>a.onclick=e=>{e.preventDefault();const el=document.getElementById('r-'+a.dataset.j);el&&el.scrollIntoView({behavior:'smooth',block:'start'})});
 app.querySelectorAll('[data-done]').forEach(b=>b.onclick=()=>{const k=F.id+'-'+b.dataset.done;PS.read[k]=PS.read[k]?0:Date.now();psave();b.textContent=PS.read[k]?'Sudah dibaca ✓':'Tandai sudah dibaca';sfx.tap()});
 app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>startSkb(F.id,b.dataset.go));
 if(open){const el=document.getElementById('r-'+open);el&&el.scrollIntoView()}else scrollTo(0,0)}

function startSkb(fid,k){if(!heartsGate())return;
 const F=BANK.formasi.find(f=>f.id===fid);const to=k==='__to';
 const lessons=to?F.lessons:[F.lessons.find(L=>L.k===k)];const N=to?20:10;
 let pool=[];lessons.forEach(L=>L.qs.forEach(q=>pool.push([L,q])));pool=shuffle(pool);
 const items=[];const gens=lessons.filter(L=>L.gen);
 const nGen=gens.length?(to?2:3):0;const N2=Math.min(N,pool.length+nGen);
 for(let i=0;i<nGen;i++){const L=gens[i%gens.length];const q=GEN[L.gen]&&GEN[L.gen]();if(q)items.push([L,q])}
 for(const p of pool){if(items.length>=N2)break;items.push(p)}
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
const r1=x=>{const a=Math.abs(x),d=a>=10?1:a>=1?2:3,m=10**d;return Math.round(x*m)/m};
const fmt=x=>r1(x).toLocaleString('id-ID',{maximumFractionDigits:3});
function opts(ans,unit,spread){const s=new Set([fmt(ans)]);const o=[fmt(ans)+unit];
 const cands=spread.map(f=>f(ans)).concat([ans*1.5,ans*0.5,ans+10,ans-5,ans*2,ans*0.25]);
 for(const c of cands){if(o.length>=5)break;if(!(c>0))continue;const t=fmt(c);if(s.has(t))continue;s.add(t);o.push(t+unit)}
 let k=2;while(o.length<5){const t=fmt(ans+k*7);if(!s.has(t)){s.add(t);o.push(t+unit)}k++}
 const ord=shuffle([0,1,2,3,4]);return {o:ord.map(i=>o[i]),a:ord.indexOf(0)}}
const SP=['Shorea leprosula','Dipterocarpus sp.','Macaranga gigantea','Ficus benjamina','Schima wallichii','Litsea sp.','Syzygium sp.','Artocarpus elasticus'];
const GEN={veg(){
 const np=pick([5,10,20]),plot=pick([[20,'20 × 20 m',0.04],[10,'10 × 10 m',0.01]]),sp=shuffle(SP).slice(0,3);
 const n=sp.map(()=>ri(4,30)),f=n.map(v=>ri(1,Math.min(np,v))),tot=n.reduce((a,b)=>a+b,0),ftot=f.reduce((a,b)=>a+b,0),T=ri(0,2);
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

const mk=(q,ans,unit,spread,ex,fig)=>{const O=opts(ans,unit,spread);return Object.assign({q,o:O.o,a:O.a,rich:1,ex},fig?{fig}:{})};
Object.assign(GEN,{
nav(){const t=ri(0,2);
 if(t===0){const az=ri(1,359),back=(az+180)%360||360;return mk(`Regu patroli berjalan dengan azimut <b>${az}°</b> menuju lokasi temuan. Berapa azimut balik (back azimuth) untuk kembali ke titik awal?`,back,'°',[x=>az,x=>360-az,x=>(az+90)%360,x=>Math.abs(az-90)],`Azimut balik = azimut ± 180°. Karena ${az}° ${az<180?'&lt; 180°, ditambah':'≥ 180°, dikurangi'} 180°: <b>${back}°</b>.`)}
 const sc=pick([25000,50000,10000]),cm=ri(2,18)+pick([0,0.5]),km=cm*sc/100000;
 if(t===1)return mk(`Pada peta topografi skala <b>1:${sc.toLocaleString('id-ID')}</b>, jarak dua titik patroli terukur <b>${fmt(cm)} cm</b>. Berapa jarak sebenarnya?`,km,' km',[x=>x*10,x=>x/10,x=>cm*sc/1000,x=>x*2],`Jarak sebenarnya = jarak peta × penyebut skala = ${fmt(cm)} × ${sc.toLocaleString('id-ID')} cm = ${(cm*sc).toLocaleString('id-ID')} cm = <b>${fmt(km)} km</b> (1 km = 100.000 cm).`);
 const v=pick([2,2.5,3,4]),d=ri(3,15);const h=d/v;return mk(`Regu harus menempuh <b>${d} km</b> jalur hutan dengan kecepatan rata-rata <b>${fmt(v)} km/jam</b>. Berapa lama waktu tempuhnya?`,h,' jam',[x=>d*v,x=>x*60/100,x=>x+1,x=>v/d*10],`Waktu = jarak ÷ kecepatan = ${d} ÷ ${fmt(v)} = <b>${fmt(h)} jam</b>.`)},
pompa(){const t=ri(0,1),tank=pick([400,600,800,1000,1200]),fl=pick([50,80,100,120,150,200]);
 if(t===0){const m=tank/fl;return mk(`Tangki air portabel berisi <b>${tank} liter</b> dipakai pompa jinjing dengan debit <b>${fl} liter/menit</b>. Berapa menit air habis jika pompa terus bekerja?`,m,' menit',[x=>tank*fl/1000,x=>fl/tank*100,x=>x*2,x=>x+5],`Waktu = volume ÷ debit = ${tank} ÷ ${fl} = <b>${fmt(m)} menit</b>.`)}
 const min=ri(10,45),vol=fl*min;return mk(`Pompa jinjing dengan debit <b>${fl} liter/menit</b> menyemprot titik api gambut selama <b>${min} menit</b>. Berapa liter air yang terpakai?`,vol,' liter',[x=>x/10,x=>fl+min,x=>x*2,x=>x/60],`Volume = debit × waktu = ${fl} × ${min} = <b>${vol.toLocaleString('id-ID')} liter</b>.`)},
stat(){const t=ri(0,3);
 if(t<2){const n=pick([5,6,7]),xs=Array.from({length:n},()=>ri(2,30));const srt=xs.slice().sort((a,b)=>a-b);
  if(t===0){const m=xs.reduce((a,b)=>a+b,0)/n;return mk(`Data jumlah responden per blok sensus: <b>${xs.join(', ')}</b>. Berapa rata-ratanya?`,m,'',[x=>srt[Math.floor(n/2)],x=>x+1,x=>x*n/10,x=>srt[n-1]-srt[0]],`Rata-rata = jumlah ÷ banyak data = ${xs.reduce((a,b)=>a+b,0)} ÷ ${n} = <b>${fmt(m)}</b>.`)}
  const med=n%2?srt[(n-1)/2]:(srt[n/2-1]+srt[n/2])/2;return mk(`Data: <b>${xs.join(', ')}</b>. Berapa median data tersebut?`,med,'',[x=>xs[Math.floor(n/2)],x=>xs.reduce((a,b)=>a+b,0)/n,x=>srt[n-1]-srt[0],x=>x+2],`Urutkan: ${srt.join(', ')}. ${n%2?`Banyak data ganjil, median = data ke-${(n+1)/2}`:`Banyak data genap, median = rata-rata data ke-${n/2} dan ke-${n/2+1}`} = <b>${fmt(med)}</b>.`)}
 if(t===2){const ak=ri(800,4000),pg=ri(30,350),tpt=pg/ak*100;return mk(`Di suatu kecamatan, angkatan kerja berjumlah <b>${ak.toLocaleString('id-ID')} orang</b>, dan <b>${pg} orang</b> di antaranya pengangguran. Berapa Tingkat Pengangguran Terbuka (TPT)?`,tpt,'%',[x=>pg/(ak-pg)*100,x=>100-x,x=>x*10,x=>x/2],`TPT = pengangguran ÷ angkatan kerja × 100% = ${pg} ÷ ${ak.toLocaleString('id-ID')} × 100% = <b>${fmt(tpt)}%</b>.`)}
 const a=ri(100,900)*10,g=ri(2,15)*(Math.random()<.25?-1:1),b=Math.round(a*(1+g/100));const gr=(b-a)/a*100;return mk(`Produksi suatu komoditas naik dari <b>${a.toLocaleString('id-ID')} ton</b> menjadi <b>${b.toLocaleString('id-ID')} ton</b>. Berapa persen pertumbuhannya?`,Math.abs(gr),'%',[x=>(b-a)/b*100,x=>x*10,x=>x+5,x=>x/2],`Pertumbuhan = (baru − lama) ÷ lama × 100% = (${b.toLocaleString('id-ID')} − ${a.toLocaleString('id-ID')}) ÷ ${a.toLocaleString('id-ID')} × 100% = <b>${gr<0?'−':''}${fmt(Math.abs(gr))}%</b>${gr<0?' (turun)':''}.`)},
akt(){const t=ri(0,1);
 if(t===0){const h=ri(20,90)*1e6,r=pick([0,0,5,10])*1e6,u=pick([4,5,8,10]),dep=(h-r)/u/1e6;return mk(`Pemerintah daerah membeli peralatan senilai <b>Rp${(h/1e6)} juta</b> dengan masa manfaat <b>${u} tahun</b>${r?` dan nilai sisa Rp${r/1e6} juta`:' tanpa nilai sisa'}. Berapa penyusutan per tahun metode garis lurus?`,dep,' juta',[x=>h/1e6/u,x=>(h+r)/u/1e6,x=>x*u/2,x=>x+1],`Penyusutan garis lurus = (harga perolehan − nilai sisa) ÷ masa manfaat = (${h/1e6} − ${r/1e6}) ÷ ${u} = <b>Rp${fmt(dep)} juta</b> per tahun.`)}
 const as=ri(200,900),kw=ri(50,as-50),ek=as-kw;return mk(`Neraca suatu entitas menunjukkan total aset <b>Rp${as} miliar</b> dan total kewajiban <b>Rp${kw} miliar</b>. Berapa ekuitasnya?`,ek,' miliar',[x=>as+kw,x=>kw,x=>x/2,x=>as],`Persamaan akuntansi: Aset = Kewajiban + Ekuitas, sehingga Ekuitas = ${as} − ${kw} = <b>Rp${ek} miliar</b>.`)}
});
Object.assign(GEN,{akua(){const t=ri(0,2);
 if(t===0){const w0=ri(5,40)*10,gain=ri(30,120)*10,fcr=pick([1.1,1.2,1.3,1.4,1.5,1.6,1.8]),feed=Math.round(gain*fcr);const f=feed/gain;
  return mk(`Di sebuah kolam, bobot total ikan naik dari <b>${w0} kg</b> menjadi <b>${w0+gain} kg</b> dengan total pakan <b>${feed.toLocaleString('id-ID')} kg</b>. Berapa FCR-nya?`,f,'',[x=>gain/feed,x=>feed/(w0+gain),x=>x+0.5,x=>x*2],`FCR = pakan ÷ pertambahan bobot = ${feed.toLocaleString('id-ID')} ÷ ${gain} = <b>${fmt(f)}</b>.`)}
 if(t===1){const n0=ri(20,100)*100,sr=ri(55,95),nt=Math.round(n0*sr/100);const v=nt/n0*100;
  return mk(`Benih ditebar <b>${n0.toLocaleString('id-ID')} ekor</b>. Saat panen tersisa <b>${nt.toLocaleString('id-ID')} ekor</b>. Berapa tingkat kelangsungan hidup (SR)?`,v,'%',[x=>100-x,x=>(n0-nt)/nt*100,x=>x/2,x=>x+10],`SR = jumlah akhir ÷ jumlah awal × 100% = ${nt.toLocaleString('id-ID')} ÷ ${n0.toLocaleString('id-ID')} × 100% = <b>${fmt(v)}%</b>.`)}
 const p=ri(4,20),l=ri(3,10),dens=pick([50,80,100,120,150]),n=p*l*dens;
 return mk(`Kolam berukuran <b>${p} m × ${l} m</b> akan ditebar benih dengan padat tebar <b>${dens} ekor/m²</b>. Berapa jumlah benih yang dibutuhkan?`,n,' ekor',[x=>(p+l)*dens,x=>x/10,x=>x*2,x=>p*l],`Jumlah benih = luas × padat tebar = (${p} × ${l}) m² × ${dens} = <b>${n.toLocaleString('id-ID')} ekor</b>.`)}});
/* refresh home so the card appears on first load */
try{if(!LS&&document.querySelector('.home'))home()}catch(e){}
window.__kepoPremium={unlock,GEN};
})();
