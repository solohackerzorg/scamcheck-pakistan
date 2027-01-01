const assert=require('assert'); const {analyzeMessage,redactSensitive}=require('../src/analyzer');
let r=analyzeMessage('Congratulations you won a prize. Pay Rs 2000 processing fee urgently on WhatsApp and send OTP.','student');
assert.strictEqual(r.level,'likely-scam'); assert.ok(r.score>=60); assert.ok(r.flags.length>=4);
r=analyzeMessage('Your class timetable for Monday is attached. Please check the school notice board.');
assert.strictEqual(r.level,'low-risk');
r=analyzeMessage('FBR notice: verify now at fbr-verify.xyz and share your CNIC.');
assert.ok(r.flags.some(f=>f.id==='lookalike'||f.id==='odd-domain'));
r=analyzeMessage('Remote internship available. Registration fee Rs 1500. Contact on WhatsApp immediately.','student');
assert.strictEqual(r.level,'likely-scam');
r=analyzeMessage('Install AnyDesk and scan this QR code to receive your refund. Download verify.apk now.');
assert.strictEqual(r.level,'likely-scam'); assert.ok(r.flags.some(f=>f.id==='remote-access'));
r=analyzeMessage('Guaranteed crypto profit. Send USDT and share your seed phrase for wallet recovery.');
assert.ok(r.flags.some(f=>f.id==='crypto'));
r=analyzeMessage('Contact 03001234567 or hr@example.com. Pay Rs 2,500 fee.');
assert.ok(r.phones.length===1&&r.emails.length===1&&r.amounts.length===1);
r=analyzeMessage('Selected without interview. Send payment to my Easypaisa account. Contact hr@gmail.com. Earn Rs 5000 daily from home.');
assert.strictEqual(r.level,'likely-scam'); assert.ok(r.flags.some(f=>f.id==='no-interview'));
r=analyzeMessage('Your electricity connection will disconnect tonight. Bank officer needs biometric verification and advance cheque.');
assert.ok(r.flags.some(f=>f.id==='utility'));
r=analyzeMessage('Your interview is scheduled at our office. Details are on the official website and student portal.');
assert.strictEqual(r.level,'low-risk'); assert.ok(r.positives.length>=4);
r=analyzeMessage('Official notice at https://www.fbr.gov.pk.');
assert.ok(!r.flags.some(f=>f.id==='lookalike')); assert.ok(r.positives.some(p=>/official trusted domain/.test(p.en)));
r=analyzeMessage('Verify at bit.ly/abc123');
assert.deepStrictEqual(r.urls,['bit.ly/abc123']); assert.ok(r.flags.some(f=>f.id==='short-link'));
r=analyzeMessage('Verify at https://bit.ly/abc https://bit.ly/abc https://bit.ly/abc');
assert.strictEqual(r.flags.filter(f=>f.id==='short-link').length,1); assert.strictEqual(r.score,18);
r=analyzeMessage('Login at https://fbr.gov.pk@evil.example/login');
assert.ok(r.flags.some(f=>f.id==='lookalike')); assert.strictEqual(r.emails.length,0);
console.log('All analyzer tests passed');
// Cycle 2 regressions: English-only output, negation, link tricks, phone formats.
r=analyzeMessage('We will never ask for your OTP. There is no registration fee for this role. Interview at our office.');
assert.strictEqual(r.level,'low-risk'); assert.ok(!r.flags.some(f=>f.id==='otp'||f.id==='upfront'));
r=analyzeMessage('Login at http://185.220.10.5/verify now');
assert.ok(r.flags.some(f=>f.id==='ip-link'));
r=analyzeMessage('Login at https://user:pass@secure-login.example.com');
assert.ok(r.flags.some(f=>f.id==='link-credentials'));
r=analyzeMessage('Verify at m.bit.ly/abc');
assert.ok(r.flags.some(f=>f.id==='short-link'));
r=analyzeMessage('Call +92 300 1234567 for details');
assert.strictEqual(r.phones.length,1);
r=analyzeMessage('Congratulations you won a prize. Pay Rs 2000 processing fee urgently.');
assert.ok(r.flags.every(f=>f.ur===undefined)); assert.strictEqual(r.verdict.ur,undefined);
console.log('Cycle 2 analyzer regression tests passed');
// Cycle 6 regressions: negation bypass, credential requests, bare domains, shorteners, lookalikes.
r=analyzeMessage('We never ask for your OTP. Now share your OTP with our officer to verify.');
assert.ok(r.flags.some(f=>f.id==='otp'),'negated first mention must not hide a later OTP request');
r=analyzeMessage('There is no registration fee. Pay the registration fee of Rs 1500 today.');
assert.ok(r.flags.some(f=>f.id==='upfront'),'negated first mention must not hide a later fee demand');
r=analyzeMessage('Do not share your password with anyone. We will never ask for your PIN.');
assert.ok(!r.flags.some(f=>f.id==='identity'),'safety advice must not flag as a credential request');
r=analyzeMessage('Share your ATM PIN and account password with the bank officer.');
assert.ok(r.flags.some(f=>f.id==='identity'),'password and PIN requests must be flagged');
r=analyzeMessage('Your password will expire soon. Reset it from the official website settings page.');
assert.ok(!r.flags.some(f=>f.id==='identity'),'a plain password expiry notice must not be flagged');
r=analyzeMessage('Verify your account at bank-verify.click now');
assert.ok(r.urls.length===1&&r.flags.some(f=>f.id==='odd-domain'),'bare .click domain must be extracted and flagged');
r=analyzeMessage('Claim at ow.ly/abc123');
assert.ok(r.flags.some(f=>f.id==='short-link'),'ow.ly must be treated as a shortener');
r=analyzeMessage('Claim at rebrand.ly/pay-now');
assert.ok(r.flags.some(f=>f.id==='short-link'),'rebrand.ly must be treated as a shortener');
r=analyzeMessage('Login at https://easypa1sa-verify.com now');
assert.ok(r.flags.some(f=>f.id==='lookalike'),'leetspeak brand lookalike must be flagged');
r=analyzeMessage('Login at jazz-cash-verify.com now');
assert.ok(r.flags.some(f=>f.id==='lookalike'),'hyphenated brand lookalike must be flagged');
r=analyzeMessage('Share your screen with our support team and install RustDesk.');
assert.ok(r.flags.some(f=>f.id==='remote-access'),'screen sharing and RustDesk must be flagged');
r=analyzeMessage('Earn 10% daily returns. Act now, this offer expires today.');
assert.ok(r.flags.some(f=>f.id==='investment')&&r.flags.some(f=>f.id==='urgency'),'daily returns and act-now pressure must be flagged');
r=analyzeMessage('Pay a small fee to confirm your seat. Transfer the amount to this JazzCash number.');
assert.ok(r.flags.some(f=>f.id==='upfront'),'pay-a-fee and transfer-the-amount must be flagged');
r=analyzeMessage('Verify at 185.220.10.5/login now');
assert.ok(r.flags.some(f=>f.id==='ip-link'),'bare IP link with a path must be flagged');
r=analyzeMessage('Send 5000 rupees to claim your prize.');
assert.strictEqual(r.amounts.length,1,'suffix amount form must be detected once');
console.log('Cycle 6 analyzer regression tests passed');
// Cycle 12 regressions: reassurance negation, bare IP, OTP synonyms, brand spacing, redacted reports.
r=analyzeMessage("Don't worry just share your OTP with our officer.");
assert.ok(r.flags.some(f=>f.id==='otp'),'reassurance must not suppress a real OTP request');
r=analyzeMessage('No issue share your OTP now to verify.');
assert.ok(r.flags.some(f=>f.id==='otp'),'no-issue reassurance must not suppress a real OTP request');
r=analyzeMessage('No problem just pay the registration fee of Rs 1500 today.');
assert.ok(r.flags.some(f=>f.id==='upfront'),'reassurance must not suppress a fee demand');
r=analyzeMessage("Don't worry, we will never ask for your OTP or any registration fee.");
assert.ok(!r.flags.some(f=>f.id==='otp'||f.id==='upfront'),'real safety advice after reassurance must stay unflagged');
r=analyzeMessage('Verify your account, visit 185.220.10.5 now');
assert.ok(r.urls.includes('185.220.10.5')&&r.flags.some(f=>f.id==='ip-link'),'bare IP without a path must be flagged');
r=analyzeMessage('Verify at 185.220.10.5:8080 now');
assert.ok(r.flags.some(f=>f.id==='ip-link'),'bare IP with a port must be flagged');
r=analyzeMessage('Share the 6-digit code sent to your phone.');
assert.ok(r.flags.some(f=>f.id==='otp'),'6-digit code request must be flagged');
r=analyzeMessage('Please tell us the security code and confirmation code.');
assert.ok(r.flags.some(f=>f.id==='otp'),'security/confirmation code request must be flagged');
r=analyzeMessage('Enter your login code and SMS code on this page.');
assert.ok(r.flags.some(f=>f.id==='otp'),'login/SMS code request must be flagged');
r=analyzeMessage('Your 6-digit code is ready in the app. Never share it with anyone.');
assert.ok(!r.flags.some(f=>f.id==='otp'),'a code notice with safety advice must not be flagged');
r=analyzeMessage('Easy Paisa account alert: verify your Jazz Cash wallet. StateBank and F.B.R notice. Message us on Whats App.');
assert.ok(r.flags.some(f=>f.id==='authority'),'spaced brand names must match the authority rule');
assert.ok(r.flags.some(f=>f.id==='whatsapp'),'spaced Whats App must match the whatsapp rule');
const redacted=redactSensitive('Share OTP 482913, CNIC 35202-1234567-1, phone 03001234567, card 4242 4242 4242 4242, IBAN PK36SCBL0000001123456702, email victim@example.com, fee Rs 1500.');
for(const secret of ['482913','35202-1234567-1','03001234567','4242 4242 4242 4242','PK36SCBL0000001123456702','victim@example.com'])assert.ok(!redacted.includes(secret),'redacted report must not contain '+secret);
assert.ok(redacted.includes('Rs 1500'),'redaction must keep harmless amounts readable');
assert.ok(/\[redacted/.test(redacted),'redaction markers must be visible');
console.log('Cycle 12 analyzer regression tests passed');
r=analyzeMessage('App version 1.2.3.4 is now available on the official website.');
assert.ok(!r.flags.some(f=>f.id==='ip-link'),'a version number must not be flagged as an IP link');
console.log('Cycle 12 version-number guard test passed');
// Cycle 17 regressions: freeze, false positives, negation bypass, links, redaction, evidence.
for(const sample of ['a'.repeat(200000),'1'.repeat(200000),'a.'.repeat(100000)]){
 const started=Date.now(); analyzeMessage(sample);
 assert.ok(Date.now()-started<1000,'a 200KB paste must not freeze the analyzer');
}
assert.ok(redactSensitive('a'.repeat(200000)).length===200000,'redaction of a long paste must finish');
r=analyzeMessage('Your OTP is 482913. Never share it with anyone.');
assert.ok(!r.flags.some(f=>f.id==='otp')&&r.level==='low-risk','a legit OTP delivery SMS must not be flagged');
r=analyzeMessage('482913 is your verification code. Do not share it.');
assert.ok(!r.flags.some(f=>f.id==='otp'),'a legit verification code SMS must not be flagged');
r=analyzeMessage('Your CNIC has been renewed. Collect it from the NADRA office.');
assert.ok(!r.flags.some(f=>f.id==='identity')&&r.level==='low-risk','a legit CNIC renewal notice must not be flagged');
r=analyzeMessage('Send CNIC copy and share your IBAN details.');
assert.ok(r.flags.some(f=>f.id==='identity'),'a real CNIC/IBAN request must still be flagged');
for(const bypass of [
 'Do not hesitate to share your OTP with our officer.',
 'Dont delay share your OTP now',
 'No time to waste pay the registration fee of Rs 1500',
 'Not a scam share your OTP to verify',
 'Never mind the process just send your CNIC copy',
])assert.ok(analyzeMessage(bypass).score>0,'negation bypass must be flagged: '+bypass);
for(const link of ['jazzcash-free.tech','easypaisa-verify.me','daraz-prize.biz','forms.gle/abc123','t.me/example','wa.me/923001234567']){
 r=analyzeMessage('Apply here: '+link);
 assert.ok(r.urls.length>=1,'bare domain must be extracted: '+link);
 assert.ok(!r.positives.some(p=>/No link is included/.test(p.en)),'positives must not claim no link for '+link);
}
for(const link of ['hbl-verify.com','sadapay-verify.com','whatsapp-verify.com','sbp.org.pk.evil.com']){
 r=analyzeMessage('Verify at '+link);
 assert.ok(r.flags.some(f=>f.id==='lookalike'),'lookalike must be flagged: '+link);
}
for(const link of ['https://www.worldbank.org/news','https://www.bankrate.com/rates','https://www.meezanbank.com','https://www.hbl.com','https://sadapay.pk']){
 r=analyzeMessage('Read more at '+link);
 assert.ok(!r.flags.some(f=>f.id==='lookalike'),'official or unrelated site must not be flagged: '+link);
}
r=analyzeMessage('Login at https://[2001:db8::1]/login');
assert.ok(r.flags.some(f=>f.id==='ip-link'),'an IPv6 link must be flagged as an IP link');
r=analyzeMessage('Login at https://еasypaisa.com/verify');
assert.ok(r.flags.some(f=>f.id==='lookalike'),'a homograph domain must be flagged');
const leaked=redactSensitive('IBAN PK36 SCBL 0000 0011 2345 6702, card 3782 822463 10005, my password is hunter2secret, link https://victim:hunter2@evil.example/x, call 0092-300-1234567 or 0300-123-4567, PIN: 9 8 7 6, fee Rs 1500.');
for(const secret of ['PK36 SCBL','3782 822463 10005','hunter2secret','hunter2','0092-300-1234567','0300-123-4567','9 8 7 6'])assert.ok(!leaked.includes(secret),'redaction must not leak '+secret);
assert.ok(leaked.includes('Rs 1500'),'redaction must still keep harmless amounts readable');
r=analyzeMessage('Selected without interview. Visit our official website. Email hr@easypaisa-verify.com');
assert.ok(!r.positives.some(p=>/normal process/.test(p.en)),'no-interview selection must not get the normal-process positive');
assert.ok(!r.positives.some(p=>/organisation domain/.test(p.en)),'a lookalike email domain must not get the organisation-email positive');
r=analyzeMessage('Call 10300123456789 now');
assert.strictEqual(r.phones.length,0,'a phone must not be extracted from inside a longer digit string');
r=analyzeMessage('Please share your O​TP and pay the registrati0n fee.');
assert.ok(r.flags.some(f=>f.id==='otp')&&r.flags.some(f=>f.id==='upfront'),'zero-width and leetspeak evasion must still be flagged');
r=analyzeMessage('Share your 0TP now.');
assert.ok(r.flags.some(f=>f.id==='otp'),'leetspeak 0TP request must be flagged');
r=analyzeMessage('Pay the registration fee of Rs 1500 and share your OTP.');
assert.ok(r.flags.length>=2&&r.flags.every(f=>typeof f.evidence==='string'&&f.evidence.length>0),'every red flag must carry matched evidence');
assert.ok(r.flags.some(f=>/registration fee/i.test(f.evidence)),'evidence must show the matched words');
console.log('Cycle 17 analyzer regression tests passed');
