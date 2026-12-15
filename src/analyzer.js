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
 {id:'secrecy',weight:12,en:'Asks to keep it secret or avoid verification',ur:'Baat chhupane ya verification se bachne ko kaha gaya hai',patterns:[/do not tell/i,/keep (it )?secret/i,/kisi ko na bata/i,/don'?t call/i]},
 {id:'remote-access',weight:30,en:'Asks to install remote access or screen sharing software',ur:'Remote access ya screen sharing software install karne ko kaha gaya hai',patterns:[/anydesk/i,/teamviewer/i,/screen ?share/i,/remote access/i]},
 {id:'apk',weight:26,en:'Asks to download an APK or unknown app file',ur:'APK ya ghair maloom app file download karne ko kaha gaya hai',patterns:[/\.apk\b/i,/download (the|this) app/i]},
 {id:'crypto',weight:20,en:'Mentions crypto, trading or wallet recovery',ur:'Crypto, trading ya wallet recovery ka zikr hai',patterns:[/crypto/i,/bitcoin/i,/usdt/i,/trading signals?/i,/wallet recovery/i,/seed phrase/i]},
 {id:'loan-visa',weight:18,en:'Loan, visa or immigration offer',ur:'Loan, visa ya immigration ki offer hai',patterns:[/instant loan/i,/loan approved/i,/visa guaranteed/i,/work permit/i,/immigration offer/i]},
 {id:'qr',weight:18,en:'Asks to scan a QR code to receive money',ur:'Paisay receive karne ke liye QR code scan karne ko kaha gaya hai',patterns:[/scan.*qr/i,/qr code.*(receive|payment|refund)/i]},
 {id:'gift-card',weight:20,en:'Asks for gift cards or vouchers as payment',ur:'Payment ke liye gift card ya voucher manga gaya hai',patterns:[/gift card/i,/steam card/i,/voucher code/i]},
 {id:'personal-account',weight:22,en:'Payment is asked into a personal account or wallet',ur:'Payment personal account ya wallet mein mangi gayi hai',patterns:[/send (money|payment|fee) to (my|this) (account|easypaisa|jazzcash)/i,/personal account/i,/is number par (paisay|payment) bhejo/i]},
 {id:'no-interview',weight:18,en:'Selected without interview, test or proper process',ur:'Interview, test ya proper process ke baghair selection ka dawa hai',patterns:[/selected without interview/i,/no interview/i,/direct joining/i,/without test/i,/foran joining/i]},
 {id:'free-email',weight:14,en:'Company or recruiter uses a free email address',ur:'Company ya recruiter free email address istemal kar raha hai',patterns:[/@(gmail|yahoo|hotmail|outlook)\.com/i]},
 {id:'salary-bait',weight:16,en:'Salary or earning claim looks unrealistic',ur:'Salary ya kamai ka dawa ghair haqeeqi lagta hai',patterns:[/earn (rs\.?|pkr)? ?[\d,]+ (daily|per day)/i,/salary (rs\.?|pkr)? ?[2-9]\d{2},000/i,/ghar baithe.*lakh/i]},
 {id:'advance-cheque',weight:20,en:'Asks for advance cheque, signed papers or original documents',ur:'Advance cheque, signed papers ya asal documents mange gaye hain',patterns:[/advance cheque/i,/blank cheque/i,/original documents/i,/signed stamp paper/i]},
 {id:'scholarship-admission',weight:18,en:'Scholarship or admission guaranteed for a fee',ur:'Fee ke badlay scholarship ya admission ki guarantee di gayi hai',patterns:[/scholarship guaranteed/i,/admission guaranteed/i,/seat confirm.*fee/i,/merit list.*payment/i]},
 {id:'utility',weight:18,en:'Electricity, gas or water bill disconnection threat',ur:'Bijli, gas ya pani ke bill par connection katne ki dhamki hai',patterns:[/electricity.*disconnect/i,/bijli.*kat/i,/gas connection.*band/i,/meter.*fine/i]},
 {id:'support',weight:16,en:'Fake customer support or helpline claim',ur:'Fake customer support ya helpline ka dawa hai',patterns:[/customer support/i,/helpline officer/i,/bank officer/i,/verification officer/i]},
 {id:'charity-property',weight:16,en:'Charity, property token or booking pressure',ur:'Charity, property token ya booking ka pressure hai',patterns:[/donate urgently/i,/token money/i,/booking amount/i,/plot.*last chance/i,/zakat.*send/i]},
 {id:'sim-account',weight:22,en:'SIM, account upgrade or biometric verification request',ur:'SIM, account upgrade ya biometric verification ki request hai',patterns:[/sim upgrade/i,/biometric verification/i,/account upgrade/i,/thumb impression/i,/fingerprint verify/i]},
];
const SHORTENERS=['bit.ly','tinyurl.com','t.co','cutt.ly','rb.gy','is.gd','shorturl.at'];
const TRUSTED=['gov.pk','fbr.gov.pk','sbp.org.pk','nadra.gov.pk','easypaisa.com.pk','jazzcash.com.pk'];
function extractUrls(text){return (text.match(/https?:\/\/[^\s]+|www\.[^\s]+|(?<![A-Za-z0-9@._%+-])(?:[a-z0-9-]+\.)+(com|pk|net|org|info|xyz|top|site|online|ly|co|gd|gy|at)(\/[^\s]*)?/gi)||[]).map(u=>u.replace(/[.,;:!?)\]}>'"]+$/,''));}
function hostOf(raw){const authority=String(raw).toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[/?#]/)[0];return authority.split('@').pop().split(':')[0].replace(/\.+$/,'');}
function analyzeMessage(text,audience='general'){
 const clean=String(text||'').trim(); const flags=[]; let score=0;
 for(const rule of RULES){ if(rule.patterns.some(p=>p.test(clean))){score+=rule.weight;flags.push({id:rule.id,weight:rule.weight,en:rule.en,ur:rule.ur});}}
 const urls=extractUrls(clean); const urlFlagsSeen=new Set();
 const addUrlFlag=(id,weight,en,ur)=>{if(urlFlagsSeen.has(id))return;urlFlagsSeen.add(id);score+=weight;flags.push({id,weight,en,ur});};
 for(const raw of urls){
  const host=hostOf(raw); const authority=raw.toLowerCase().replace(/^https?:\/\//,'').split(/[/?#]/)[0];
  if(authority.includes('@')&&/(easypaisa|jazzcash|fbr|nadra|bank|gov\.pk)/.test(authority.split('@').slice(0,-1).join('@'))&&!TRUSTED.some(t=>host===t||host.endsWith('.'+t))){addUrlFlag('lookalike',24,'Link looks like an official name but is not the official domain','Link official naam jaisa lagta hai lekin official domain nahi hai');continue;}
  if(SHORTENERS.includes(host)){addUrlFlag('short-link',18,'Uses a shortened link that hides the real website','Short link istemal hua hai jo asal website chhupata hai');}
  else if(/\.(xyz|top|site|online|click|live)$/.test(host)){addUrlFlag('odd-domain',14,'Link uses an unusual domain ending','Link ka domain aam official websites jaisa nahi hai');}
  else if(/(easypaisa|jazzcash|fbr|nadra|bank)/.test(host)&&!TRUSTED.some(t=>host===t||host.endsWith('.'+t))){addUrlFlag('lookalike',24,'Link looks like an official name but is not the official domain','Link official naam jaisa lagta hai lekin official domain nahi hai');}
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
 const phones=clean.match(/(?:\+92|0)3\d{2}[- ]?\d{7}/g)||[];
 const textWithoutUrls=urls.reduce((value,url)=>value.split(url).join(' '),clean);
 const emails=textWithoutUrls.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi)||[];
 const amounts=clean.match(/(?:rs\.?|pkr|rupees?)\s?[\d,]+/gi)||[];
 const category=flags.some(f=>f.id==='job')?'job':flags.some(f=>['crypto','investment'].includes(f.id))?'investment':flags.some(f=>['authority','identity','otp'].includes(f.id))?'account':flags.some(f=>f.id==='prize')?'prize':'general';

 const positives=[];
 const has=id=>flags.some(f=>f.id===id);
 if(!has('upfront')&&!has('personal-account'))positives.push({en:'No money, fee or deposit is demanded',ur:'Paisay, fee ya deposit nahi manga gaya'});
 if(!has('otp')&&!has('identity'))positives.push({en:'No OTP, CNIC, bank or card details are requested',ur:'OTP, CNIC, bank ya card details nahi mangi gayeen'});
 if(!has('urgency')&&!has('secrecy'))positives.push({en:'No urgency, threat or secrecy pressure',ur:'Jaldi, dhamki ya baat chhupane ka pressure nahi hai'});
 if(!urls.length)positives.push({en:'No link is included, so there is no fake website to click',ur:'Koi link shamil nahi, is liye fake website par click ka khatra nahi'});
 else if(urls.every(u=>{const host=hostOf(u);return TRUSTED.some(t=>host===t||host.endsWith('.'+t));}))positives.push({en:'The link uses an official trusted domain',ur:'Link official trusted domain istemal karta hai'});
 if(!has('remote-access')&&!has('apk')&&!has('qr'))positives.push({en:'No remote access software, APK file or QR payment request',ur:'Remote access software, APK file ya QR payment ki request nahi hai'});
 if(/interview|test|assessment|office|portal|notice board|official website/i.test(clean))positives.push({en:'It mentions a normal process such as an interview, test, office, portal or official website',ur:'Is mein interview, test, office, portal ya official website jaisa normal process zikr hai'});
 if(emails.length&&!has('free-email'))positives.push({en:'Contact email uses an organisation domain, not a free email service',ur:'Contact email organisation ke domain par hai, free email service par nahi'});
 const checklist=['Search the company or organisation name with the word scam or fraud.','Open the official website yourself instead of using the link in the message.','Call the official helpline and ask whether this offer or notice is real.','Ask for a written offer on an official email domain before paying anything.'];
 return {score,level,verdict,flags,urls,steps,phones,emails,amounts,category,checklist,positives};
}
if(typeof module!=='undefined')module.exports={analyzeMessage,extractUrls,hostOf,RULES};
