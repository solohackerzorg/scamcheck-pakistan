# Contributing to ScamCheck Pakistan

Thank you for helping people in Pakistan spot scams before money or private details are lost.

## Good contributions

- New scam patterns, with a redacted example message that shows the pattern
- Better plain English or Roman Urdu explanations
- Tests in `tests/analyzer.test.js` for every new rule
- Interface and accessibility improvements

## Rules

- Never commit real personal data. Remove names, phone numbers, CNIC numbers, account details and OTPs from every example.
- Every scoring rule must be explainable. A user should be able to read the result and understand exactly why points were added.
- Keep everything running in the browser. Do not add tracking, analytics or server calls that send checked messages anywhere.
- Run the tests before opening a pull request:

```bash
node tests/analyzer.test.js
```

## Pull requests

Describe the scam pattern or improvement, include a redacted example, and say how you tested the change.
