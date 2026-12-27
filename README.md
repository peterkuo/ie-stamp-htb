# IE Stamp Duty & HTB Calc

An offline-first Ireland residential property calculator combining **Revenue.ie Stamp Duty** (`1%` up to €1M, `2%` €1M–€1.5M, `6%` over €1.5M, VAT-exclusive adjustment for new builds), **Help to Buy (HTB)** (`10%` up to €30,000 / €35,000 for qualifying contracts, €500,000 cap, ≥ 70% LTV check, 4-year Income Tax + DIRT cap), and **Central Bank of Ireland** mortgage rules (`4× LTI` for First-Time Buyers, `3.5× LTI` for subsequent buyers, `90% LTV` limit).

- **Region**: Republic of Ireland (`IE`) · Tax year `2025–2026`
- **Privacy**: 100% client-side in your browser, zero uploads, zero ads or broker links.
- **Directory**: [TaiOne Web Apps](https://peterkuo.github.io/webApps/)

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/ie-stamp-htb/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a self-contained offline HTML copy (`offline.html`). That file stays frozen on its release even when online.

## Development

Use Node.js 22.15+ or 24+ and Git from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Open [the local preview](http://127.0.0.1:4173/). All monetary arithmetic in `calc.js` runs in integer Euro cents and exports `LAW_META` for tax-year review tracking.

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
