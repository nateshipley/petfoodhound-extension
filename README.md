# PetFoodHound Browser Extension

Source code for the lightweight, 100% offline browser extension built for [PetFoodHound](https://petfoodhound.com).

Calculate true pet food and cat litter unit costs (`$/lb`, `$/oz`, estimated `$/1,000 kcal`) and 30-day feeding budgets directly in your browser popup — with zero permissions, zero tracking, and zero external network requests.

![PetFoodHound Extension Preview](assets/screenshot.png)

## Features

- **Unit Price Calculator (`$/lb` & `$/oz`):** Supports single bags, cans, and multi-pack cases in `lb`, `oz`, or `kg`.
- **Calorie-Adjusted Cost (`$/1,000 kcal`):** Compare dry kibble, wet canned, freeze-dried raw, and air-dried formulas on a calorie basis.
- **US Median Benchmarks:** Instant comparison against category median `$/lb` benchmarks.
- **30-Day Feeding Budget:** Estimates daily calories and monthly cost using the veterinary RER formula (`70 * kg^0.75 * activity multiplier`).

## Install

- **Chrome Web Store:** [PetFoodHound — Pet Food $/lb Calculator](https://chromewebstore.google.com/detail/petfoodhound-pet-food-lb/bkomfccnbbjkfikboadibnaoplkipflb)

## Load Locally (Development)

1. Clone or download this repository.
2. Open `chrome://extensions/` and enable **Developer mode**.
3. Click **Load unpacked** and select the `extension/` folder.

## Package for Store Upload

```bash
./scripts/package.sh
```

The archive is written to `dist/petfoodhound-extension-v<version>.zip`.

## Privacy & Releases

- [Privacy Policy](PRIVACY.md) — 100% local execution, `"permissions": []`, no telemetry.
- [Changelog](CHANGELOG.md)

## License

MIT
