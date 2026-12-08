# Golden Empire — Screen Flow

This document maps screens, navigation paths, and the enquiry handoff. All screens are statically generated; the only interactive transitions are client-side filtering, galleries, the menu, and WhatsApp links.

## 1. Screen inventory

| # | Screen | Route | Entry points | Primary action | Exits |
| --- | --- | --- | --- | --- | --- |
| S1 | Home | `/` | Direct, brand links, logo | Explore collection / enquire | S2, S5, S6, S7, S8 |
| S2 | Collection | `/collection` | Nav, home, brand pages, CTAs | Filter/search, open product | S3, enquiry, S5 |
| S3 | Product detail | `/collection/[slug]` | Cards, related, deep link | Enquire on WhatsApp | S2, S3 (related), enquiry |
| S4 | Brand landing | `/brands/[brand]` | Home brand grid, deep link | Choose category | S2 (pre-filtered), enquiry |
| S5 | Custom orders | `/custom-orders` | Nav, home hero slide 3 | Start bespoke enquiry | Enquiry, S2 |
| S6 | About | `/about` | Nav, home story | Enquire / view collection | Enquiry, S2 |
| S7 | Contact | `/contact` | Nav, footer, CTAs | Send enquiry via form/WhatsApp | Enquiry, social |
| S8 | Not found | any unknown | Bad/expired links | Return home/collection | S1, S2 |

## 2. Global navigation

```mermaid
flowchart TD
    Start([Visitor lands]) --> Home[S1 Home /]

    Home -->|Nav / View Collection| Collection[S2 Collection /collection]
    Home -->|Brand tile| Brand[S4 Brand /brands/brand]
    Home -->|Hero slide 3 CTA| Custom[S5 Custom Orders]
    Home -->|Our Story| About[S6 About]
    Home -->|Nav / Get in Touch| Contact[S7 Contact]
    Home -->|Featured product card| Product[S3 Product Detail]

    Collection -->|Product card| Product
    Product -->|Back to Collection| Collection
    Product -->|Related piece| Product

    Brand -->|Category tile| Collection
    Brand -->|View All Pieces| Collection
    Collection -->|Brand filter| Brand

    Header[/Header: nav + WhatsApp/] --> Collection
    Header --> Custom
    Header --> About
    Header --> Contact
    Header --> WhatsApp[[WhatsApp enquiry]]

    Footer[/Footer: nav + social/] --> Home
    Footer --> Collection
    Footer --> Contact
    Footer --> WhatsApp

    Custom --> WhatsApp
    About --> WhatsApp
    Contact --> WhatsApp
    Collection --> WhatsApp
    Product --> WhatsApp

    AnyUnknown([Unknown route]) --> NotFound[S8 Not Found]
    NotFound --> Home
    NotFound --> Collection
```

## 3. Product discovery flow

```mermaid
flowchart TD
    A([Open Collection]) --> B{Choose entry}
    B -->|Brand tab| C[Filter by brand]
    B -->|Category tab| D[Filter by category]
    B -->|Search| E[Type name or detail]
    B -->|Selects| F[Purity / Occasion]
    B -->|Browse all| G[All pieces]

    C --> H[Apply combined filters]
    D --> H
    E --> H
    F --> H
    G --> H

    H --> I{Results?}
    I -->|Yes| J[Product grid]
    I -->|No| K[Empty state + hint]
    K -->|Category selected| L[Enquire about category]
    K -->|Clear filters| A

    J -->|Open card| M[Product detail]
    M -->|Enquire| N[[WhatsApp: price & availability]]
    M -->|Related piece| M
    M -->|Back to Collection| A

    C --> O[URL: ?brand=...]
    D --> P[URL: ?category=...]
    O --> Q[Shareable / deep-linkable view]
    P --> Q
```

Notes:
- Brand and category selections are written to the URL; purity, occasion, and search are session-only.
- Changing brand clears a category that the brand does not offer.
- Clearing filters resets all controls and removes `brand`/`category` from the URL.

## 4. WhatsApp enquiry handoff (sequence)

```mermaid
sequenceDiagram
    actor U as Visitor
    participant S as Golden Empire site
    participant W as WhatsApp

    U->>S: Click "Enquire on WhatsApp"
    Note over S: Select message template<br/>(general / product / custom / category / form)
    S-->>U: Open wa.me link with pre-filled text
    U->>W: Review and send message
    W-->>U: Continue conversation with the brand

    Note over S,W: No message data is stored by the site.<br/>All context arrives as the WhatsApp message text.
```

Message templates:
- General: "Hello Golden Empire, I'd love to find out more…"
- Product: "I'm interested in {name}. Could you share the price and availability?"
- Custom: "I would like to enquire about creating a bespoke jewellery piece."
- Category: "I'm interested in {brand} {category}. Could you share the available pieces and prices?"
- Form: "My name is {name}… Piece of interest: {piece}… {message}"

## 5. Contact form flow

```mermaid
flowchart TD
    A([Contact page]) --> B[Open enquiry form]
    B --> C[Enter name - required]
    C --> D[Optional piece of interest]
    D --> E[Enter message - required]
    E --> F[Submit]
    F --> G{Name and message present?}
    G -->|No| H[Show inline error]
    H --> B
    G -->|Yes| I[Compose WhatsApp message]
    I --> J[[Open WhatsApp with text]]
    J --> K[Visitor reviews and sends]
```

## 6. Custom order flow

```mermaid
flowchart LR
    A([Custom Orders page]) --> B[Read bespoke intro]
    B --> C{Ready to start?}
    C -->|Enquire| D[[WhatsApp: bespoke enquiry]]
    C -->|Not yet| E[Read four-step process]
    E --> F[1 Begin with an idea]
    F --> G[2 Refine the design]
    G --> H[3 Approve the details]
    H --> I[4 Meet your piece]
    I --> D
    D --> J[Continue privately with the team]
```

## 7. Brand landing flow

```mermaid
flowchart TD
    A([Home brand grid]) --> B[Brand page]
    B --> C[Category tiles with counts]
    C -->|Category has pieces| D[Collection filtered by brand + category]
    C -->|Category empty| E[Show enquiry prompt]
    E --> F[[WhatsApp: category enquiry]]
    D --> G[Product detail]
    G --> H[[WhatsApp: product enquiry]]
    B -->|View All Pieces| I[Collection all brands]
```

## 8. Not-found flow

```mermaid
flowchart LR
    A([Unknown / expired URL]) --> B[Not found: Piece not found]
    B --> C[Explore collection]
    B --> D[Return home]
    C --> E[Collection]
    D --> F[Home]
```

## 9. Plain-text fallback

```text
Home
├─ View Collection ──► Collection ──► Product ──► WhatsApp enquiry
├─ Shop by Brand ────► Brand ──► Category ──► Collection (filtered) ──► Product
├─ Hero slide 1/2 ───► Collection
├─ Hero slide 3 ─────► Custom Orders ──► WhatsApp bespoke enquiry
├─ Our Story ────────► About ──► WhatsApp / Collection
└─ Get in Touch ─────► Contact ──► WhatsApp / Instagram / Form ──► WhatsApp

Global
├─ Header: Home, Collection, Custom Orders, About, Contact, WhatsApp
├─ Footer: nav links, Instagram, WhatsApp
└─ Floating WhatsApp button (all screens) ──► WhatsApp enquiry
```
