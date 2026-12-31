const RULES=[
 {id:'otp',weight:30,en:'Asks for an OTP, verification or security code',patterns:[/\botp\b/i,/one[- ]time (password|code|pin)/i,/verification code/i,/\b(share|send|tell|give|enter|provide|confirm|type|submit|forward)\b[^.!?]{0,30}\b(\d{1,2}[- ]digit code|security code|confirmation code|login code|sms code)\b/i,/\b(\d{1,2}[- ]digit code|security code|confirmation code|login code|sms code)\b[^.!?]{0,20}\b(share|send|tell|give|enter|provide|submit|forward)\b/i]},
 {id:'identity',weight:24,en:'Asks for CNIC, bank, card, password or PIN details',patterns:[/\bcnic\b/i,/bank account/i,/card number/i,/\bcvv\b/i,/account number/i,/iban/i,/\b(share|send|tell|give|enter|provide|confirm|type)\b[^.!?]{0,30}\b(password|pin|mpin)\b/i,/\b(atm pin|pin code|mpin)\b/i]},
 {id:'upfront',weight:28,en:'Asks for money before a job, prize or service',patterns:[/registration fee/i,/processing fee/i,/security deposit/i,/training fee/i,/pay (rs\.?|pkr|rupees)? ?\d/i,/send (rs\.?|pkr)? ?\d/i,/pay (a |the )?(small )?(fee|amount|charges?)\b/i,/transfer (the )?(money|amount|fee|payment)\b/i]},
 {id:'urgency',weight:14,en:'Creates urgency or fear',patterns:[/urgent/i,/immediately/i,/within \d+ (hours?|minutes?)/i,/account (will be )?(blocked|suspended|closed)/i,/last chance/i,/act now/i,/(offer|deal) expires/i,/limited (seats|time|offer)\b/i]},
 {id:'prize',weight:20,en:'Claims a prize, gift or free money',patterns:[/you (have )?won/i,/winner/i,/prize/i,/free (iphone|mobile|money|cash)/i]},
 {id:'investment',weight:24,en:'Promises guaranteed or unusually high profit',patterns:[/guaranteed profit/i,/double your money/i,/\d+% (daily|weekly|monthly) (profit|returns?|income)/i,/risk[- ]free investment/i]},
 {id:'job',weight:16,en:'Job or internship offer with weak proof',patterns:[/work from home/i,/online job/i,/internship/i,/hiring/i,/salary.*per day/i]},
 {id:'authority',weight:16,en:'Uses a bank, government or company name',patterns:[/\bf\.?b\.?r\.?\b/i,/state ?bank/i,/easy ?paisa/i,/jazz ?cash/i,/nadra/i,/courier/i,/parcel/i,/customs/i,/\bbisp\b/i,/ehsaas/i,/\bpta\b/i]},
 {id:'whatsapp',weight:10,en:'Pushes contact to WhatsApp or a personal number',patterns:[/whats ?app/i,/\bwatsapp\b/i,/contact on \d/i,/message (me|us) on/i]},
 {id:'secrecy',weight:12,en:'Asks to keep it secret or avoid verification',patterns:[/do not tell/i,/keep (it )?secret/i,/don'?t call/i]},
 {id:'remote-access',weight:30,en:'Asks to install remote access or screen sharing software',patterns:[/anydesk/i,/teamviewer/i,/rustdesk/i,/quicksupport/i,/screen ?share/i,/share your screen/i,/remote access/i]},
 {id:'apk',weight:26,en:'Asks to download an APK or unknown app file',patterns:[/\.apk\b/i,/download (the|this) app/i]},
 {id:'crypto',weight:20,en:'Mentions crypto, trading or wallet recovery',patterns:[/crypto/i,/bitcoin/i,/usdt/i,/trading signals?/i,/wallet recovery/i,/seed phrase/i]},
 {id:'loan-visa',weight:18,en:'Loan, visa or immigration offer',patterns:[/instant loan/i,/loan approved/i,/visa guaranteed/i,/work permit/i,/immigration offer/i]},
 {id:'qr',weight:18,en:'Asks to scan a QR code to receive money',patterns:[/scan.*qr/i,/qr code.*(receive|payment|refund)/i]},
 {id:'gift-card',weight:20,en:'Asks for gift cards or vouchers as payment',patterns:[/gift card/i,/steam card/i,/voucher code/i]},
 {id:'personal-account',weight:22,en:'Payment is asked into a personal account or wallet',patterns:[/send (money|payment|fee) to (my|this) (account|easy ?paisa|jazz ?cash)/i,/personal account/i]},
 {id:'no-interview',weight:18,en:'Selected without interview, test or proper process',patterns:[/selected without interview/i,/no interview/i,/direct joining/i,/without test/i]},
 {id:'free-email',weight:14,en:'Company or recruiter uses a free email address',patterns:[/@(gmail|yahoo|hotmail|outlook)\.com/i]},
 {id:'salary-bait',weight:16,en:'Salary or earning claim looks unrealistic',patterns:[/earn (rs\.?|pkr)? ?[\d,]+ (daily|per day)/i,/salary (rs\.?|pkr)? ?[2-9]\d{2},000/i]},
 {id:'advance-cheque',weight:20,en:'Asks for advance cheque, signed papers or original documents',patterns:[/advance cheque/i,/blank cheque/i,/original documents/i,/signed stamp paper/i]},
 {id:'scholarship-admission',weight:18,en:'Scholarship or admission guaranteed for a fee',patterns:[/scholarship guaranteed/i,/admission guaranteed/i,/seat confirm.*fee/i,/merit list.*payment/i]},
 {id:'utility',weight:18,en:'Electricity, gas or water bill disconnection threat',patterns:[/electricity.*disconnect/i,/meter.*fine/i]},
 {id:'support',weight:16,en:'Fake customer support or helpline claim',patterns:[/customer support/i,/helpline officer/i,/bank officer/i,/verification officer/i]},
 {id:'charity-property',weight:16,en:'Charity, property token or booking pressure',patterns:[/donate urgently/i,/token money/i,/booking amount/i,/plot.*last chance/i,/zakat.*send/i]},
 {id:'sim-account',weight:22,en:'SIM, account upgrade or biometric verification request',patterns:[/sim upgrade/i,/biometric verification/i,/account upgrade/i,/thumb impression/i,/fingerprint verify/i]},
];
const SHORTENERS=['bit.ly','tinyurl.com','t.co','cutt.ly','rb.gy','is.gd','shorturl.at','ow.ly','t.ly','rebrand.ly','buff.ly','v.gd','tiny.cc','short.io','bl.ink'];
const TRUSTED=['gov.pk','fbr.gov.pk','sbp.org.pk','nadra.gov.pk','easypaisa.com.pk','jazzcash.com.pk'];
function extractUrls(text){const source=String(text||'');const re=/https?:\/\/[^\s]+|www\.[^\s]+|(?<![A-Za-z0-9@._%+-])(?:[a-z0-9-]+\.)+(com|pk|net|org|info|xyz|top|site|online|click|live|link|shop|store|icu|buzz|fun|website|app|io|cc|ly|co|gd|gy|at)(\/[^\s]*)?|(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?!\.?\d)(?::\d+)?(?:\/[^\s]*)?/gi;return [...source.matchAll(re)].map(m=>({url:m[0].replace(/[.,;:!?)\]}>'"]+$/,''),index:m.index})).filter(({url,index})=>{const ip=url.match(/^(?:https?:\/\/)?(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?::\d+)?(?:\/.*)?$/i);if(!ip)return true;if(!ip.slice(1).every(o=>Number(o)<=255))return false;return !/\b(version|ver\.?|release|build)\s*:?\s*$/i.test(source.slice(Math.max(0,index-16),index));}).map(({url})=>url);}
function hostOf(raw){const authority=String(raw).toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[/?#]/)[0];return authority.split('@').pop().split(':')[0].replace(/\.+$/,'');}
function analyzeMessage(text,audience='general'){
 const clean=String(text||'').trim(); const flags=[]; let score=0;
 const NEGATED=/\b(never|not|no|don'?t|do not|won'?t|will not|isn'?t|aren'?t)\b[^.!?,;:]{0,40}$/i;
 const ruleHit=rule=>rule.patterns.some(p=>{const g=new RegExp(p.source,'gi');let m;while((m=g.exec(clean))!==null){const before=clean.slice(Math.max(0,m.index-60),m.index).replace(/\b(don'?t|do not|no|not|never)\s+(need to\s+)?(worry|worries|problem|issue|panic|tension|fear|stress)\b/gi,' ');if(!NEGATED.test(before))return true;if(m[0]==='')g.lastIndex++;}return false;});
 for(const rule of RULES){ if(ruleHit(rule)){score+=rule.weight;flags.push({id:rule.id,weight:rule.weight,en:rule.en});}}
 const urls=extractUrls(clean); const urlFlagsSeen=new Set();
 const addUrlFlag=(id,weight,en)=>{if(urlFlagsSeen.has(id))return;urlFlagsSeen.add(id);score+=weight;flags.push({id,weight,en});};
 for(const raw of urls){
  const host=hostOf(raw); const authority=raw.toLowerCase().replace(/^https?:\/\//,'').split(/[/?#]/)[0];
  if(authority.includes('@')&&/(easypaisa|jazzcash|fbr|nadra|bank|gov\.pk)/.test(authority.split('@').slice(0,-1).join('@'))&&!TRUSTED.some(t=>host===t||host.endsWith('.'+t))){addUrlFlag('lookalike',24,'Link looks like an official name but is not the official domain');continue;}
  if(SHORTENERS.some(d=>host===d||host.endsWith('.'+d))){addUrlFlag('short-link',18,'Uses a shortened link that hides the real website');}
  if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host)){addUrlFlag('ip-link',22,'Link goes to a raw IP address instead of a named official website');}
  if(host.includes('xn--')){addUrlFlag('punycode',18,'Link uses a punycode domain that can imitate a well-known name');}
  if(authority.includes('@')&&!TRUSTED.some(t=>host===t||host.endsWith('.'+t))){addUrlFlag('link-credentials',20,'Link hides the real destination behind an @ sign');}
  if(/\.(xyz|top|site|online|click|live|icu|buzz|fun|website|link|shop|store)$/.test(host)){addUrlFlag('odd-domain',14,'Link uses an unusual domain ending');}
  const compact=host.replace(/-/g,'').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/5/g,'s');
  if(/(easypaisa|jazzcash|fbr|nadra|bank)/.test(compact)&&!TRUSTED.some(t=>host===t||host.endsWith('.'+t))){addUrlFlag('lookalike',24,'Link looks like an official name but is not the official domain');}
 }
 if(audience==='student'&&flags.some(f=>f.id==='job'))score+=6;
 if(audience==='freelancer'&&flags.some(f=>f.id==='upfront'))score+=6;
 score=Math.min(100,score);
 const level=score>=60?'likely-scam':score>=30?'suspicious':'low-risk';
 const verdict={ 'likely-scam':{en:'Likely scam. Do not pay, click or share details.'},
 'suspicious':{en:'Suspicious. Verify it through an official channel first.'},
 'low-risk':{en:'No strong scam signs found. Still verify before paying or sharing details.'}}[level];
 const steps=level==='low-risk'
  ?['Check the sender and official website yourself.','Do not share OTP, CNIC or bank details.']
  :['Do not click the link and do not send money.','Contact the organisation through its official website or helpline.','Block and report the number or account.','If money was sent, contact your bank or wallet provider immediately.'];
 const phones=clean.match(/(?:\+92[- ]?|0)3\d{2}[- ]?\d{7}/g)||[];
 const textWithoutUrls=urls.reduce((value,url)=>value.split(url).join(' '),clean);
 const emails=textWithoutUrls.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi)||[];
 const amountHits=[];for(const m of clean.matchAll(/(?:rs\.?|pkr|rupees?)\s?[\d,]+|[\d,]+\s?(?:rupees?|rs\.?|pkr)\b/gi)){if(!amountHits.some(h=>m.index<h.index+h[0].length&&h.index<m.index+m[0].length))amountHits.push(m);}
 const amounts=amountHits.map(m=>m[0]);
 const category=flags.some(f=>f.id==='job')?'job':flags.some(f=>['crypto','investment'].includes(f.id))?'investment':flags.some(f=>['authority','identity','otp'].includes(f.id))?'account':flags.some(f=>f.id==='prize')?'prize':'general';

 const positives=[];
 const has=id=>flags.some(f=>f.id===id);
 if(!has('upfront')&&!has('personal-account'))positives.push({en:'No money, fee or deposit is demanded'});
 if(!has('otp')&&!has('identity'))positives.push({en:'No OTP, CNIC, bank, card, password or PIN details are requested'});
 if(!has('urgency')&&!has('secrecy'))positives.push({en:'No urgency, threat or secrecy pressure'});
 if(!urls.length)positives.push({en:'No link is included, so there is no fake website to click'});
 else if(urls.every(u=>{const host=hostOf(u);return TRUSTED.some(t=>host===t||host.endsWith('.'+t));}))positives.push({en:'The link uses an official trusted domain'});
 if(!has('remote-access')&&!has('apk')&&!has('qr'))positives.push({en:'No remote access software, APK file or QR payment request'});
 if(/interview|test|assessment|office|portal|notice board|official website/i.test(clean))positives.push({en:'It mentions a normal process such as an interview, test, office, portal or official website'});
 if(emails.length&&!has('free-email'))positives.push({en:'Contact email uses an organisation domain, not a free email service'});
 const checklist=['Search the company or organisation name with the word scam or fraud.','Open the official website yourself instead of using the link in the message.','Call the official helpline and ask whether this offer or notice is real.','Ask for a written offer on an official email domain before paying anything.'];
 return {score,level,verdict,flags,urls,steps,phones,emails,amounts,category,checklist,positives};
}
function redactSensitive(text){
 return String(text||'')
  .replace(/\bPK\d{2}[A-Z]{4}\d{16}\b/gi,'[redacted IBAN]')
  .replace(/\b\d{5}-\d{7}-\d\b/g,'[redacted CNIC]')
  .replace(/\b\d{4}[ -]\d{4}[ -]\d{4}[ -]\d{2,4}\b/g,'[redacted card number]')
  .replace(/(?:\+92[- ]?|0)3\d{2}[- ]?\d{7}/g,'[redacted phone number]')
  .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[redacted email]')
  .replace(/(\b(?:otp|one[- ]time (?:password|code|pin)|verification code|security code|confirmation code|login code|sms code|\d{1,2}[- ]digit code|pin|mpin)\b[^0-9]{0,20})\d{4,8}\b/gi,'$1[redacted code]')
  .replace(/\b\d{4,8}\b(?=[^0-9]{0,20}\b(?:otp|code|pin|mpin)\b)/gi,'[redacted code]')
  .replace(/\b\d{10,}\b/g,'[redacted number]');
}
if(typeof module!=='undefined')module.exports={analyzeMessage,extractUrls,hostOf,redactSensitive,RULES};
