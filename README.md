# PearlNuts storefront (React + Vite + TypeScript + Tailwind)

Frontend for PearlNuts, a premium dry fruits, nuts and seeds store. This is a **frontend-only** project. There is no custom backend, no database and no Firebase or Supabase. The store (products, cart, checkout, payments) is meant to come from **WISH Headless** through the `src/services` folder.

> Until WISH Headless is connected, the site runs on clearly labelled **sample data**. Ordering, the contact form and sign in / sign up **refuse honestly** instead of pretending to work. There are no simulated payments and no fake order confirmations.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Node 20 or newer.

## Settings you will change first

Copy `.env.example` to `.env` (a `.env` with the mockup's values is included for convenience).

| Variable | What it does |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | Digits only, country code first. Drives the WhatsApp links: the footer (the only place WhatsApp is promoted site-wide; there is no floating button), the Contact page, and the help links in Track Order, checkout and sign-in. **Empty hides all WhatsApp UI.** |
| `VITE_CONTACT_EMAIL` | Shown on the Contact page and the footer. |
| `VITE_WISH_API_BASE_URL`, `VITE_WISH_CLIENT_ID` | WISH Headless connection. Public values only. Never put a private key in this project. |
| `VITE_BASE` | Optional. Where the site is served from (`./` for relative paths). |
| `VITE_ROUTER=hash` | Optional. Use `/#/shop` style links on hosts that cannot rewrite every path to `index.html`. |

The WhatsApp number and email in `.env` were read from the design mockup. **Confirm them with the client**: one of the posters prints the number differently.

## Where things live

```
src/
  config/        site.ts (business details, menu), commerce.ts (delivery, lucky draw, payments),
                 content.ts (page copy, videos, reviews), images.ts (your own photos)
  services/      ALL data access. wishApi.ts, productService.ts, categoryService.ts,
                 cartService.ts, orderService.ts, contactService.ts, authService.ts, sample/ (sample catalogue)
  components/    layout/, common/, products/, home/, cart/, auth/
  pages/         Home, Shop, Product, Cart, Checkout, Combos, Lucky Draw, About, Contact, Policy, Account, 404
  context/       Cart, Toast, Wishlist, AuthPrompt (the Sign in / Sign up prompt)
  hooks/  utils/  types/
```

The pages and components never call a backend directly. They only call the functions in `src/services`, so connecting WISH Headless means editing that folder only.

## Adding your own photos

Everything is drawn from a placeholder illustration until a photo is set. Put images in `src/assets/` (or `public/`) and list them in `src/config/images.ts`: product photos by slug, category tiles, combo boxes, video thumbnails, the hero and the promo banner. A photo replaces the illustration automatically.

## Centred text on the home page

The text blocks beside a picture on the home page (the hero, the Lucky Draw offer and the "Healthy Choices. Happy Living." banner) are centred in their column on every screen size, with the badge, buttons, tick list and prize pills centred too. The picture stays on the right on a laptop or desktop and drops below the text on a phone. Text inside cards (products, categories, reviews, footer) stays left-aligned on purpose, because that is easier to read in a card. To go back to left-aligned text, remove `text-center` and `justify-center` from `Hero.tsx`, `LuckyDrawSection.tsx` and `PromoBanner.tsx`. In the Lucky Draw table card there is extra room at the top so the gold and silver coins sit above the "Lucky draw entries" heading instead of covering it.

## Shop by category tiles

On the home page the three category tiles (Nuts, Dry Fruits, Seeds) are coloured tiles with a round picture on top and the name below, three across on every screen (`src/components/home/CategoryCards.tsx`). Tapping a tile swaps the picture for a short message and a "Shop now" link to that category's shop page. It closes again with the small x, the Escape key or a tap anywhere else, and only one tile is open at a time. The messages are in `categoryMessages` in `config/content.ts` (TODO(client): draft wording, keep them short because the tiles are narrow on a phone). The tile colours are in `tileTone` at the top of `CategoryCards.tsx`. The round pictures are the drawn bowls until you add category photos in `config/images.ts` (`categoryImages`).

## Home page picture slider

The picture beside "Nature's Goodness" on the home page is a slider (`src/components/home/HeroSlider.tsx`). Five pictures slide in one by one, about every 4.5 seconds, and then start again from the first: the mixed bowl, nuts, seeds, dry fruits and the gold coin lucky draw. Under the picture a small link takes the visitor to that shop page (or to the Lucky Draw page), and five dots let them jump to any picture. It stops while the mouse is over it, while a dot has keyboard focus, while the tab is hidden and while it is off screen. Visitors who ask their device for reduced motion get no auto-play and no sliding (the dots still work). The gold coin slide is left out when the lucky draw is switched off or over (`luckyDraw` in `config/commerce.ts`).

The pictures are drawings until you have photos: put each photo in `public/images/site/` and write its path in `config/images.ts` (`heroImage` for the first slide, `heroSlideImages` for `nuts`, `seeds`, `dry-fruits` and `lucky-draw`). To change the names, links, order or add a slide, edit `heroSlides` in `config/content.ts`; to change the speed, edit `SLIDE_MS` in `HeroSlider.tsx` (and `--hs-ms`, the sliding time, in `HeroSlider.css`).

## Videos

The five upright (9:16, like an Instagram reel) cards in the Watch section drift slowly sideways and loop (2 videos show on a phone, 3 on a tablet, 4 on a small laptop and all 5 from 1280px, so a desktop shows five at once before the row starts to drift; on a laptop or desktop the picture is also capped by the screen height, so the heading and the whole card box fit on one screen, which makes the picture a little shorter than 9:16 on a short screen: the rule is `--watch-img-h` in `VideoSection.tsx`; the speed is the `speed` prop of `src/components/common/AutoScrollRow.tsx`, 30px a second). The row stops on hover, focus or touch, and stays still for visitors who ask for reduced motion. Each video plays by itself, on a loop, with no sound, only while it is on screen, has a Pause button, and stays paused for visitors whose device asks for reduced motion. To add a video, copy an MP4 into `public/videos/` and write its path (for example `/videos/brand-story.mp4`) in the `videos` list in `src/config/content.ts`, or paste a YouTube video id (a Short works well) instead. Keep clips short (10 to 30 seconds), upright 9:16, under about 8 MB. Cards with neither show "Coming soon". Instagram's own embed cannot be made to play muted and on a loop inside a page, so use the reel's video file (the client's own content). The five titles are placeholders until the real reels are chosen.

## "Why choose PearlNuts?" motion

The motion is plain CSS and a small script, with no animation library. `src/components/home/WhyChoose.css` holds every animation, `useWhyMotion.ts` decides when they play, and `WhyIcons.tsx` has the four icons (the same drawings as before, split into parts so they can move). On scroll the badge and heading fade up, the gold underline draws under "PearlNuts?", and the four cards follow 120ms apart, once only. With a mouse a card lifts 8px, its border turns gold and it tilts up to 5 degrees toward the pointer. On a phone a tap lifts the card for a moment. The icons play when the card appears and again on hover or tap. For visitors who ask for reduced motion nothing moves (the colour change on hover stays). The four cards always sit in one row, on every screen size: on a phone and small tablet a card shows the icon and title only (the short description is kept for screen readers), and the description shows from 768px up. The page is only hidden while the script is running, so if the script cannot start the section simply shows. To change the timing, edit `STAGGER_MS` and `MAX_TILT_DEG` at the top of `useWhyMotion.ts`.

## Connecting WISH Headless

Every place that needs the store is marked `TODO(wish)`:

- `src/services/wishApi.ts`: `isWishConnected()`, the request helper and where authentication goes (public client id only).
- `productService.ts`, `categoryService.ts`: load products and categories.
- `cartService.ts`: today the cart is saved in the browser (localStorage). Swap in the store cart here.
- `orderService.ts`: hand the cart and customer details to the store's checkout and payment flow, and return where to send the visitor.
- `contactService.ts`: contact form.
- `authService.ts`: sign in and sign up. Some headless platforms use a hosted login page and a redirect instead of an in-page form; if that is the case here, make the buttons start that redirect and remove the password fields. Passwords are never saved or logged by this project.

No endpoints are invented in this project. Take the exact calls from the official WISH Headless documentation. Once the connection is configured, the "Sample data" labels disappear by themselves.

## Track Order (India Post and SD Courier)

`/track` lets a customer choose a courier, type the tracking number and open that courier's **own** tracking page. The number is checked for its format first (India Post numbers are 13 characters, such as `RX123456789IN`) and copied to the clipboard so it can be pasted on the courier's page.

The page does not show parcel status itself. Courier tracking pages are made for people (India Post's may ask for a verification code), and no public address is invented here. Live status inside the site would need a server-side tracking service, or the tracking details saved on the store's order once the Wix store is connected.

- Couriers are listed in `src/config/couriers.ts`.
- **SD Courier:** paste its official tracking page address into `trackUrl` there. Until then the page offers to check the parcel on WhatsApp instead of opening a link.
- Links to the page: header truck icon, mobile menu, footer.

## FSSAI registration and About text

The home page shows the FSSAI logo and the registration number (`fssai` in `src/config/site.ts`, logo in `src/assets/brand/fssai-logo.webp`), and the number is repeated in the footer. Only the logo and the number are used from the certificate, no personal details. The About page story is the client's own text (`about.story` in `src/config/content.ts`); its commitment, sourcing and packaging sections are still draft copy and are labelled as such.

## Payments: Cash on Delivery and Online Payment (Razorpay)

Checkout offers both. Razorpay is connected on the store side, in the store's own payment settings. It is not wired into this project, and the Razorpay key secret must never be put in this project, because everything here is public.

**Delivery charge, the ₹150 Cash on Delivery minimum and the advance** (all in `src/config/commerce.ts`: `delivery.codAdvance` = ₹100, `delivery.codMinOrder` = ₹150 and the `deliveryZones` list; the maths is `zoneForState`, `deliveryCharge`, `isCodAllowed` and `paymentAmounts` in `src/utils/pricing.ts`):

- Delivery prices are kept per zone (a list of states) in `deliveryZones`. **Tamil Nadu**: Cash on Delivery ₹20 flat; Online Payment by parcel weight, ₹60 up to and including 2 kg (the client confirmed this covers 1.5 to 2 kg) and ₹80 above 2 kg. **Every other state** (the zone marked `otherStates`, the client confirmed a flat price): ₹100 flat for Cash on Delivery and for Online Payment, any weight. The parcel weight is every pack in the cart added up (`grams` on each cart line; a combo counts all its items, for example 1.5 kg) and only matters where the price depends on weight. Delivery is never counted towards the lucky draw, which uses the goods total only.
- Cash on Delivery needs a goods total of at least ₹150. Below that the COD choice is greyed out with "Add ₹X more to use Cash on Delivery, or pay online" and Online Payment is used.
- Cash on Delivery: the customer pays a ₹100 advance online first (never more than the bill) and the rest in cash when the order arrives. The advance is taken off the bill, for example goods ₹238 + ₹20 = ₹258, so ₹100 now and ₹158 on delivery. The button reads "Pay ₹100 Advance & Place Order".
- Online Payment: the whole bill (goods + delivery by weight) is paid online.
- The cart page only says "Calculated at checkout", because the delivery charge depends on the payment method, the weight and the state. The checkout works it out. Until a state is chosen it quotes Tamil Nadu.
- If a state ever matches no zone (for example the `otherStates` zone is removed), the checkout shows a notice with a link to the Contact page, "Not set yet" for delivery, and switches the order button off, rather than show an invented charge.
- `placeOrder` receives these figures as `amounts` for reference only. The store must work out the real delivery charge, total and advance itself. When the store is connected, it should return the store's payment address for the online payment (or the COD advance). Until then every order refuses honestly: nothing is ordered, nothing is charged, and no confirmation is shown.
- The client confirmed the ₹150 minimum and the ₹100 advance apply in every state.
- TODO(client): write in the Refund Policy what happens to the ₹100 advance if a Cash on Delivery parcel is refused (the advance is taken off the bill).

The labels and hints are in `src/config/commerce.ts` (`paymentOptions`).

## Sign in / Sign up on Add to Cart

The first time a visitor adds something to the cart (and only when the cart is empty), a Sign in / Sign up dialog opens. "Continue as guest and add to cart" adds the item and remembers the choice for the rest of the visit. Closing the dialog cancels the add. Until the store is connected, the Sign in and Sign up buttons check the details and then say plainly that accounts are not available yet; nothing is saved and nobody is shown as signed in. The same forms are on `/account`. To always ask, or never ask, change `requireChoice` in `src/context/AuthPromptContext.tsx`.

## Things the client still needs to confirm

Search the code for `TODO(client)`:

- WhatsApp number and email (see above), and the real social links (`config/site.ts`).
- Free delivery: the client does not offer it, so every free-delivery message is hidden (`delivery.freeDeliveryEnabled = false` in `config/commerce.ts`). Set it to `true` to bring back the cart progress bar and the policy text; the old poster rule ("above ₹999", exactly ₹999 not counting) is still stored there.
- Lucky draw: the posters disagree on the number of winners (1 or 10). Ten is used. No rule is given above ₹2,500, so the top slab is capped at 7 entries. Eligibility and full terms are blank.
- Combo pricing: at list prices the nine seeds in the **9 Seeds Combo** cost ₹485 for 100g each, so the ₹499 combo is ₹14 *more* than buying them separately. The Premium Combo (₹999) is ₹11 less than its 14 items (₹1,010). The **Nuts & Dry Fruits Combo** (6 items × 250g, ₹1,444) is ₹37 less than its items at list prices (₹1,481). No "You save" text is shown for this reason.
- Combos on the home page sit still in one row with round arrow buttons on the left and right (one combo fills a phone, two fill a desktop; swiping and the Tab key work too, and the row snaps to a whole combo). No auto-scroll. See `src/components/home/ComboCarousel.tsx`. Each combo has a `unitWeight` (100g or 250g) in `src/services/sample/catalog.ts`.
- Product page layout (`ProductPage.tsx`): on a laptop or desktop (1024px and up) the picture stretches to the height of the text column, so it ends level with the Add to Cart / Buy Now row, and the four points (delivery, 100% natural, Cash on Delivery, online payment) sit in one full-width row under both the picture and the text. They stay in one row on every screen size (icon above the text on a phone). The spacing, the headline, the price, the buttons and the picture width scale with the screen height (the `--pp` variable and `svh` sizes on the top block), so the whole block and the four points fit on the first screen from a window about 620px tall; a taller screen gets more room. Below 1024px the picture is a square above the text.
- Nutrition table on the product page (`NutritionTable.tsx`, maths in `src/utils/nutrition.ts`): one column whose heading and values follow the pack size picked above ("Per 50g", "Per 100g", "Per 250g", "Per 1kg" and so on). The values stored per product are per 100g (`NutritionFacts`), so 50g is half, 250g is 2.5 times and 1kg is ten times (energy is rounded to a whole kcal, the rest to one decimal). The values themselves are samples (labelled "Sample values") until the client sends the real lab or label figures.
- Shop filter price: a two-handle slider (`src/components/products/PriceSlider.tsx`, built from two plain range inputs, so no library and it works with the keyboard and by touch) replaces the Min / Max boxes. Its ends are the cheapest and dearest price of the whole shop for the chosen pack size (`priceBounds` in `ShopPage.tsx`, steps of ₹5, ₹10 or ₹50 by range), the list updates about a quarter of a second after the handle stops, and a handle left at an end means no limit on that side (nothing is added to the address). Changing the pack size clears the price range because prices differ a lot between 50g and 1kg.
- Product rating and sold counts (the "★ 4.8 (1.2k sold)" line on cards and the product page): the numbers in `src/services/sample/catalog.ts` (`sampleStats`) are made-up samples, labelled "Sample" on the product page and under the sample-data badges on the lists. Real values must come from the store (review average, units sold). The line hides itself when a product has no rating, and the bracket hides when there is no sold count.
- Reviews are placeholders marked "Sample". Replace them with real reviews, then set `sampleReviews = false`.
- The home page Reviews section is a rail of framed photographs that overlap each other (shingled), with the middle one opened out to carry its review. The picture is not scaled when the frame opens: the frame is a window onto it, so it re-crops and shows more. It turns to the next review by itself every 6 seconds (`AUTO_ADVANCE_MS` in `src/components/home/Testimonials.tsx`) until a visitor uses it, waits while the pointer is over it or it is off screen, and does not move by itself for visitors who ask for reduced motion. Visitors can click a closed frame, use the arrow buttons, dots or arrow keys, or swipe or drag. Customer photos go in `reviewImages` in `src/config/images.ts` (by review id: "review-1" to "review-6"); a review without a photo shows a drawn bowl of the product named by its `artSlug`. Add or remove reviews in the `reviews` list in `src/config/content.ts` (the rail adapts to any number).
- About, Privacy, Terms and Refund copy are drafts. Nutrition values are typical figures, labelled as sample.
- Logo: the site uses `src/assets/brand/pearlnuts-logo.webp` and `pearlnuts-logo-wordmark.webp`, made from the supplied logo. The original PNG is kept in `design-source/` and is not shipped with the site.

## Deploying

`npm run build` produces a static site in `dist/`. Any static host works. With the default router the host must send every path to `index.html` (a "single page app" rewrite). If it cannot, build with `VITE_ROUTER=hash`.

### Netlify (for team approval)

- **From Git:** connect the repository on Netlify. `netlify.toml` already sets the build command (`npm run build`), the publish folder (`dist`) and the single page app rewrite.
- **Drag and drop:** run `npm install` then `npm run build`, and drop the `dist` folder on https://app.netlify.com/drop. `public/_redirects` is copied into `dist`, so links like `/shop` open directly.
- Set the public environment values (`VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`) in Netlify under Site configuration, Environment variables. Never add a Razorpay secret key.
- `public/_headers` tells search engines not to index this approval copy. Delete that file before the real launch.
- A Netlify address is open to anyone who has the link. Share it only with the team.

## Notes

- The delivery charge (if any) is not known, so the cart says "Calculated at checkout" and never shows an invented amount.
- The mobile menu and filter sheet close with Escape. They do not trap keyboard focus yet.
