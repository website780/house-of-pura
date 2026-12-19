# houseofpura.com audit (19 Dec 2026)

## What the site is

WordPress 6.6 on the Goodlayers "TravelTour" theme (a travel-agency template), with Revolution Slider, Contact Form 7 and a "Product Enquiry" plugin. It is a B2B export and private-label business, enquiry only: no prices, no checkout, no product detail pages (every product link is `#`).

Company: House of Pura LLP, 901 The Summit Business Bay, off Andheri-Kurla Road, opp. PVR Cinema, Prakashwadi, Andheri East, Mumbai 400093. +91 85914 11885, info@houseofpura.com.

Brand colours in use: oxblood #670E18, red #CA252D. Logo reds sampled: #C82020 (lit face), #981820 (mid), #680810 (shadow). Fonts: Poppins, Open Sans, and a theme font (ArcaMajora) that fails to load because it is hot-linked from the theme's demo server, so the hero headline falls back to Times.

## Pages

| URL | Content |
|---|---|
| / | Rev-slider hero (stock jar photo, "Exporting 5000+ Indian food & FMCG products / Your Vision, Our Execution"), stats (7 years, 20+ countries, 5000+ products), 6 "Why House of Pura" cards, 4 industries, 3 featured categories (Flour, Makhana, Spices Powder), Importer / Vendor enquiry form, 3 testimonials, 3 blog posts (all 3 are spam, see below), footer |
| /shop-all/ | All products grid, "Add to Enquiry" buttons |
| /product-category/<slug>/ | 21 category pages, no descriptions |
| /about-us/ | Founder story: electrical and computer engineer at Motorola, five years in the US from 2006, back to India into the family real-estate construction business, then exports. Sections: From Circuit Boards to Spice Boards / Building Bridges / Innovation Meets Tradition / Connecting Cultures / Vision of Growth |
| /blog/ | 10 posts, 5 real, 5 spam |
| /testimonials/ | Mitesh S (Western Australia), Suman K (Sydney), Jasmine D (listed as Chile and as Mumbai), duplicated blocks |
| /contact/ | Phone, email, address, form; shows a public "Please install and activate the Wp Google Map Plugin" error |
| /enquiry-cart/ | Enquiry list (product, price, quantity, message) |
| /my-account/ | Login / register with email or phone OTP |
| /vendor | Linked from the homepage form tabs, returns 404 |

## Catalogue (349 products in 21 lines; full list in current-catalogue.json)

| Line | Count | Line | Count |
|---|---|---|---|
| Whole Spices | 17 | Namkeen | 34 |
| Spices Powder | 23 | Banana Chips | 5 |
| Dry Whole Chilli | 9 | Vacuum Chips | 6 |
| Masala | 36 | Makhana | 14 |
| Jaggery | 22 | Jowar Puff | 9 |
| Lentils & Pulses | 14 | Oatmeal Puff | 9 |
| Flour | 9 | Fryums ("Fyrums" on site) | 16 |
| Khakhra | 13 | Papad | 6 |
| Khari, Nankhatai & Rusk | 6 | Khichiya Papad | 5 |
| Chikki | 7 | Mukhwas | 39 |
| Candy | 50 | | |

Every product has one 1080 x 1080 packshot on white (bowl or heap of the product, stock-style). No pack sizes, MOQ, shelf life, origin, HS code or spec sheet anywhere.

The enquiry form's dropdown lists jaggery as three lines (Kolhapuri; Punjabi & South Indian; Palm & Coconut) but there is only one jaggery page.

## Problems found

1. **Spam injected into the blog.** Five posts ("The Ever-Evolving Landscape of Modern Communication", "...of Online Entertainment" twice, "...of Digital Entertainment", "The Multifaceted World of Modern Living"), author "root", dated Jun 2025 to Jan 2026, contain a link to a Turkish casino site. Three of them are on the homepage. This usually means a compromised admin account or plugin. Fix on the current site now, independent of the redesign: delete the posts, check WordPress users for unknown admins, change all passwords, update core, theme and plugins, run a malware scan.
2. Theme demo leftovers: links to /traveltour/main4/destinations/ and tour-grid pages, 2019 demo images, fonts hot-linked from demo.goodlayers.com, jQuery error in console.
3. The "5000+ products" claim against 349 listed products.
4. Typos: "Fyrums", "Popular Categries", "Black Mustarad Powder", "Dark Brawn Jaggery Ball", "Cheddar Chesse", "5 In 1 Mukhwash", "EXPORT-SEERVICES" (file name).
5. Stock photography throughout (hero jars, scales with coins, generic kitchen shots). Nothing shows House of Pura's own sourcing, people, packing or shipments.
6. The real differentiator, private label (formulation, packaging design, documentation, export), is buried in six equal cards.
7. Copyright year 2024; "Developed by" credit in footer.

## Real content worth keeping

- Founder story (About page), rewritten tighter.
- Certifications: Spices Board, Coconut Board, FSSAI, APEDA, Tea Board.
- Six value points: competitive prices, customised branding, end-to-end support, export services, quality assurance, wide range.
- Four audiences: retail and wholesale; restaurant and catering; manufacturing; supermarket and food service.
- Three testimonials (Western Australia, Sydney, Chile).
- Five genuine articles: Why Whole Spices Are Essential in Every Kitchen; Top 5 Whole Spices You Should Buy from a Reliable Manufacturer in India; A Guide to Jaggery Varieties; Exporting Pure Jaggery from India; Innovative Packaging Techniques by Wholesale Lentils Manufacturers.
- Two enquiry forms: importer (name, email, phone, product line, message) and vendor/supplier (name, email, phone, company, brand, designation, website, message).
