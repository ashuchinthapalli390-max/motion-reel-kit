# PayXa Reel 02: How PayXa Works (Built for Developers)

**Delivered video:** `PayXa_Reel02_HowItWorks_1080x1920_v1.mp4` (re-render below)
- 1080×1920, 30 fps, 104.0 s
- H.264 High / BT.709; AAC 320 kbps; −14 LUFS, −1 dBTP

**Stems:** `../final/stems_reel02/`
- **voiceover:** untouched
- **music:** original synthesized score, ducked under the voice
- **sfx:** original synthesized effects
- **master mix**

**Captions:** `PayXa_Reel02_captions.srt` uses the approved script wording, timed to the voice. The same captions are burned into the video as kinetic type.

Uses the shared kit design system (`kit/design`), engine (`kit/engine`) and synth (`kit/audio/synth.py`).

## Where each visual comes from (accuracy notes)
| Scene | Source |
|---|---|
| payxa.in homepage, login, register | **Live public site**, captured headless with no sign-in (`sources/web/`) |
| Merchant App screens | **Real app** (`in.payxa.merchant`, the build already on the Android emulator), unpaired device so no private data (`sources/app/`) |
| Checkout (QR, mobile, "Payment information received / Confirmation pending") | **Real PayXa Checkout code**, run locally against a mock API with a dummy session ("Demo Store", ₹999, `demo@payxa`, not payable). No real order or payment was created. (`sources/checkout/`, `tools/mock_api.mjs`) |
| Gateway logos (Razorpay, Cashfree, PayU, Stripe) | Each captured from the **company's own website header** at 4× (`sources/logos/*_source.txt`). Shown only to identify the category. No statuses, waiting times or fees are attributed to any company. |
| Integration code (SDK script, cURL, Node) | **Real snippets** from the dashboard's `IntegrationTabs.tsx`. The dashboard panel around them is recreated from source and labelled as such. |
| Merchant Dashboard, onboarding steps, UPI account card | **Recreated from dashboard source**: real nav labels, step names and theme colours, demo data. Labelled on screen. The signed-in dashboard couldn't be captured because it needs your Google/OTP login. |
| Drag & drop | No such feature exists in the code yet, so it's shown as **"Product preview · planned"**. |
| UPI apps | Named as text, exactly as the checkout copy lists them. The checkout's `UpiIcon.tsx` uses simplified stand-in icons, not official logos, so those weren't used. |
| Payment alert card | Labelled **"Illustrative alert"**. Matching is described as alert-based, **not bank-confirmed settlement**. |

## Re-render (from the repo root)
```powershell
node kit/tools/render.mjs --project projects/payxa_reel02
python projects/payxa_reel02/audio/score.py
python kit/audio/master.py projects/payxa_reel02
python kit/tools/encode.py projects/payxa_reel02
```
Captions: edit `script.json` → `python kit/tools/captions.py projects/payxa_reel02`. Keyframes: `motion/scenes_a|b|c.js` (absolute VO seconds).
