# HA Parcel Card

A multi-carrier parcel tracking card for Home Assistant. Track parcels from all 98 carriers of the [ha-parcel-integrations](https://github.com/ha-parcel-integrations) family — PostNL, DHL, DPD, UPS, FedEx, USPS, GLS, bpost, La Poste, Evri and many more — in a single unified view, with support for letterbox mail images.

!!! note
    This card was created for the visual editor in Home Assistant. It is possible that the documentation is not complete for all features.

---

## Requirements

This card requires at least one parcel-tracking integration to be installed in Home Assistant. See [Installation](../installation.md) for the full list and links.

Every supported carrier, with its integration and what it supports, is listed under [Carrier types](configuration.md#carrier-types).

---

## Features

### :package: Parcel tracking

- **Multi-carrier** — any of the 98 supported carriers side by side; add the same carrier multiple times for multiple accounts or hubs
- **Automatic sensor names** — enter only the account name; the card builds all sensor entity IDs automatically, for both known naming schemes
- **Four tabs** — In Transit · Delivered · Sent · Letters
- **Split sections** — both Sent and Letters are split into *Still to be delivered* and *Delivered*
- **Click-to-expand** — click any parcel for barcode, delivery type and a direct tracking link
- **Delivery tracker for every carrier** — selecting a parcel shows Registered · Sorting centre · Out for delivery · Delivered, with an extra Pickup point step for parcels delivered via an official pickup point. All 95 carriers and custom share five inline SVG scenes, coloured from the configured carrier colour
- **What is in the parcel** — when the integration knows the contents (a shop's item titles, or text you set), it shows as a small line under the parcel's title; toggle with `show_contents`
- **Expected delivery** — a time window ("Today between 14:00 and 16:00"), a start time ("Today from 10:00"), a whole day ("Tomorrow") or a range of days ("Expected between 27 Nov and 29 Nov"), following the parcel contract of the integrations. For PostNL, once the courier is on the way, the card builds a window around PostNL's live expected time (at least ±15 minutes, narrowing as the courier gets closer, like the PostNL app) and shows PostNL's own two-hour window in the parcel's details
- **Historical tracking** — configure how many days back delivered parcels remain visible

### Carrier overview popup

Click a carrier's logo in the multi-carrier combo banner to open a popup listing every item for that carrier — parcels and letters — across all four tabs, grouped by section. Clicking an item expands its details (tracking number, status, delivery type, tracking link) in place, using the same accordion behaviour as the main list, so the popup stays open while you browse.

### Remove a parcel

Every parcel's detail panel has a small **Remove** control — handy for a cancelled order that stays on "unknown" forever. **Remove from Home Assistant** calls the integration's own `untrack_parcel` action, so the integration stops tracking the code; it is only offered when the integration has that action. **Only from this card** hides the parcel in the card and works for every carrier, including account-based ones. Hidden parcels are listed under **Hidden parcels** at the bottom of the card, each with a **Show again** button. Toggle it off with `show_remove_button: false`.

### Add parcel support

For every carrier whose integration has a `track_parcel` service — the tracking-code carriers, plus account-based ones that also accept a code, such as An Post, bpost, DHL and DPD — the card shows a "Add parcel" control that calls the integration's own `track_parcel` service directly — the parcel is genuinely registered with the integration, not just added to the card's own view. Toggle it off with `show_add_parcel: false` if you'd rather add parcels through the integration itself.

Which carriers have it is listed under [Carrier types](configuration.md#carrier-types). Account-based integrations without such a service (PostNL, DHL NL, Vinted Go, ...) don't need it: every parcel on the account appears automatically.

For GLS and Trunkrs, which can have multiple hubs (one per postal code), the carrier's configured `user` value is passed along automatically so the parcel lands on the right hub.

### :email: Letterbox mail

- **PostNL, bpost, USPS and DAO letters** — dedicated tab with scan images matched automatically from `image.*` entities (DAO sends a notice when mail is in your mailbox, without a scan)
- **Works across ha-postnl versions** — matching is based on the `mailitem-xxx` ID, not the entity name, so it survives integration updates

### :art: Visual interface

- **Carrier banners** — animated banner shown when no parcel is selected. With one carrier configured, that carrier's own banner/logo is shown. With two or more, the card automatically builds a combo banner from the logos of *only the carriers you've actually configured*
- **Custom branding** — configurable logo, van animation and banner per carrier
- **Header statistics** — shows count of parcels in transit and recently delivered
- **Carrier colours** — each carrier has its own accent colour, editable per carrier
- **PHU icons** — branded carrier icons via [custom-brand-icons](https://github.com/elax46/custom-brand-icons) when installed (coverage varies — see [Installation](../installation.md#optional-phu-carrier-icons))

The delivery illustrations work without PHU, card-mod or browser_mod. Logos sit inside fixed
panels: a released PHU icon takes priority, followed by the carrier's existing logo, then a
plain panel in the carrier colour. App-icon fallbacks have rounded corners. PHU logo colours
are darkened automatically when needed for at least 3:1 contrast on white. Registered and
Delivered have no logo. The current driving hero keeps the existing vehicle GIF or carrier
chip. Explicit step-image overrides take precedence over the shared scenes.

### :wrench: Customization

- **Toggle elements** — show/hide header, tabs, animation and placeholder
- **Layout reordering** — change the order of header, animation, tabs and list
- **Visual editor** — full configuration through the Home Assistant UI; sensor accounts are detected automatically
- **Media browser** — browse the HA media library from the editor to select logos, banners and placeholder images
- **Colour picker with hex input** — set custom carrier and header colours with one-click reset to the carrier default
