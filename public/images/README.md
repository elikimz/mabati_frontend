# Approved photo slots

The prerender build uses only approved Roof Solutions photos placed in this folder. Do not add stock, AI-generated, internet-sourced or other-company imagery. Use descriptive alt text only when the actual photo supports it; the current empty slots use generic labels and brand colours.

| Slot | Base filename | Use |
| --- | --- | --- |
| Homepage hero | `hero-kenya.webp` | Approved Kenyan roofing/project photo |
| About banner | `about.webp` | Approved business/site photo |
| Site exterior | `factory-exterior.webp` | Only if it genuinely shows the business site |
| Operations | `roll-forming-machine.webp` | Only if it genuinely shows that equipment |
| Materials stock | `steel-coils-stock.webp` | Only if it genuinely shows steel coils |
| Finished product | `finished-sheets.webp` | Only if it genuinely shows roofing sheets |
| Delivery | `delivery-truck.webp` | Only if it genuinely shows the delivery vehicle |
| Staff | `staff.webp` | Optional, only if supplied and approved |
| Completed project | `installed-roof-kenya.webp` | Only if it genuinely shows a completed roof in Kenya |
| Product detail | `product-<product-slug>.webp` | A real photo of that exact product, for example `product-box-profile.webp` |

For responsive delivery, optionally add matching `-480`, `-960` and `-1440` variants in AVIF/WebP and JPEG, for example `hero-kenya-480.avif`, `hero-kenya-960.webp`, and `hero-kenya-1440.jpg`. Include the base `.jpg` or `.jpeg` as the legacy fallback when supplying WebP/AVIF. The generator discovers those files automatically, emits `<picture>`/`srcset`/`sizes`, and sets image dimensions. Keep each file near or below 150 KB when possible and retain the 3:2 aspect ratio (1200 × 800 base). The homepage hero is the only image marked high priority; images below the fold load lazily.

If a matching photo is absent, the page uses an existing Roof Solutions brand-colour slot. Needed, subject to the real photos actually existing: `hero-kenya.webp`, `about.webp`, `factory-exterior.webp`, `roll-forming-machine.webp`, `steel-coils-stock.webp`, `finished-sheets.webp`, `delivery-truck.webp`, `staff.webp` (optional), `installed-roof-kenya.webp`, and `product-<product-slug>.webp` for any product photos supplied. Do not mislabel photos or imply the supplier owns a factory, machine or vehicle unless that is confirmed by the photo and business owner.
