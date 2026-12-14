const RULES=[
 {id:'otp',weight:30,en:'Asks for an OTP or verification code',ur:'OTP ya verification code manga gaya hai',patterns:[/\botp\b/i,/one[- ]time (password|code)/i,/verification code/i,/code (send|share|bata|bhejo)/i]},
 {id:'identity',weight:24,en:'Asks for CNIC, bank or card details',ur:'CNIC, bank ya card ki details mangi gayi hain',patterns:[/\bcnic\b/i,/bank account/i,/card number/i,/\bcvv\b/i,/account number/i,/iban/i]},
 {id:'upfront',weight:28,en:'Asks for money before a job, prize or service',ur:'Job, inaam ya service se pehle paisay mange gaye hain',patterns:[/registration fee/i,/processing fee/i,/security deposit/i,/training fee/i,/pay (rs\.?|pkr|rupees)? ?\d/i,/send (rs\.?|pkr)? ?\d/i,/fee (jama|send|pay)/i,/paisay bhejo/i]},
 {id:'urgency',weight:14,en:'Creates urgency or fear',ur:'Jaldi karne ka pressure ya dar paida kiya gaya hai',patterns:[/urgent/i,/immediately/i,/within \d+ (hours?|minutes?)/i,/account (will be )?(blocked|suspended|closed)/i,/last chance/i,/abhi/i,/foran/i]},
 {id:'prize',weight:20,en:'Claims a prize, gift or free money',ur:'Inaam, gift ya muft paisay ka dawa hai',patterns:[/you (have )?won/i,/winner/i,/prize/i,/free (iphone|mobile|money|cash)/i,/inaam/i,/mubarak ho.*jeet/i]},
 {id:'investment',weight:24,en:'Promises guaranteed or unusually high profit',ur:'Guaranteed ya ghair mamooli munafay ka wada hai',patterns:[/guaranteed profit/i,/double your money/i,/\d+% (daily|weekly|monthly) profit/i,/risk[- ]free investment/i,/munafa guaranteed/i]},
 {id:'job',weight:16,en:'Job or internship offer with weak proof',ur:'Job ya internship ki offer hai lekin saboot kamzor hai',patterns:[/work from home/i,/online job/i,/internship/i,/hiring/i,/salary.*per day/i,/ghar baithe/i]},
 {id:'authority',weight:16,en:'Uses a bank, government or company name',ur:'Bank, government ya company ka naam istemal hua hai',patterns:[/\bfbr\b/i,/state bank/i,/easypaisa/i,/jazzcash/i,/nadra/i,/courier/i,/parcel/i,/customs/i]},
 {id:'whatsapp',weight:10,en:'Pushes contact to WhatsApp or a personal number',ur:'WhatsApp ya personal number par rabta karne ko kaha gaya hai',patterns:[/whatsapp/i,/contact on \d/i,/message (me|us) on/i]},
 {id:'secrecy',weight:12,en:'Asks to keep it secret or avoid verification',ur:'Baat chhupane ya verification se bachne ko kaha gaya hai',patterns:[/do not tell/i,/keep (it )?secret/i,/kisi ko na bata/i,/don'?t call/i]}
];
const SHORTENERS=['bit.ly','tinyurl.com','t.co','cutt.ly','rb.gy','is.gd','shorturl.at'];
const TRUSTED=['gov.pk','fbr.gov.pk','sbp.org.pk','nadra.gov.pk','easypaisa.com.pk','jazzcash.com.pk'];
function extractUrls(text){return text.match(/https?:\/\/[^\s]+|www\.[^\s]+|[a-z0-9-]+\.(com|pk|net|org|info|xyz|top|site|online)(\/[^\s]*)?/gi)||[]}
function analyzeMessage(text,audience='general'){
 const clean=String(text||'').trim(); const flags=[]; let score=0;
 for(const rule of RULES){ if(rule.patterns.some(p=>p.test(clean))){score+=rule.weight;flags.push({id:rule.id,weight:rule.weight,en:rule.en,ur:rule.ur});}}
 const urls=extractUrls(clean);
 for(const raw of urls){
  const u=raw.toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,''); const host=u.split('/')[0];
  if(SHORTENERS.includes(host)){score+=18;flags.push({id:'short-link',weight:18,en:'Uses a shortened link that hides the real website',ur:'Short link istemal hua hai jo asal website chhupata hai'});}
  else if(/\.(xyz|top|site|online|click|live)$/.test(host)){score+=14;flags.push({id:'odd-domain',weight:14,en:'Link uses an unusual domain ending',ur:'Link ka domain aam official websites jaisa nahi hai'});}
  else if(/(easypaisa|jazzcash|fbr|nadra|bank)/.test(host)&&!TRUSTED.some(t=>host===t||host.endsWith('.'+t))){score+=24;flags.push({id:'lookalike',weight:24,en:'Link looks like an official name but is not the official domain',ur:'Link official naam jaisa lagta hai lekin official domain nahi hai'});}
 }
 if(audience==='student'&&flags.some(f=>f.id==='job'))score+=6;
 if(audience==='freelancer'&&flags.some(f=>f.id==='upfront'))score+=6;
 score=Math.min(100,score);
 const level=score>=60?'likely-scam':score>=30?'suspicious':'low-risk';
 const verdict={ 'likely-scam':{en:'Likely scam. Do not pay, click or share details.',ur:'Yeh scam lagta hai. Paisay na bhejen, link na kholen aur details share na karen.'},
 'suspicious':{en:'Suspicious. Verify it through an official channel first.',ur:'Yeh mashkook hai. Pehle official channel se confirm karen.'},
 'low-risk':{en:'No strong scam signs found. Still verify before paying or sharing details.',ur:'Koi wazeh scam sign nahi mila. Phir bhi paisay ya details dene se pehle confirm karen.'}}[level];
 const steps=level==='low-risk'
  ?['Check the sender and official website yourself.','Do not share OTP, CNIC or bank details.']
  :['Do not click the link and do not send money.','Contact the organisation through its official website or helpline.','Block and report the number or account.','If money was sent, contact your bank or wallet provider immediately.'];
 return {score,level,verdict,flags,urls,steps};
}
if(typeof module!=='undefined')module.exports={analyzeMessage,extractUrls,RULES};
