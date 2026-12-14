const examples={
 internship:'Congratulations! You are selected for a remote internship. Salary Rs 80,000 per month. Pay Rs 1,500 registration fee today and contact on WhatsApp immediately to confirm your seat.',
 bank:'URGENT: Your Easypaisa account will be blocked within 2 hours. Verify now at easypaisa-verify.xyz and share your OTP and CNIC.',
 courier:'Your parcel is held at customs. Pay Rs 850 clearance fee through this link bit.ly/parcel-pay and send screenshot on WhatsApp.',
 safe:'Assalamualaikum, your class timetable for Monday has been uploaded to the student portal. Please check it before 8 AM.'
};
const msg=document.getElementById('message'), result=document.getElementById('result');
document.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>{msg.value=examples[b.dataset.example];check();});
document.getElementById('check').onclick=check;
document.getElementById('clear').onclick=()=>{msg.value='';result.hidden=true;};
function check(){
 if(!msg.value.trim()){msg.focus();return;}
 const r=analyzeMessage(msg.value,document.getElementById('audience').value);
 result.hidden=false; result.className='result '+r.level;
 result.innerHTML=`<div class="score">${r.score}/100</div><div class="meter" style="color:${r.level==='likely-scam'?'#a52a21':r.level==='suspicious'?'#9a6200':'#176b4d'}"><div style="width:${r.score}%"></div></div>
 <h2>${r.verdict.en}</h2><p class="urdu">${r.verdict.ur}</p>
 <h3>Red flags found</h3>${r.flags.length?`<ul>${r.flags.map(f=>`<li><strong>${f.en}.</strong> <span class="urdu">${f.ur}.</span></li>`).join('')}</ul>`:'<p>No strong red flags were found in the text provided.</p>'}
 <h3>What to do next</h3><ol>${r.steps.map(s=>`<li>${s}</li>`).join('')}</ol>`;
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
