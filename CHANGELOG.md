# Changelog

## 0.7.0 - 2026-12-31

- Fixed a reassurance bypass: phrases such as "Don't worry just share your OTP" and "No issue share your OTP now" no longer suppress the OTP or fee flag, while real safety advice such as "we will never ask for your OTP" stays unflagged.
- Bare IP links without a path, such as `185.220.10.5` or `185.220.10.5:8080`, are now extracted and flagged; invalid IP-like numbers are ignored.
- OTP synonyms are now flagged when a message asks for them, including "6-digit code", "security code", "confirmation code", "login code" and "SMS code".
- Brand-spacing evasion is now matched, including "Easy Paisa", "Jazz Cash", "StateBank", "F.B.R" and "Whats App".
- Shared reports are redacted by default: copying, downloading or sharing a warning on WhatsApp no longer re-broadcasts OTP codes, CNIC, phone, card, IBAN, email or long account numbers from the checked message.

## 0.6.0 - 2026-12-30

- Fixed a negation bypass: a safety sentence such as "We never ask for your OTP" no longer hides a later real OTP or fee request in the same message.
- Password, PIN and MPIN requests are now flagged as credential theft, while plain password expiry notices and "do not share" safety advice are not.
- Bare domains with endings such as `.click`, `.live`, `.link` and `.shop` are now extracted and checked, and bare IP links with a path are flagged.
- More link shorteners are recognised, including ow.ly, t.ly, rebrand.ly, buff.ly, v.gd, tiny.cc, short.io and bl.ink.
- Lookalike detection now catches hyphenated and leetspeak brand spellings such as `jazz-cash-verify.com` and `easypa1sa-verify.com`.
- Added patterns for screen sharing, RustDesk and QuickSupport, "act now" and expiring-offer pressure, daily/weekly/monthly return promises, "pay a fee" and "transfer the amount" demands, and BISP, Ehsaas and PTA impersonation.
- Amounts written after the number, such as "5000 rupees", are now listed in the details.
- The result now renders even when browser history storage is unavailable, copy failures explain the fallback, and the screenshot upload is keyboard accessible with visible focus and live status announcements.

## 0.5.0 - 2026-12-29

- English-only interface and output, XSS escaping fix, negation guard, and IP, credential, shortener and punycode link flags.
