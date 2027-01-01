# ScamCheck Pakistan: Free Scam Message Checker for Jobs, Internships and WhatsApp Messages

ScamCheck Pakistan helps students, freelancers and families check suspicious messages before they pay money, click a link or share private details.

Paste a WhatsApp message, SMS, job post, internship offer or screenshot text. The tool looks for common scam patterns and explains the result in plain English. Every red flag shows the matched words, so you can see exactly what triggered the score.

**Live demo:** https://solohackerzorg.github.io/scamcheck-pakistan/

**Repository:** https://github.com/solohackerzorg/scamcheck-pakistan

Everything runs in your browser. Messages and screenshots you check are not sent to a server, and recent checks are stored only on your own device.

## About this project

This was one of the first projects developed back in 2023. It started as a basic idea: many scams can be identified from simple patterns in a message, such as asking for money, creating urgency, sending a suspicious link or requesting private details.

The project is now open source so other people can use it, study it and improve it. The basic checks from the original idea are still at the centre of the tool. New rules and functions can be added as scam methods change.

## Why this exists

Fake internships, paid job offers, courier messages, bank alerts, prize claims and investment traps are common in Pakistan. Many of them use the same methods: pressure, fear, a small fee, a suspicious link, or a request for OTP, CNIC or bank details.

A score alone is not enough. People need to know what looks wrong and what to do next. That is the purpose of this project.

## What it checks

- Money demanded before a job, internship, prize or service
- Requests for OTP, CNIC, bank, card, password or PIN details, while legitimate OTP delivery and CNIC renewal notices are not flagged
- Shortened links, unusual domains, raw IP and IPv6 links, and lookalike official websites, including hyphenated, leetspeak and non-English-letter spellings
- Urgency, threats and secrecy
- Prize and guaranteed-profit claims
- Job offers that push contact to WhatsApp or a personal number
- Remote access software, APK downloads and QR code payment tricks
- Crypto, instant loan and guaranteed visa offers
- Phone numbers, emails, links and money amounts found in the message
- Matched evidence under every red flag, showing the exact words that triggered it
- Copyable and downloadable reports with private details redacted (OTP codes, CNIC, phone, card, IBAN, password and account numbers), WhatsApp warning sharing and local check history
- Selection without interview, unrealistic salary claims and recruiters using free email addresses
- Payments to personal accounts, advance cheques and original document demands
- Scholarship and admission guarantees, utility disconnection threats, SIM and biometric verification requests
- Positive signs explaining why a message does not look like a scam, such as no fee, no OTP request, no urgency, no suspicious link and a normal interview or portal process
- A practical verification checklist for companies, jobs and official notices

## Run it

Open `index.html` in a browser, or serve the folder with any static file server.

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Tests

```bash
node tests/analyzer.test.js
```

## How it works

The first version uses transparent, explainable rules in `src/analyzer.js`. Every point in the risk score comes from a named red flag with matched evidence, so the result can be inspected and improved. Screenshot text is read in the browser with Tesseract.js when the user uploads an image.

This is guidance, not a final legal or banking decision. Always confirm through the official website or helpline of the organisation named in a message.

## Roadmap

- More scam patterns as methods change
- A public database of reported scam patterns
- Company and university verification pages
- WhatsApp bot
- API for schools, universities and employers


## Frequently asked questions

### How do I check if a job or internship offer in Pakistan is a scam?

Paste the full message, job post or offer into ScamCheck Pakistan. It scores common red flags such as registration fees, OTP or CNIC requests, suspicious links, urgency and selection without an interview, then explains each flag in plain English.

### Is ScamCheck Pakistan free, and is my message sent anywhere?

It is free and open source under the MIT License. Everything runs in your browser: messages and screenshots you check are not sent to a server, and recent checks are stored only on your own device.

### What kinds of scams does it detect?

Fake internships and paid job offers, courier and bank alert messages, prize claims, investment and crypto traps, instant loan and guaranteed visa offers, remote access and APK download tricks, and QR code payment scams.

### Can ScamCheck Pakistan guarantee a message is safe?

No. It gives guidance based on known scam patterns, not a final legal or banking decision. Always confirm through the official website or helpline of the organisation named in the message before paying or sharing private details.

## Author and related projects

ScamCheck Pakistan is built and maintained by [Muhammad Naseer](https://github.com/solohackerzorg), founder of [ASTRIV](https://solohackerzorg.github.io/astriv/), an education and technology ecosystem and agency in Islamabad, Pakistan. Related open source projects include [CertVerify](https://github.com/solohackerzorg/certverify), which issues and verifies certificates with signed tokens and QR codes, and [NetDoctor](https://github.com/solohackerzorg/netdoctor), a domain health checker for DNS, SPF, DMARC, DKIM and TLS.

## Open source

Contributions are welcome. New scam patterns, clearer explanations, tests and interface improvements can all help make the tool more useful.

Released under the MIT License.
