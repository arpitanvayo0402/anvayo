// Call, WhatsApp and Book a demo buttons fixed to the right edge of every page.
(function(){
 const PHONE='919227231711'; // country code + number, digits only
 const MESSAGE='Hello Anvayo, I would like to know more about your School ERP.';
 const demo=document.getElementById('demoForm')?'#contact':'index.html#contact';
 const css=document.createElement('style');
 css.textContent=`
.sb{position:fixed;right:0;top:50%;z-index:24;transform:translateY(-50%);display:grid;gap:14px;justify-items:end}
.sb a{display:flex;align-items:center;height:48px;border-radius:10px 0 0 10px;background:linear-gradient(120deg,var(--a),var(--b));color:#fff;text-decoration:none;font:700 14px "DM Sans",sans-serif;white-space:nowrap;box-shadow:0 8px 22px #0000004d,inset 0 0 0 1px #ffffff2e;transition:filter .25s}
/* The brand gradient runs down the three buttons: violet, orchid, pink. */
.sb a{--a:#7c3fdc;--b:#8f45d8}.sb a:nth-of-type(2){--a:#9447d6;--b:#ae4fcd}.sb a:nth-of-type(3){--a:#b04ccb;--b:#cf4fae}
[data-theme=light] .sb a{box-shadow:0 8px 20px #7c3fdc40}
.sb svg{flex:none;width:26px;height:26px;margin:0 13px}
.sb span{max-width:0;overflow:hidden;opacity:0;transition:max-width .35s cubic-bezier(.2,.8,.2,1),opacity .25s,padding .35s}
.sb a:focus-visible{outline:3px solid #fff;outline-offset:-5px}
.sb a:focus-visible,.sb a:active{filter:brightness(.84)}
.sb a:focus-visible span{max-width:140px;opacity:1;padding-left:18px}
@media(hover:hover){.sb a:hover{filter:brightness(.84)}.sb a:hover span{max-width:140px;opacity:1;padding-left:18px}}
@media(max-width:1300px){.sb a{height:46px}.sb svg{width:24px;height:24px;margin:0 10px}}
/* Phones: sit higher, over the picture instead of the slider text, and step aside while someone is typing. */
@media(max-width:560px){.sb{top:27%;gap:6px}.sb a{height:44px}}
@media(max-width:860px){html:has(input:focus,textarea:focus,select:focus) .sb{display:none}}
@media print{.sb{display:none}}`;
 document.head.append(css);
 const nav=document.createElement('nav');nav.className='sb';nav.setAttribute('aria-label','Quick contact');
 nav.innerHTML=`
<a href="tel:+${PHONE}" aria-label="Call us"><span>Call us</span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1Z"/></svg></a>
<a href="https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}" target="_blank" rel="noopener" aria-label="WhatsApp us"><span>WhatsApp</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.4-4.9A9 9 0 1 1 8 19.6Z"/><path fill="currentColor" stroke="none" d="M9.2 7.3c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.4 1 2.9.8 3.5.7.5 0 1.700-.7 1.900-1.400.2-.7.2-1.200.2-1.400-.1-.1-.3-.2-.6-.3l-1.900-.9c-.3-.1-.5-.2-.7.1l-.9 1.100c-.1.2-.3.2-.6.1-.3-.1-1.200-.4-2.300-1.400-.8-.7-1.400-1.700-1.600-1.900-.1-.3 0-.5.1-.6l.5-.5.3-.5v-.5Z" transform="translate(1.500 1.500) scale(.88)"/></svg></a>
<a href="${demo}" aria-label="Book a demo"><span>Book a demo</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="1.500"/><path d="M2 19h20"/></svg></a>`;
 document.body.append(nav);
})();
