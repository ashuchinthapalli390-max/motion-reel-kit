# PayXa × CodeXa — Reference Analysis, VO Timing & Storyboard (v1)

Status: **style frames v1 are ready for review. Nothing has been animated yet. Animation starts only after you approve.**
Frames: `styleframes/png/SF01–SF17.png` (1080×1920). Contact sheet: `styleframes/PayXa_styleframes_contact_sheet.jpg`.
Frame source (editable HTML/CSS): `styleframes/frames_a–d.html`. Logo layers: `assets/payxa_mark.png`, `assets/payxa_wordmark.png`, `assets/payxa_logo_lockup.png`, all cut from the original file with no redrawing.

---

## 1. Reference analysis

**Reference video** (72 s, 16:9, 30 fps, about 28 hard cuts, so a new visual idea every 1.5–3 s)

| Area | What it does | How PayXa adapts it |
|---|---|---|
| Palette | Only three values: near-black, signal red, warm off-white. Backgrounds rotate between black, red and paper on almost every cut. | Uses PayXa's own palette (#080808 / #ED172B / #F2EFEA) with the same black→paper→red rotation for rhythm. |
| Type | Wide grotesk at weight 900 for shouted words, a condensed sans for stacks, mono for UI and captions, one serif italic for a soft aside ("the usual way."). Words are set very large and often run past the frame. | Archivo Expanded Black, Anton, JetBrains Mono and Instrument Serif Italic, used in the same roles. |
| Motion | Hard horizontal motion blur on entries, echo/ghost trails, letters that stretch and squash, word-by-word builds, outline-to-solid fills, mask reveals from a light line, checkerboard "render" fill. | Each frame shows one of these mid-move (blur trail on SF01, SF09 and SF12; echo on SF04 and SF16; line reveal on SF07). |
| Light | One recurring element: a thin red light line with a white flare that slices, wipes and reveals. | This becomes PayXa's signature. The logo's red slash *is* the light line in the reveal (SF08). |
| UI | Clean dark cards connected by glowing red node wires (Claude→MCP→After Effects), a typed prompt box, timeline rows. | Used for the product story: checkout → app alert → match → API/webhook → dashboard (SF10–SF13). |
| Graphic gags | Big red/black question marks, red starburst under shouted text, camera viewfinder brackets, render ETA counter. | Used for the problem section (SF04 ETA, SF06 starburst and question marks, SF08 brackets). |
| Finish | Film grain, soft vignette, slight chromatic bloom on whites, no stock 3D clutter. | Same finish on every frame. |

**Reference posters** add the print layer: brutalist type stacks (*Those Who Dare*, *If They Think*), a red redaction bar over a grey newspaper (*What If It Works*), torn paper and halftone, editorial micro-labels (VOL.001 / EST. 2026 / crosshair / checker strip). These show up in SF02, SF03, SF14 and SF15.

## 2. Voiceover timing (86.44 s, original file, unedited)

Transcribed with word timestamps (`voiceover_timing.json`). Pauses were found at 3.3, 4.7, 9.0, 22.7, 25.1 and 35.6 s.
Some lines (especially after 1:18) sound partly Telugu, and the automatic English transcript there is approximate. **Please confirm or send the exact script** so the on-screen words match what she says.

| Time | VO (approx.) | Section |
|---|---|---|
| 00.00–02.72 | Your business is online and customers are ready. | Hook |
| 03.54–04.44 | Orders are also coming. | Hook |
| 05.02–08.68 | But are you checking screenshots to confirm the payments? | Problem |
| 09.12–14.14 | For online payments there are Razorpay, Cashfree, Stripe, PayU… gateways like that. | Gateways |
| 14.50–22.34 | …KYC, approvals, transaction charges, integration challenges — it takes a long time to set up. | Gateways |
| 23.02–26.96 | Okay — if you accept direct UPI, the customer scans the QR. | Direct UPI |
| 27.20–29.52 | They send screenshots saying they have paid. | Direct UPI |
| 29.52–34.80 | But is the payment received / matched to the correct order? Check every transaction manually? | Pain peak |
| 35.98–37.88 | Your business deserves something better. | Turn |
| 38.26–43.78 | So, introducing **PayXa**, a smarter direct UPI payment automation platform. | **Reveal** |
| 44.26–45.64 | Your customer pays with UPI. | Workflow 1 |
| 46.50–49.50 | Your connected PayXa app detects authorized payment alerts. | Workflow 2 |
| 50.60–53.64 | Transaction details help you match with website orders. | Workflow 3 |
| 54.84–55.90 | You can review unclear payments. | Workflow 4 |
| 56.72–63.30 | Developer-friendly APIs, webhooks, merchant dashboard — everything connected in one workflow. | Dev |
| 63.70–67.92 | Less manual checking, smarter payment tracking, more time for your business. | Benefits |
| 68.46–74.08 | PayXa — your UPI, your business, smarter automation — powered by CodeXa Agency. | Brand |
| 74.56–78.04 | And this is just the beginning. PayXa is coming soon. | Coming soon |
| 78.38–86.16 | Official launch updates → follow @payxa.in, turn on post notifications. Stay tuned, be the first to know. | End card |

## 3. Storyboard

Cut density follows the reference: about 2.5 s per visual beat. Most frames below hold 2–4 internal beats (word builds, UI state changes) so that the screen never sits still.

| SF | Time | Visual | Motion plan (in → hold → out) | Transition out | Key SFX |
|---|---|---|---|---|---|
| 01 | 0:00–0:04.4 | "YOUR BUSINESS *is* ONLINE." + order toasts | A flare dot ignites, the light line draws across, ONLINE slams in from the left with a blur trail. At 3.5 s order toasts stack in from the right (one per beat). | The last toast whips left (horizontal blur smear). | Low hit + riser tail, three soft UI pings |
| 02 | 0:05–0:08.7 | Newspaper paper, three screenshot phones, loupe, red bar "CONFIRM PAYMENT?" | Masthead lines draw, CHECKING drops word by word, the screenshots fall in with a tilt and bounce, the loupe zooms onto the ref no., the red bar wipes across on "confirm". SCREENSHOTS? stamps in. | Red bar fills the frame (red wipe). | Paper slap, camera shutter, marker swipe |
| 03 | 0:09–0:20.4 | Black + red column: PAYMENT GATEWAYS → KYC. / APPROVALS. / CHARGES. / INTEGRATION | Words are driven by the VO: each word hits on its spoken syllable, a stamp lands on it, the red scribble draws around KYC, the strike draws through INTEGRATION. Slow camera push-up the stack. | Stack compresses and drops (squash). | Stamp thuds ×4, pen scribble |
| 04 | 0:20.8–0:22.4 | Mono grey "SETUP." checker fill, 2% bar, ETA counter | The checker fill flickers in, digits roll, the bar crawls. STILL WAITING. echo-stacks. | Digits glitch → hard cut to black. | Clock ticks, low drone |
| 05 | 0:23–0:29.5 | DIRECT (outline) + UPI (red), 3D phone with QR scan line, customer chat + screenshot | DIRECT draws its stroke, UPI fills. The phone swings in (rotateY), the scan line sweeps on "scan". Chat bubbles pop on 27.2 s with the screenshot thumbnail. | Phone spins out, whip pan. | QR beep, message pops |
| 06 | 0:29.5–0:35 | Paper + transaction ledger, red starburst, RECEIVED? MATCHED? MANUALLY?! | The ledger scrolls fast behind. RECEIVED? / MATCHED? type on, the question marks drop and wobble, the starburst punches in on "every", MANUALLY?! stretches like the reference's STRETCH. | Starburst collapses to a dot. | Ledger scroll whirr, cartoon-free "punch" hit |
| 07 | 0:36–0:38 | Black, light line, "deserves *something* BETTER." | Near silence. BETTER. rises out of the light line (mask reveal) with a reflection below. | The light line tilts to the logo's slash angle. | Music drops out, sub swell |
| **08** | **0:38.3–0:40.5** | **Logo reveal** | The tilted light line becomes the red slash of the mark. The white P and A shapes slide in along their own edges, then a light sweep, sparks and an echo pulse. The wordmark slides up on "PayXa". The brackets lock. | Push into the red glow. | **Signature impact + reverse whoosh + low boom; music kicks in** |
| 09 | 0:40.5–0:43.8 | SMARTER / [DIRECT UPI] / PAYMENT (outline) / AUTOMATION | Line-by-line kinetic build with blur entries alternating left/right. The red tag box wipes behind DIRECT UPI. | AUTOMATION smears right into SF10. | Rhythmic ticks on each word |
| 10 | 0:44–0:46 | Paper: YOUR CUSTOMER PAYS WITH [UPI.] + checkout window (concept) | The browser window flips up from flat. The cursor clicks Pay ₹1,499 and the button ripples. | Ripple expands to black. | Click, soft confirm tone |
| 11 | 0:46.5–0:49.5 | Merchant app phone, alert banner "Payment alert detected ₹1,499" | The phone rises. The alert banner drops from the top with a blur trail and settles, and the Listening dot pulses. DETECTS. stamps. | Banner flies down into SF12's right card. | Notification chime (custom, not an OS sound) |
| 12 | 0:50.6–0:56 | ORDER card ↔ ALERT card → MATCHED, then status list | The cards slide in from both sides and the wires draw to the centre. MATCHED pops on "match". At 54.8 s the list builds: Matched / Pending / **Review required**. Footnote: "based on alert details, not bank settlement". | The list scrolls up into the API graph. | Wire zap, match "lock" |
| 13 | 0:56.7–1:03.3 | EVERYTHING CONNECTED + node graph + code card + dashboard | Nodes light in VO order (APIs → webhooks → dashboard). The code types, the dashboard bars grow, a pulse travels along the wires. | Pull back fast, black frame. | Typing, data blips |
| 14 | 1:03.7–1:08 | Brutalist stack: LESS / MANUAL CHECKING / SMARTER / PAYMENT TRACKING / MORE TIME / *for your business.* | Three hits on the three VO phrases, the scribble draws around SMARTER, the serif line writes on. | Hard cut to black. | Three punchy hits on the beat |
| 15 | 1:08.5–1:14 | Lockup + YOUR UPI. / YOUR BUSINESS. / SMARTER AUTOMATION. + POWERED BY CODEXA AGENCY | The lockup is already lit from the line. The statement builds word-locked to the VO, the checker strips slide in, the CodeXa credit tracks in. | Red flash wipe. | Brand hit, shimmer |
| 16 | 1:14.5–1:18 | Full red: *and this is just the beginning.* COMING / SOON + logo chip | COMING SOON slams with an echo stack (reference's FUUUU outline repeats). The logo chip pops. | SOON zooms through. | Big final impact |
| 17 | 1:18–1:26.4 | End card: lockup, tagline, COMING SOON tag, @payxa.in follow card, notification toggle | The card builds. The cursor taps Follow, then the bell toggle flips on "notifications". *Stay tuned* writes on. Hold on the logo for the last 2 s. | Fade to black on the logo. | Tap, toggle click, closing logo sting |

## 4. Sound plan

- **Music:** a dark, minimal electronic/trap-hybrid bed, about 90–100 BPM, licensed (I'll propose 2–3 options from a royalty-free library for your approval). It stays sparse until 0:36, drops out for SF07, and the full groove starts on the logo hit at 0:38.8.
- **SFX:** about 35–45 cues total, placed only on meaningful keyframes (word slams, stamps, UI pops, match lock, logo). There's no sound on every small motion.
- **Mix:** the VO sits around −14 LUFS-integrated for the final master (Instagram-safe, peak −1 dBTP). The music ducks 6–9 dB under speech, and the SFX stay below the VO.

## 5. Notes on brand and accuracy

- The logo is used exactly as supplied. Only the dark background was keyed out, and the mark and wordmark were split so they can animate separately. White-on-light never happens: on paper scenes the logo sits on a black chip.
- Every product screen is a **concept UI** and is labelled as such on the frame. The match state is described as alert-based and **not** bank settlement. The code on SF13 is labelled *illustrative*.
- Competitor gateways are not shown by logo. They appear only as the general category "Payment gateways" (the VO still names them).
- The QR codes are decorative patterns and cannot be scanned.
- Safe zone: key text stays between y≈220 and y≈1720 and x≥56 px. The HUD micro-labels sit outside it on purpose; they're decorative and fine if the Reels UI covers them.

## 6. Open questions for you

1. Is the exact VO script available (especially the Telugu lines after 1:18)?
2. Do you have **real PayXa screenshots** (merchant app, dashboard, checkout)? They'd replace the concept UI in SF10–SF13.
3. Is there a CodeXa Agency logo file? SF15 and SF17 currently use a typeset "CodeXa Agency".
4. Any real merchant or product photos you'd like in the opening (the poster references used B&W photo cut-outs)? Right now the opening is all type and UI, like the reference video.
