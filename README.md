# Aura & Co. — Impact.com tag testing storefront

A deliberately small retail site for exercising GTM tags, Google Consent Mode v2,
and Impact.com partner tracking. Ten products, flat structure, no backend.

## Run it

    npm install
    npm run dev

## Add your GTM container

Two blocks in `index.html` are commented out — the container snippet in `<head>`
and the `<noscript>` iframe in `<body>`. Uncomment both and replace `GTM-XXXXXXX`
in each. The Consent Mode defaults above them already run first, which is the
part that has to be right.

## Routes

| Path             | Purpose                                  |
|------------------|------------------------------------------|
| `/`              | Hero + all ten products                  |
| `/product/:id`   | Product detail                           |
| `/signup`        | Account creation, hashed email           |
| `/lead`          | Stylist booking — fixed-payout conversion|
| `/checkout`      | Bag, promo code, place order             |
| `/confirmation`  | Receipt with the values that were sent   |

## dataLayer events

| Event                  | Fires when                        | Key payload                                        |
|------------------------|-----------------------------------|----------------------------------------------------|
| `page_view`            | every route change                | `page.path`                                        |
| `consent_updated`      | banner choice                     | all four v2 signals                                |
| `select_item`          | product clicked in the grid       | `ecommerce.items[]`                                |
| `view_item`            | product page opens                | `ecommerce.items[]`, `value`                       |
| `add_to_cart`          | Add to bag                        | `ecommerce.items[]`, `value`                       |
| `begin_checkout`       | bag first has contents            | `ecommerce.items[]`, `value`                       |
| `promo_applied`        | valid code entered                | `promo.code`, `promo.rate`                         |
| `user_signup`          | account created                   | `user.customer_id`, `user.customer_email_hash`     |
| `lead_form_submitted`  | booking requested                 | `lead.lead_id`, `lead.category`, `lead.status`     |
| `purchase`             | Place order                       | `ecommerce.transaction_id`, `value`, `items[]`     |

`ecommerce` is cleared with a `{ ecommerce: null }` push before each ecommerce
event so stale items never merge into the next one.

In dev, every push is also logged to the console with an `[dataLayer]` prefix.

## Promo codes

`SUMMER20` — 20% off. `WELCOME10` — 10% off. Anything else shows an error.

## Click ID

Land on any URL with `?irclickid=abc123`. It is stored in `sessionStorage` and
re-appended to every internal link, so it survives client-side navigation. The
current value is shown in the footer and on the confirmation page, and is
included on `user_signup`, `lead_form_submitted`, and `purchase`.

## Consent

Defaults are denied for all four v2 signals, set in `index.html` before GTM.
The banner offers accept all, reject all, and per-signal choices; the result is
persisted to `localStorage` and pushed via `gtag('consent', 'update', ...)`.
"Reset consent" in the footer clears it and reloads.

## Not yet built

The Dev HUD. When you come back to it, the interceptor has to be installed in
`index.html` before GTM loads — GTM replaces `dataLayer.push` with its own
processor, so anything patching it from a React effect runs too late.
