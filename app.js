const examples={
 internship:'Congratulations! You are selected for a remote internship. Salary Rs 80,000 per month. Pay Rs 1,500 registration fee today and contact on WhatsApp immediately to confirm your seat.',
 bank:'URGENT: Your Easypaisa account will be blocked within 2 hours. Verify now at easypaisa-verify.xyz and share your OTP and CNIC.',
 courier:'Your parcel is held at customs. Pay Rs 850 clearance fee through this link bit.ly/parcel-pay and send screenshot on WhatsApp.',
 safe:'Hello, your class timetable for Monday has been uploaded to the student portal. Please check it before 8 AM.'
};
const msg=document.getElementById('message'), result=document.getElementById('result');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{msg.value=examples[b.dataset.example];check();});
document.getElementById('check').onclick=check;
document.getElementById('clear').onclick=()=>{msg.value='';result.hidden=true;result.innerHTML='';window.lastReport=null;document.getElementById('ocrStatus').textContent='';};
function check(){
 if(!msg.value.trim()){document.getElementById('ocrStatus').textContent='Paste a message first, then press Check message.';msg.focus();return;}
 const r=analyzeMessage(msg.value,document.getElementById('audience').value);
 result.hidden=false; result.className='result '+r.level;
 window.lastReport={text:msg.value,result:r};
 saveHistory(r);
 result.innerHTML=`<div class="score">${r.score}/100</div><div class="meter" style="color:${r.level==='likely-scam'?'#a52a21':r.level==='suspicious'?'#9a6200':'#176b4d'}"><div style="width:${r.score}%"></div></div>
 <h2>${esc(r.verdict.en)}</h2>
 <h3>Red flags found</h3>${r.flags.length?`<ul>${r.flags.map(f=>`<li><strong>${esc(f.en)}.</strong>${f.evidence?`<br>Matched: &quot;${esc(f.evidence)}&quot;`:''}</li>`).join('')}</ul>`:'<p>No strong red flags were found in the text provided.</p>'}
 <h3>Why it does not look like a scam</h3>${r.positives.length?`<ul>${r.positives.map(f=>`<li><strong>${esc(f.en)}.</strong></li>`).join('')}</ul>`:'<p>No clear positive signs were found.</p>'}
 <h3>What to do next</h3><ol>${r.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <h3>Details found in the message</h3><ul><li>Category: ${esc(r.category)}</li><li>Links: ${r.urls.length?esc(r.urls.join(', ')):'none'}</li><li>Phone numbers: ${r.phones.length?esc(r.phones.join(', ')):'none'}</li><li>Emails: ${r.emails.length?esc(r.emails.join(', ')):'none'}</li><li>Amounts: ${r.amounts.length?esc(r.amounts.join(', ')):'none'}</li></ul>
 <h3>Verification checklist</h3><ul>${r.checklist.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
 <div class="row"><button onclick="copyReport()">Copy report</button><button onclick="downloadReport()">Download report</button><button onclick="shareWhatsApp()">Share warning on WhatsApp</button></div>`;
 result.scrollIntoView({behavior:'smooth',block:'start'});
}
document.getElementById('shot').addEventListener('change',async e=>{
 const file=e.target.files[0]; if(!file)return; const status=document.getElementById('ocrStatus');
 status.textContent='Reading screenshot text...';
 try{
  if(!window.Tesseract){await new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
  const out=await Tesseract.recognize(file,'eng'); msg.value=out.data.text.trim(); status.textContent='Screenshot text added. Review it, then check the message.';
 }catch{status.textContent='Screenshot could not be read here. Please paste the message text instead.';}
});

function reportText(){const x=window.lastReport;if(!x)return '';const r=x.result;return `ScamCheck Pakistan result: ${r.score}/100\n${r.verdict.en}\n\nRed flags:\n${r.flags.map(f=>'- '+f.en+(f.evidence?' (matched: "'+redactSensitive(f.evidence)+'")':'')).join('\n')||'- None found'}\n\nWhy it does not look like a scam:\n${r.positives.map(f=>'- '+f.en).join('\n')||'- No clear positive signs'}\n\nNext steps:\n${r.steps.map(s=>'- '+s).join('\n')}\n\nChecked message (private details redacted):\n${redactSensitive(x.text)}`;}
async function copyReport(){try{await navigator.clipboard.writeText(reportText());alert('Report copied.');}catch{alert('Copy was blocked by the browser. Use Download report instead.');}}
function downloadReport(){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([reportText()],{type:'text/plain'}));a.href=url;a.download='scamcheck-report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function shareWhatsApp(){window.open('https://wa.me/?text='+encodeURIComponent(reportText()),'_blank','noopener');}
function readHistory(){try{const v=JSON.parse(localStorage.getItem('scamcheck-history')||'[]');return Array.isArray(v)?v:[]}catch{return[]}}
function saveHistory(r){try{const key='scamcheck-history';const old=readHistory();old.unshift({score:r.score,level:r.level,category:r.category,at:new Date().toLocaleString()});localStorage.setItem(key,JSON.stringify(old.slice(0,8)));}catch{/* history is optional; never block the result */}renderHistory();}
function renderHistory(){const el=document.getElementById('history');const old=readHistory();el.innerHTML=old.length?'<ul>'+old.map(x=>`<li>${esc(x.at)} · ${esc(x.category)} · ${esc(x.score)}/100 · ${esc(x.level)}</li>`).join('')+'</ul>':'<p>No checks yet.</p>';}
document.getElementById('clearHistory').onclick=()=>{try{localStorage.removeItem('scamcheck-history');}catch{}renderHistory();};
renderHistory();
