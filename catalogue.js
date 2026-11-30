/* ==========================================================================
   REYA CATALOGUE: the only file you need to edit to change the website.

   To ADD a piece:  copy one product block below, paste it at the TOP of the
                    list, change the details, and put its photos in /images.
   To MARK SOLD:    change  status: "in-stock"  to  status: "sold-out".
   To REMOVE:       delete its block (from { to },).

   Categories, filters, "New in", the category tiles and the product pages
   all build themselves from this list. Nothing else needs to change.
   ========================================================================== */

window.REYA = {

  store: {
    name: "Reya",
    byline: "by Saloni Agarwal",
    tagline: "Jaipur craftsmanship, now in Bangalore",
    area: "Jayanagar, Bangalore",
    address: "Jayanagar, Bangalore",          // EDIT: full street address
    mapsUrl: "https://maps.app.goo.gl/BQVfnA2LrGap3irr8",
    instagram: "https://www.instagram.com/reya_blr/",
    instagramHandle: "@reya_blr",
    whatsapp: "",                            // EDIT: number with country code, digits only, e.g. "919800000000"
    phone: "",                               // EDIT: shown in the footer if filled in
    email: "",                               // EDIT
    hours: "",                               // EDIT: e.g. "Mon–Sat, 11 am – 8 pm"
    currency: "INR",
    shippingNote: "Shipping across India. Ready pieces are dispatched within a week; made-to-order pieces take longer. Ask us for timelines.",
    returnsNote: "Every piece is handcrafted, so please message us before returning anything and we will help.",
  },

  /* Homepage slideshow. Use your best campaign photos. */
  hero: [
    { image: "images/campaign-haveli.webp", eyebrow: "Festive 2026", title: "The Haveli Edit", cta: "Explore", category: "Lehengas" },
    { image: "images/wine-velvet-lehenga.webp", eyebrow: "Winter weddings", title: "Velvet & Dabka", cta: "Shop now", category: "Lehengas" },
    { image: "images/sage-organza-saree.webp", eyebrow: "New in", title: "Organza, Lightly", cta: "Shop sarees", category: "Sarees" },
  ],

  /* THE LOOKBOOK. Chapters run in this order; each look is a product id from the list below.
     mark: a short word set in giant red letters around the chapter's opening photo (up to 7 letters).
     To add a look: add the product below, then put its id in a chapter's looks list. */
  lookbook: {
    season: "Festive 2026",
    title: "The Haveli Edit",
    subtitle: "A lookbook from Reya by Saloni Agarwal",
    cover: "images/campaign-haveli.webp",
    statement: "Shot in the light of an old Jaipur haveli, these are pieces made slowly, by hand, for the occasions you will remember.",
    intro: "Twelve looks in four chapters, from bridal ivory and velvet to the everyday heirlooms you will wear for years. Every piece can be seen, tried and fitted at our Jayanagar store, and most can be made to your measurements.",
    chapters: [
      { title: "Ivory & Wine", mark: "SHAADI", note: "For the wedding, and everything around it.", looks: ["ivory-mukaish-lehenga", "wine-velvet-lehenga", "champagne-cape-set"] },
      { title: "Organza & Sequin", mark: "SAREE", note: "Sarees that move with you.", looks: ["sage-organza-saree", "midnight-sequin-saree"] },
      { title: "The Colours of Rajasthan", mark: "RANG", note: "Bandhej, leheriya and gota, in the shades of the city that taught us.", looks: ["rani-bandhej-anarkali", "blush-gota-sharara", "peach-tissue-anarkali", "mustard-leheriya-set"] },
      { title: "Everyday Heirlooms", mark: "ROZ", note: "Lighter pieces, made to be worn often and kept for years.", looks: ["mint-chikankari-set", "powder-mirror-coord", "emerald-gota-dupatta"] },
    ],
    /* the craft ribbon under the introduction: large words, then a small line */
    crafts: ["Gota patti", "Mukaish", "Zardozi", "Bandhej", "Leheriya", "Chikankari", "Dabka", "Mirror work"],
    ribbon: ["Hand-worked in Jaipur", "Fitted in Bangalore", "Made to your measure"],
    interlude: { image: "images/craft-gota.webp", alt: "An artisan's hands, wearing a thimble, stitching gold gota and sequins onto blush net", after: 2, kicker: "The hand behind it", quote: "Every border is stitched by hand, so no two pieces are ever quite the same.", text: "Each look is worked by artisans in Jaipur on a wooden adda frame, one motif at a time: gota patti, mukaish, zardozi, bandhej and leheriya." },
  },

  /* status: "in-stock" | "made-to-order" | "sold-out"
     added:  the date it arrived (YYYY-MM-DD). The newest show first in "New in".
     swatches: the colour dots shown beside the colour (main colour first, then the embroidery).
     images: first photo is the main one; add more for the gallery.
     These are sample pieces with placeholder prices. Replace them with Reya's own. */
  products: [
    { id: "ivory-mukaish-lehenga", name: "Ivory Mukaish Lehenga", category: "Lehengas", colour: "Ivory", swatches: ["#EFE8DA", "#C8C5BC"], price: 48500, status: "made-to-order", added: "2026-10-24",
      images: ["images/ivory-mukaish-lehenga.webp"], description: "Soft net lehenga worked all over with silver mukaish and seed pearls, with a matching blouse and a sheer dupatta.",
      fabric: "Net, with a cotton-silk lining", work: "Mukaish, pearl, hand embroidery", sizes: ["XS", "S", "M", "L", "XL", "Custom"] },
    { id: "wine-velvet-lehenga", name: "Wine Velvet Lehenga", category: "Lehengas", colour: "Wine", swatches: ["#5C1521", "#B08A4A"], price: 56000, status: "made-to-order", added: "2026-10-22",
      images: ["images/wine-velvet-lehenga.webp"], description: "Deep wine velvet with antique gold dabka and zardozi at the hem and blouse. Paired with a net dupatta edged in gota.",
      fabric: "Velvet, net dupatta", work: "Dabka, zardozi", sizes: ["XS", "S", "M", "L", "XL", "Custom"] },
    { id: "blush-gota-sharara", name: "Blush Gota Sharara Set", category: "Sharara Sets", colour: "Blush", swatches: ["#E9C6BD", "#CDA95E"], price: 24800, status: "in-stock", added: "2026-10-20",
      images: ["images/blush-gota-sharara.webp"], description: "Short kurta and flared sharara in blush chanderi, edged with hand-applied gota patti. Comes with an organza dupatta.",
      fabric: "Chanderi, organza dupatta", work: "Gota patti", sizes: ["XS", "S", "M", "L", "XL"] },
    { id: "sage-organza-saree", name: "Sage Organza Saree", category: "Sarees", colour: "Sage", swatches: ["#A8B79E", "#C9AA6B"], price: 18900, status: "in-stock", added: "2026-10-18",
      images: ["images/sage-organza-saree.webp"], description: "Sheer sage organza with a fine zardozi border. Comes with an unstitched blouse piece.",
      fabric: "Organza", work: "Zardozi border", sizes: ["Free size"] },
    { id: "midnight-sequin-saree", name: "Midnight Sequin Saree", category: "Sarees", colour: "Navy", swatches: ["#1E2640", "#6E7C9B"], price: 22500, status: "in-stock", added: "2026-10-15",
      images: ["images/midnight-sequin-saree.webp"], description: "Pre-draped saree covered in tonal sequins, with a structured embellished blouse. Zip closure, ready to wear.",
      fabric: "Georgette", work: "Sequin, hand embellishment", sizes: ["XS", "S", "M", "L"] },
    { id: "champagne-cape-set", name: "Champagne Cape Set", category: "Indo-Western", colour: "Champagne", swatches: ["#E5D2B2", "#F4EEE3"], price: 21000, status: "in-stock", added: "2026-10-12",
      images: ["images/champagne-cape-set.webp"], description: "Sheer cape worked with pearls and sequins, over a fitted bustier and a fluid skirt.",
      fabric: "Organza cape, satin skirt", work: "Pearl, sequin", sizes: ["XS", "S", "M", "L"] },
    { id: "rani-bandhej-anarkali", name: "Rani Bandhej Anarkali", category: "Anarkalis", colour: "Rani pink", swatches: ["#C0185A", "#D4AF5A"], price: 16400, status: "in-stock", added: "2026-10-10",
      images: ["images/rani-bandhej-anarkali.webp"], description: "Silk bandhej anarkali, tied and dyed by hand, with a gota border at the hem and a matching dupatta.",
      fabric: "Silk", work: "Bandhej, gota", sizes: ["S", "M", "L", "XL"] },
    { id: "peach-tissue-anarkali", name: "Peach Tissue Anarkali", category: "Anarkalis", colour: "Peach", swatches: ["#F0C2A4", "#CFA65C"], price: 19500, status: "sold-out", added: "2026-10-06",
      images: ["images/peach-tissue-anarkali.webp"], description: "Floor-length tissue anarkali with gold embroidery at the yoke and a sheer tissue dupatta.",
      fabric: "Tissue", work: "Zari embroidery", sizes: ["S", "M", "L"] },
    { id: "powder-mirror-coord", name: "Powder Mirror Co-ord", category: "Co-ords", colour: "Powder blue", swatches: ["#B6CBDF", "#D9D9D6"], price: 12500, status: "in-stock", added: "2026-10-02",
      images: ["images/powder-mirror-coord.webp"], description: "Cropped jacket with small mirror work and thread embroidery, worn over flared palazzos.",
      fabric: "Cotton silk", work: "Mirror, thread", sizes: ["XS", "S", "M", "L", "XL"] },
    { id: "mint-chikankari-set", name: "Mint Chikankari Set", category: "Kurta Sets", colour: "Mint", swatches: ["#BFDCCB", "#FFFFFF"], price: 9800, status: "in-stock", added: "2026-09-28",
      images: ["images/mint-chikankari-set.webp"], description: "Straight kurta in fine white chikankari, with straight pants and a mulmul dupatta.",
      fabric: "Mulmul cotton", work: "Chikankari", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
    { id: "mustard-leheriya-set", name: "Mustard Leheriya Set", category: "Kurta Sets", colour: "Mustard", swatches: ["#D8A325", "#E9D8A6"], price: 8600, status: "in-stock", added: "2026-09-25",
      images: ["images/mustard-leheriya-set.webp"], description: "Leheriya kurta with a fine gota lace trim, straight pants and a matching dupatta.",
      fabric: "Cotton silk", work: "Leheriya, gota lace", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
    { id: "emerald-gota-dupatta", name: "Emerald Gota Dupatta", category: "Dupattas", colour: "Emerald", swatches: ["#0F5C45", "#D0AE5C"], price: 6800, status: "in-stock", added: "2026-09-20",
      images: ["images/emerald-gota-dupatta.webp"], description: "Silk dupatta with a wide hand-applied gota patti border on all four sides.",
      fabric: "Silk", work: "Gota patti", sizes: ["One size"] },
  ],
};
