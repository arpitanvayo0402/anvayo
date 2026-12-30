// Brochure popup: every link to Anvayo_Brochure.pdf first asks for school name, mobile number and location.
// The details are emailed by send-demo.php (type: "brochure"), then the brochure opens or downloads.
// Used by index.html, privacy-policy.html and terms-and-conditions.html.
(function(){
 const PDF='Anvayo_Brochure.pdf',links=document.querySelectorAll('a[href="'+PDF+'"]');
 if(!links.length||!window.HTMLDialogElement)return; // very old browsers keep the plain links
 const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
 const style=document.createElement('style');
 style.textContent=`
.bp{width:calc(100% - 32px);max-width:840px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);margin:auto;padding:0;overflow:hidden auto;overscroll-behavior:contain;border:1px solid #ffffff26;border-radius:28px;color:#fcf8ff;background:linear-gradient(170deg,#24113d,#150a26);box-shadow:0 40px 120px #000c,0 0 80px #a56bff33;font-family:"DM Sans",sans-serif}
.bp,.bp *{box-sizing:border-box}
.bp::backdrop{background:#070212a6;backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px)}
.bp[open]{animation:bpIn .4s cubic-bezier(.2,.9,.25,1)}
@keyframes bpIn{from{opacity:0;transform:translateY(28px) scale(.96)}}
html:has(body.bp-open){overflow:hidden}
.bp [hidden]{display:none!important}
.bp svg{display:block}
.bp-x{position:absolute;z-index:2;top:14px;right:14px;width:40px;height:40px;padding:0;border:1px solid #ffffff2b;border-radius:50%;background:#1d1030cc;color:#f1e6ff;display:grid;place-items:center;cursor:pointer}
.bp-x svg{width:16px}
.bp-grid{display:grid;grid-template-columns:300px minmax(0,1fr)}
.bp-side{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:36px 28px;color:#fff;background:radial-gradient(circle at 90% 5%,#f087d566,transparent 45%),radial-gradient(circle at 0 100%,#c06bdf80,transparent 50%),linear-gradient(160deg,#7c3aed,#4a1a86)}
.bp-cover{position:relative;flex:none;width:158px;height:212px;border-radius:12px;transform:rotate(-5deg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:16px;text-align:center}
.bp-cover i{position:absolute;inset:0;z-index:-1;border-radius:inherit;background:linear-gradient(160deg,#3a1a6b,#160a2b);box-shadow:0 24px 50px #0007}
.bp-cover:before{content:"";position:absolute;inset:0;z-index:-2;border-radius:12px;background:#ffffffd9;transform:rotate(9deg) translate(8px,4px)}
.bp-cover:after{content:"PDF";position:absolute;right:-14px;bottom:18px;padding:7px 11px;border-radius:10px;background:#fff;color:#7c3aed;font-weight:800;font-size:12px;box-shadow:0 8px 20px #0005}
.bp-cover img{width:112px;height:auto}
.bp-cover b{font:700 14px/1.35 Manrope,sans-serif}
.bp-side ul{display:grid;gap:11px;margin:0;padding:0;list-style:none;font-size:14px;font-weight:600;line-height:1.35}
.bp-side li{display:flex;align-items:center;gap:10px}
.bp-side li svg{flex:none;width:22px;height:22px;padding:4px;border-radius:50%;background:#ffffff30}
.bp-main{padding:38px 36px 32px;min-width:0}
.bp h2{margin:0 40px 8px 0;font:800 27px/1.2 Manrope,sans-serif;letter-spacing:-.8px;color:inherit}
.bp p{margin:0;color:#bcb0ce;font-size:14px;line-height:1.6}
.bp form{display:grid;gap:15px;margin-top:22px}
.bp-f{display:grid;gap:7px;min-width:0}
.bp-f label{font-size:13px;font-weight:600;color:#e3d6f2}
.bp-f label i{color:#f087d5;font-style:normal}
.bp-i{position:relative}
.bp-i svg{position:absolute;left:15px;top:16px;width:18px;color:#b79adb;pointer-events:none}
.bp-i input{width:100%;height:50px;margin:0;padding:0 14px 0 44px;border:1px solid #ffffff2b;border-radius:14px;background:#ffffff0d;color:#fff;font:500 16px "DM Sans",sans-serif;outline:none;transition:border-color .25s,box-shadow .25s}
.bp-i input::placeholder{color:#9b8cae}
.bp-i input:focus{border-color:#bc8aff;box-shadow:0 0 0 4px #a56bff33}
.bp-i input[aria-invalid=true]{border-color:#ff7d9c}
.bp .bp-err{color:#ff9db4;font-size:13px}
.bp .bp-err a{color:inherit;font-weight:700}
.bp-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.bp-btn{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:52px;padding:10px 16px;border:1px solid transparent;border-radius:15px;background:linear-gradient(110deg,#7c3aed,#a34fd0,#c94fae) border-box;color:#fff;font:700 15px "DM Sans",sans-serif;text-align:center;text-decoration:none;cursor:pointer;box-shadow:0 12px 30px #a14ee944;transition:transform .2s,box-shadow .2s}
.bp-btn svg{width:18px;flex:none}
@media(hover:hover){.bp-btn:not(:disabled):hover{transform:translateY(-2px);box-shadow:0 16px 36px #a14ee966}}
.bp-btn:disabled{opacity:.7;cursor:wait}
.bp-btn.alt{border-color:#ffffff2b;background:#ffffff0d;color:#f1e6ff;box-shadow:none}
.bp-x:focus-visible,.bp-btn:focus-visible{outline:2px solid #d8b5ff;outline-offset:3px}
.bp-done{outline:none}
.bp-tick{width:64px;height:64px;margin-bottom:20px;padding:16px;border-radius:50%;background:linear-gradient(140deg,#7c3aed,#c94fae);color:#fff;box-shadow:0 12px 30px #a14ee955}
.bp-acts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}
[data-theme=light] .bp{border-color:#1d10301a;color:#1d1030;background:linear-gradient(170deg,#fff,#f8f2ff);box-shadow:0 40px 120px #4b2a7a66}
[data-theme=light] .bp p{color:#5b4e70}
[data-theme=light] .bp-f label{color:#3a2a52}
[data-theme=light] .bp-f label i{color:#b8328f}
[data-theme=light] .bp-i svg{color:#7c3aed}
[data-theme=light] .bp-i input{border-color:#1d103030;background:#fff;color:#1d1030}
[data-theme=light] .bp-i input::placeholder{color:#7a6d8e}
[data-theme=light] .bp-i input:focus{border-color:#8b4de8}
[data-theme=light] .bp-i input[aria-invalid=true]{border-color:#c2224c}
[data-theme=light] .bp .bp-err{color:#b01c44}
[data-theme=light] .bp-x,[data-theme=light] .bp-btn.alt{border-color:#1d103024;background:#fff;color:#1d1030}
[data-theme=light] .bp-x:focus-visible,[data-theme=light] .bp-btn:focus-visible{outline-color:#7c3aed}
@media(max-width:760px){
 .bp{max-width:460px;border-radius:24px}.bp-grid{grid-template-columns:minmax(0,1fr)}
 .bp-side{flex-direction:row;justify-content:flex-start;gap:26px;padding:20px 64px 20px 26px}
 .bp-cover{width:62px;height:82px;padding:6px;border-radius:8px}.bp-cover:before{border-radius:8px;transform:rotate(9deg) translate(4px,2px)}.bp-cover img{width:48px}.bp-cover b{display:none}.bp-cover:after{right:-10px;bottom:8px;padding:4px 6px;border-radius:6px;font-size:9px}
 .bp-side ul{gap:6px;font-size:13px}.bp-side li{gap:8px}.bp-side li svg{width:18px;height:18px;padding:3px}
 .bp-main{padding:22px 20px 20px}.bp h2{margin-right:0;font-size:23px}.bp form{gap:13px;margin-top:16px}
}
@media(max-width:340px){.bp-side{display:none}.bp-main{padding:22px 16px 18px}.bp h2{margin-right:44px}}
@media(max-height:500px) and (min-width:560px){.bp{max-width:720px}.bp-grid{grid-template-columns:minmax(0,1fr)}.bp-side{display:none}.bp-main{padding:22px 26px}.bp form{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}.bp .bp-err,.bp form>.bp-btn{grid-column:1/-1}.bp-tick{display:none}}
@media(prefers-reduced-motion:reduce){.bp[open]{animation:none}}`;
 document.head.append(style);

 const check=svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>');
 const field=(id,name,label,icon,attrs)=>`<div class="bp-f"><label for="${id}">${label} <i aria-hidden="true">*</i></label><div class="bp-i">${svg(icon)}<input id="${id}" name="${name}" aria-describedby="bpErr" required ${attrs}></div></div>`;
 const dlg=document.createElement('dialog');
 dlg.className='bp';dlg.setAttribute('aria-labelledby','bpTitle');
 dlg.innerHTML=`
<button class="bp-x" type="button" aria-label="Close">${svg('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
<div class="bp-grid">
 <div class="bp-side">
  <div class="bp-cover" aria-hidden="true"><i></i><img src="logo/Anvayo-04.png" alt=""><b>School ERP Brochure</b></div>
  <ul><li>${check}Every module explained</li><li>${check}Per-student pricing</li><li>${check}Quick 4-page read</li></ul>
 </div>
 <div class="bp-main">
  <div class="bp-ask">
   <h2 id="bpTitle">Get the Anvayo brochure</h2>
   <p>Tell us about your school and the brochure is yours right away.</p>
   <form novalidate>
    ${field('bpSchool','school','School name','<path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5"/>','type="text" maxlength="200" autocomplete="organization" placeholder="Your school\'s name"')}
    ${field('bpPhone','phone','Mobile number','<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>','type="tel" inputmode="tel" maxlength="20" autocomplete="tel" placeholder="98765 43210"')}
    ${field('bpPlace','location','Located in','<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>','type="text" maxlength="200" autocomplete="address-level2" placeholder="City or town"')}
    <input class="bp-hp" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="bp-err" id="bpErr" role="alert" hidden></p>
    <button class="bp-btn" type="submit"></button>
   </form>
  </div>
  <div class="bp-done" tabindex="-1" hidden>
   <div class="bp-tick">${check}</div>
   <h2>Thank you!</h2>
   <p>We've received your details and your brochure is ready. If it didn't start by itself, use a button below.</p>
   <div class="bp-acts"><a class="bp-btn" href="${PDF}" target="_blank" rel="noopener">View</a><a class="bp-btn alt" href="${PDF}" download="${PDF}">Download</a></div>
  </div>
 </div>
</div>`;
 document.body.append(dlg);

 const $=s=>dlg.querySelector(s),ask=$('.bp-ask'),done=$('.bp-done'),form=$('form'),btn=$('form .bp-btn'),err=$('.bp-err');
 const fields=[...form.querySelectorAll('[required]')];
 let mode='view',busy=false,openId=0;
 const label=()=>{btn.innerHTML=mode==='download'?svg('<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>')+'Submit &amp; download':svg('<path d="M7 17 17 7M9 7h8v8"/>')+'Submit &amp; view brochure'};

 function fail(text,input){
  err.textContent=text;err.hidden=false;
  if(input){input.setAttribute('aria-invalid','true');input.focus()}
 }
 function clearErr(){err.hidden=true;fields.forEach(f=>f.removeAttribute('aria-invalid'))}
 function problem(f){
  const v=f.value.trim();
  if(f.name==='phone'){
   const n=v.replace(/\D/g,'').length;
   return /^\+?[\d\s().-]+$/.test(v)&&n>=10&&n<=15?'':'Please enter a valid mobile number (at least 10 digits).';
  }
  return v?'':f.name==='school'?'Please enter your school name.':'Please enter where your school is located.';
 }
 function deliver(){
  const a=document.createElement('a');a.href=PDF;
  if(mode==='download')a.download=PDF;else{a.target='_blank';a.rel='noopener'}
  document.body.append(a);a.click();a.remove();
 }

 links.forEach(l=>l.addEventListener('click',e=>{
  e.preventDefault();
  mode=l.hasAttribute('download')?'download':'view';openId++;
  ask.hidden=false;done.hidden=true;clearErr();if(!busy)label();
  document.body.classList.add('bp-open');dlg.showModal();dlg.scrollTop=0;$('#bpSchool').focus({preventScroll:true});
 }));
 dlg.addEventListener('close',()=>document.body.classList.remove('bp-open'));
 $('.bp-x').addEventListener('click',()=>dlg.close());
 // Close on a backdrop press, but not when a text selection drag merely ends there.
 dlg.addEventListener('mousedown',e=>{
  const r=dlg.getBoundingClientRect();
  if(e.target===dlg&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close();
 });
 form.addEventListener('input',clearErr);

 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy)return;clearErr();
  for(const f of fields){const p=problem(f);if(p){fail(p,f);return}}
  const data={type:'brochure'};new FormData(form).forEach((v,k)=>data[k]=v.trim());
  const id=openId;busy=true;btn.disabled=true;btn.textContent='Sending…';
  const ctrl=new AbortController(),stop=setTimeout(()=>ctrl.abort(),20000);
  try{
   const res=await fetch('send-demo.php',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data),signal:ctrl.signal});
   const out=await res.json().catch(()=>({}));
   if(!res.ok||!out.success)throw new Error(out.message||'Request failed');
   if(dlg.open&&id===openId){ask.hidden=true;done.hidden=false;dlg.scrollTop=0;done.focus({preventScroll:true});deliver()}
  }catch(x){
   // Our mail problem shouldn't cost the visitor the brochure, so offer it directly.
   fail('Sorry, we couldn\'t send your details. Please try again, or ');
   const a=document.createElement('a');a.href=PDF;a.target='_blank';a.rel='noopener';a.textContent='open the brochure directly';
   err.append(a,'.');
  }finally{clearTimeout(stop);busy=false;btn.disabled=false;label()}
 });
})();
