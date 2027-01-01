const ASK='(?:share|send|tell|give|enter|provide|confirm|type|submit|forward|ask|request|upload)';
const OTP_NOUN='(?:otp|one[- ]time (?:password|code|pin)|verification code|security code|confirmation code|login code|sms code|\\d{1,2}[- ]digit code)';
const ID_NOUN='(?:cnic|bank account|card number|cvv|account number|iban|password|atm pin|pin code|mpin|pin)';
const RULES=[
 {id:'otp',weight:30,en:'Asks for an OTP, verification or security code',patterns:[
   new RegExp('\\b'+ASK+'\\b[^.!?]{0,30}\\b'+OTP_NOUN+'\\b','i'),
   new RegExp('\\b'+OTP_NOUN+'\\b[^.!?]{0,20}\\b(?:share|send|tell|give|enter|provide|submit|forward|confirm|type)\\b','i'),
   new RegExp('\\b'+OTP_NOUN+'\\b\\s+(?:is\\s+)?(?:required|needed)\\b','i')]},
 {id:'identity',weight:24,en:'Asks for CNIC, bank, card, password or PIN details',patterns:[
   new RegExp('\\b'+ASK+'\\b[^.!?]{0,30}\\b'+ID_NOUN+'\\b','i'),
   new RegExp('\\b'+ID_NOUN+'\\b[^.!?]{0,20}\\b(?:share|send|provide|enter|submit|upload|copy|details|required|needed)\\b','i')]},
 {id:'upfront',weight:28,en:'Asks for money before a job, prize or service',patterns:[/registration fee/i,/processing fee/i,/security deposit/i,/training fee/i,/pay (rs\.?|pkr|rupees)? ?\d/i,/send (rs\.?|pkr)? ?\d/i,/pay (a |the )?(small )?(fee|amount|charges?)\b/i,/transfer (the )?(money|amount|fee|payment)\b/i]},
 {id:'urgency',weight:14,en:'Creates urgency or fear',patterns:[/urgent/i,/immediately/i,/within \d{1,4} (hours?|minutes?)/i,/account (will be )?(blocked|suspended|closed)/i,/last chance/i,/act now/i,/(offer|deal) expires/i,/limited (seats|time|offer)\b/i]},
 {id:'prize',weight:20,en:'Claims a prize, gift or free money',patterns:[/you (have )?won/i,/winner/i,/prize/i,/free (iphone|mobile|money|cash)/i]},
 {id:'investment',weight:24,en:'Promises guaranteed or unusually high profit',patterns:[/guaranteed profit/i,/double your money/i,/\d{1,3}% (daily|weekly|monthly) (profit|returns?|income)/i,/risk[- ]free investment/i]},
 {id:'job',weight:16,en:'Job or internship offer with weak proof',patterns:[/work from home/i,/online job/i,/internship/i,/hiring/i,/salary[^.!?]{0,60}per day/i]},
 {id:'authority',weight:16,en:'Uses a bank, government or company name',patterns:[/\bf\.?b\.?r\.?\b/i,/state ?bank/i,/easy ?paisa/i,/jazz ?cash/i,/nadra/i,/courier/i,/parcel/i,/customs/i,/\bbisp\b/i,/ehsaas/i,/\bpta\b/i]},
 {id:'whatsapp',weight:10,en:'Pushes contact to WhatsApp or a personal number',patterns:[/whats ?app/i,/\bwatsapp\b/i,/contact on \d/i,/message (me|us) on/i]},
 {id:'secrecy',weight:12,en:'Asks to keep it secret or avoid verification',patterns:[/do not tell/i,/keep (it )?secret/i,/don'?t call/i]},
 {id:'remote-access',weight:30,en:'Asks to install remote access or screen sharing software',patterns:[/anydesk/i,/teamviewer/i,/rustdesk/i,/quicksupport/i,/screen ?share/i,/share your screen/i,/remote access/i]},
 {id:'apk',weight:26,en:'Asks to download an APK or unknown app file',patterns:[/\.apk\b/i,/download (the|this) app/i]},
 {id:'crypto',weight:20,en:'Mentions crypto, trading or wallet recovery',patterns:[/crypto/i,/bitcoin/i,/usdt/i,/trading signals?/i,/wallet recovery/i,/seed phrase/i]},
 {id:'loan-visa',weight:18,en:'Loan, visa or immigration offer',patterns:[/instant loan/i,/loan approved/i,/visa guaranteed/i,/work permit/i,/immigration offer/i]},
 {id:'qr',weight:18,en:'Asks to scan a QR code to receive money',patterns:[/scan[^.!?]{0,40}qr/i,/qr code[^.!?]{0,40}(receive|payment|refund)/i]},
 {id:'gift-card',weight:20,en:'Asks for gift cards or vouchers as payment',patterns:[/gift card/i,/steam card/i,/voucher code/i]},
 {id:'personal-account',weight:22,en:'Payment is asked into a personal account or wallet',patterns:[/send (money|payment|fee) to (my|this) (account|easy ?paisa|jazz ?cash)/i,/personal account/i]},
 {id:'no-interview',weight:18,en:'Selected without interview, test or proper process',patterns:[/selected without interview/i,/no interview/i,/direct joining/i,/without test/i]},
 {id:'free-email',weight:14,en:'Company or recruiter uses a free email address',patterns:[/@(gmail|yahoo|hotmail|outlook)\.com/i]},
 {id:'salary-bait',weight:16,en:'Salary or earning claim looks unrealistic',patterns:[/earn (rs\.?|pkr)? ?[\d,]{1,15} (daily|per day)/i,/salary (rs\.?|pkr)? ?[2-9]\d{2},000/i]},
 {id:'advance-cheque',weight:20,en:'Asks for advance cheque, signed papers or original documents',patterns:[/advance cheque/i,/blank cheque/i,/original documents/i,/signed stamp paper/i]},
 {id:'scholarship-admission',weight:18,en:'Scholarship or admission guaranteed for a fee',patterns:[/scholarship guaranteed/i,/admission guaranteed/i,/seat confirm[^.!?]{0,60}fee/i,/merit list[^.!?]{0,60}payment/i]},
 {id:'utility',weight:18,en:'Electricity, gas or water bill disconnection threat',patterns:[/electricity[^.!?]{0,60}disconnect/i,/meter[^.!?]{0,40}fine/i]},
 {id:'support',weight:16,en:'Fake customer support or helpline claim',patterns:[/customer support/i,/helpline officer/i,/bank officer/i,/verification officer/i]},
 {id:'charity-property',weight:16,en:'Charity, property token or booking pressure',patterns:[/donate urgently/i,/token money/i,/booking amount/i,/plot[^.!?]{0,60}last chance/i,/zakat[^.!?]{0,40}send/i]},
 {id:'sim-account',weight:22,en:'SIM, account upgrade or biometric verification request',patterns:[/sim upgrade/i,/biometric verification/i,/account upgrade/i,/thumb impression/i,/fingerprint verify/i]},
];
const SHORTENERS=['bit.ly','tinyurl.com','t.co','cutt.ly','rb.gy','is.gd','shorturl.at','ow.ly','t.ly','rebrand.ly','buff.ly','v.gd','tiny.cc','short.io','bl.ink'];
const TRUSTED=['gov.pk','fbr.gov.pk','sbp.org.pk','nadra.gov.pk','easypaisa.com.pk','jazzcash.com.pk','hbl.com','ubldigital.com','ubl.com.pk','mcb.com.pk','meezanbank.com','sadapay.pk','nayapay.com','daraz.pk','whatsapp.com'];
const LONG_BRANDS=['easypaisa','jazzcash','nadra','meezan','sadapay','nayapay','daraz','whatsapp','ehsaas'];
const SHORT_BRANDS=['fbr','hbl','ubl','mcb','bisp','pta','sbp'];
const CONFUSABLES={'а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','і':'i','ї':'i','ј':'j','ѕ':'s','һ':'h','ԁ':'d','А':'A','В':'B','Е':'E','К':'K','М':'M','Н':'H','О':'O','Р':'P','С':'C','Т':'T','Х':'X','І':'I','α':'a','ο':'o','ρ':'p','τ':'t','ν':'v','κ':'k','χ':'x','ι':'i','ѕ':'s'};
function normalizeForMatching(text){
 return String(text||'').normalize('NFKC')
  .replace(/[​-‍﻿­]/g,'')
  .replace(/[аеорсухіјѕһԁАВЕКМНОРСТХІαορτνκχι]/g,c=>CONFUSABLES[c]||c)
  .replace(/\b0tp\b/gi,'otp')
  .replace(/(?<=[a-z])0(?=[a-z])/gi,'o')
  .replace(/(?<=[a-z])1(?=[a-z])/gi,'i');
}
const TLDS='com|pk|net|org|info|xyz|top|site|online|click|live|link|shop|store|icu|buzz|fun|website|app|io|cc|ly|co|gd|gy|at|tech|me|biz|pro|mobi|name|gle|ru|cn|in|uk|us|ae|gov|edu|eu|de|au|ca|sa|qa|my|sg';
function extractUrlHits(text){
 const source=String(text||'');
 const re=new RegExp('https?:\\/\\/[^\\s]+|www\\.[^\\s]+|(?<![A-Za-z0-9@._%+-])(?:[a-z0-9-]{1,63}\\.){1,8}(?:'+TLDS+')(?:\\/[^\\s]*)?|(?<![\\d.])(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\.?\\d)(?::\\d+)?(?:\\/[^\\s]*)?','gi');
 return [...source.matchAll(re)].map(m=>({url:m[0].replace(/[.,;:!?)\]}>'"]+$/,''),index:m.index}))
  .filter(({url,index})=>{
   const ip=url.match(/^(?:https?:\/\/)?(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?::\d+)?(?:\/.*)?$/i);
   if(!ip)return true;
   if(!ip.slice(1).every(o=>Number(o)<=255))return false;
   return !/\b(version|ver\.?|release|build)\s*:?\s*$/i.test(source.slice(Math.max(0,index-16),index));
  });
}
function extractUrls(text){return extractUrlHits(text).map(h=>h.url);}
function hostOf(raw){
 const authority=String(raw).toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[/?#]/)[0];
 const hostport=authority.split('@').pop();
 if(hostport.startsWith('[')){const end=hostport.indexOf(']');return end>0?hostport.slice(1,end):hostport;}
 return hostport.split(':')[0].replace(/\.+$/,'');
}
function isTrustedHost(host){return TRUSTED.some(t=>host===t||host.endsWith('.'+t));}
function brandHit(host){
 const normalized=normalizeForMatching(host).toLowerCase();
 const compact=normalized.replace(/-/g,'').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/5/g,'s');
 if(LONG_BRANDS.some(b=>compact.includes(b)))return true;
 const labels=normalized.split(/[.-]/).map(l=>l.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/5/g,'s'));
 return SHORT_BRANDS.some(b=>labels.some(l=>l===b||l.startsWith(b)||l.endsWith(b)));
}
function isNegated(beforeRaw){
 let segment=String(beforeRaw).split(/[.!?;\n]/).pop();
 segment=segment.replace(/\b(don'?t|do not|no|not|never)\s+(need to\s+)?(worry|worries|problem|issue|panic|tension|fear|stress)\b/gi,' ');
 const neg=[...segment.matchAll(/\b(never|not|no|don'?t|do not|won'?t|will not|isn'?t|aren'?t|dont)\b/gi)].pop();
 if(!neg)return false;
 const tail=segment.slice(neg.index+neg[0].length).trim().toLowerCase().replace(/[,;:]+$/,'').trim();
 if(tail==='')return true;
 if(/\b(ask|request)\b[^,]*\b(or|and)\s+(any\s*)?$/.test(tail))return true;
 // Suppress only when the words between the negation and the match are a
 // plain request path ("no need to pay the", "not ever", "never ask for").
 // An unrelated verb in between ("do not hesitate to share", "no time to
 // waste pay", "never mind the process just send") is a bypass, not safety.
 return /^(need to|have to|required to)?\s*(ever\s+)?(pay|send|share|provide|give|enter|submit|ask|request|contact|message|call|tell|forward|upload)?\s*(for|any|a|an|the|your|ever|to|on|me|us|\s)*$/.test(tail);
}
function analyzeMessage(text,audience='general'){
 const clean=normalizeForMatching(String(text||'').trim());
 const flags=[]; let score=0;
 const ruleEvidence=rule=>{
  for(const p of rule.patterns){
   const g=new RegExp(p.source,'gi'); let m;
   while((m=g.exec(clean))!==null){
    const before=clean.slice(Math.max(0,m.index-80),m.index);
    if(!isNegated(before))return m[0].trim().slice(0,80);
    if(m[0]==='')g.lastIndex++;
   }
  }
  return null;
 };
 for(const rule of RULES){
  const evidence=ruleEvidence(rule);
  if(evidence!==null){score+=rule.weight;flags.push({id:rule.id,weight:rule.weight,en:rule.en,evidence});}
 }
 const urlHits=extractUrlHits(clean);
 const urls=urlHits.map(h=>h.url);
 const urlFlagsSeen=new Set();
 const addUrlFlag=(id,weight,en,evidence)=>{
  if(urlFlagsSeen.has(id))return;
  urlFlagsSeen.add(id);score+=weight;flags.push({id,weight,en,evidence:String(evidence||'').slice(0,80)});
 };
 for(const raw of urls){
  const host=hostOf(raw);
  const authority=raw.toLowerCase().replace(/^https?:\/\//,'').split(/[/?#]/)[0];
  const trusted=isTrustedHost(host);
  if(authority.includes('@')&&brandHit(authority.split('@').slice(0,-1).join('@'))&&!trusted){
   addUrlFlag('lookalike',24,'Link looks like an official name but is not the official domain',raw);continue;
  }
  if(SHORTENERS.some(d=>host===d||host.endsWith('.'+d))){
   addUrlFlag('short-link',18,'Uses a shortened link that hides the real website',raw);
  }
  if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host)||host.includes(':')){
   addUrlFlag('ip-link',22,'Link goes to a raw IP address instead of a named official website',raw);
  }
  if(host.includes('xn--')){
   addUrlFlag('punycode',18,'Link uses a punycode domain that can imitate a well-known name',raw);
  }
  if(/[^\x00-\x7F]/.test(host)){
   addUrlFlag('lookalike',24,'Link uses lookalike non-English letters in its domain name',raw);
  }
  if(authority.includes('@')&&!trusted){
   addUrlFlag('link-credentials',20,'Link hides the real destination behind an @ sign',raw);
  }
  if(/\.(xyz|top|site|online|click|live|icu|buzz|fun|website|link|shop|store|tech|biz|mobi|name)$/.test(host)){
   addUrlFlag('odd-domain',14,'Link uses an unusual domain ending',raw);
  }
  const trustedAsSubdomain=TRUSTED.some(t=>!trusted&&(host.startsWith(t+'.')||host.includes('.'+t+'.')));
  if((brandHit(host)||trustedAsSubdomain)&&!trusted){
   addUrlFlag('lookalike',24,'Link looks like an official name but is not the official domain',raw);
  }
 }
 if(audience==='student'&&flags.some(f=>f.id==='job'))score+=6;
 if(audience==='freelancer'&&flags.some(f=>f.id==='upfront'))score+=6;
 score=Math.min(100,score);
 const level=score>=60?'likely-scam':score>=30?'suspicious':'low-risk';
 const verdict={'likely-scam':{en:'Likely scam. Do not pay, click or share details.'},
  'suspicious':{en:'Suspicious. Verify it through an official channel first.'},
  'low-risk':{en:'No strong scam signs found. Still verify before paying or sharing details.'}}[level];
 const steps=level==='low-risk'
  ?['Check the sender and official website yourself.','Do not share OTP, CNIC or bank details.']
  :['Do not click the link and do not send money.','Contact the organisation through its official website or helpline.','Block and report the number or account.','If money was sent, contact your bank or wallet provider immediately.'];
 const phones=clean.match(/(?<!\d)(?:\+92|0092|0)[- ]?3\d{2}[- ]?(?:\d{7}|\d{3}[- ]\d{4})(?!\d)/g)||[];
 const emailRe=/(?<![A-Z0-9._%+-])[A-Z0-9._%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,24}\b/gi;
 const emails=[...clean.matchAll(emailRe)]
  .filter(m=>!urlHits.some(h=>m.index>=h.index&&m.index<h.index+h.url.length))
  .map(m=>m[0]);
 const amounts=[...clean.matchAll(/(?:rs\.?|pkr|rupees?)\s?\d[\d,]{0,14}(?![\d,])|(?<![\d,])\d[\d,]{0,14}\s?(?:rupees?|rs\.?|pkr)\b/gi)].map(m=>m[0]);
 const category=flags.some(f=>f.id==='job')?'job':flags.some(f=>['crypto','investment'].includes(f.id))?'investment':flags.some(f=>['authority','identity','otp'].includes(f.id))?'account':flags.some(f=>f.id==='prize')?'prize':'general';
 const positives=[];
 const has=id=>flags.some(f=>f.id===id);
 if(!has('upfront')&&!has('personal-account'))positives.push({en:'No money, fee or deposit is demanded'});
 if(!has('otp')&&!has('identity'))positives.push({en:'No OTP, CNIC, bank, card, password or PIN details are requested'});
 if(!has('urgency')&&!has('secrecy'))positives.push({en:'No urgency, threat or secrecy pressure'});
 if(!urls.length)positives.push({en:'No link is included, so there is no fake website to click'});
 else if(urls.every(u=>isTrustedHost(hostOf(u))))positives.push({en:'The link uses an official trusted domain'});
 if(!has('remote-access')&&!has('apk')&&!has('qr'))positives.push({en:'No remote access software, APK file or QR payment request'});
 if(!has('no-interview')&&/interview|test|assessment|office|portal|notice board|official website/i.test(clean)){
  const processMatch=clean.match(/interview|test|assessment|office|portal|notice board|official website/i);
  if(processMatch&&!isNegated(clean.slice(Math.max(0,processMatch.index-80),processMatch.index))){
   positives.push({en:'It mentions a normal process such as an interview, test, office, portal or official website'});
  }
 }
 const emailLooksOfficial=emails.length&&!has('free-email')&&emails.every(e=>{
  const domain=e.split('@').pop().toLowerCase();
  return isTrustedHost(domain)||!brandHit(domain);
 });
 if(emailLooksOfficial)positives.push({en:'Contact email uses an organisation domain, not a free email service'});
 const checklist=['Search the company or organisation name with the word scam or fraud.','Open the official website yourself instead of using the link in the message.','Call the official helpline and ask whether this offer or notice is real.','Ask for a written offer on an official email domain before paying anything.'];
 return {score,level,verdict,flags,urls,steps,phones,emails,amounts,category,checklist,positives};
}
function redactSensitive(text){
 return String(text||'')
  .replace(/(https?:\/\/)[^/\s@]{1,128}(?::[^/\s@]{0,128})?@/gi,'$1[redacted credentials]@')
  .replace(/\bPK\d{2}(?:[ -]?[A-Z0-9]{4}){5}\b/gi,'[redacted IBAN]')
  .replace(/\bPK\d{2}[A-Z]{4}\d{16}\b/gi,'[redacted IBAN]')
  .replace(/\b\d{5}-\d{7}-\d\b/g,'[redacted CNIC]')
  .replace(/\b\d{4}[ -]\d{6}[ -]\d{4,5}\b/g,'[redacted card number]')
  .replace(/\b\d{4}[ -]\d{4}[ -]\d{4}[ -]\d{2,4}\b/g,'[redacted card number]')
  .replace(/(?<!\d)(?:\+92|0092|0)[- ]?3\d{2}[- ]?(?:\d{7}|\d{3}[- ]\d{4})(?!\d)/g,'[redacted phone number]')
  .replace(/(?<![A-Z0-9._%+-])[A-Z0-9._%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,24}\b/gi,'[redacted email]')
  .replace(/(\b(?:pin|mpin|otp|code)\b\s*(?:is|:|=)?\s*)(?:\d[ ]){3,7}\d\b/gi,'$1[redacted code]')
  .replace(/(\b(?:password|passwd|pwd)\b\s*(?:is|:|=)\s*)\S+/gi,'$1[redacted password]')
  .replace(/(\b(?:otp|one[- ]time (?:password|code|pin)|verification code|security code|confirmation code|login code|sms code|\d{1,2}[- ]digit code|pin|mpin)\b[^0-9]{0,20})\d{4,8}\b/gi,'$1[redacted code]')
  .replace(/\b\d{4,8}\b(?=[^0-9]{0,20}\b(?:otp|code|pin|mpin)\b)/gi,'[redacted code]')
  .replace(/\b\d{10,}\b/g,'[redacted number]');
}
if(typeof module!=='undefined')module.exports={analyzeMessage,extractUrls,hostOf,redactSensitive,normalizeForMatching,RULES};
