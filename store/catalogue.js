/* ==========================================================================
   REYA CATALOGUE: the only file you need to edit to change the website.

   To ADD a piece:  copy one product block below, paste it at the TOP of the
                    products list, change the details, and put its photos in
                    the images/reya folder.
   To MARK SOLD:    change  status: "in-stock"  to  status: "sold-out".
   To REMOVE:       delete its block (from { to },).
   No price yet?    use  price: null  and the site shows "Price on request".

   Categories, filters, "New in", the category tiles and the product pages
   all build themselves from this list.
   ========================================================================== */

window.REYA = {

  store: {
    name: "Reya",
    byline: "by Saloni Agarwal",
    tagline: "Crafted with heritage. Curated with intention.",
    announcement: "Now open in Jayanagar, Bangalore · Personal styling in store",
    area: "Jayanagar, Bangalore",
    address: "Jayanagar, Bangalore",          // EDIT: full street address
    opened: "23 August 2026",
    mapsUrl: "https://maps.app.goo.gl/BQVfnA2LrGap3irr8",
    instagram: "https://www.instagram.com/reya_blr/",
    instagramHandle: "@reya_blr",
    whatsapp: "",                            // EDIT: digits with country code, e.g. "919800000000"
    phone: "",                               // EDIT
    email: "",                               // EDIT
    hours: "",                               // EDIT: e.g. "Mon–Sun, 11 am – 8 pm"
    currency: "INR",
    shippingNote: "Shipping across India. Message us for delivery timelines on ready and customised pieces.",   // EDIT
    returnsNote: "Every piece is handcrafted, so please message us before returning anything and we will help.", // EDIT
  },

  /* Homepage slideshow. link: "#visit" scrolls to the store section; category opens the shop filtered. */
  hero: [
    { image: "images/reya/festive-rack-2.webp", eyebrow: "Karwa Chauth · Diwali · Bhai Dooj", title: "The Festive Edit 2026", cta: "Explore the edit", category: "All" },
    { image: "images/reya/store-front-night.webp", eyebrow: "Now open in Jayanagar", title: "A new address for Reya", cta: "Visit the store", link: "#visit" },
    { image: "images/reya/store-interior-racks.webp", eyebrow: "Jaipur craftsmanship", title: "Crafted with heritage, curated with intention", cta: "Shop the collection", category: "All" },
  ],

  /* Opening film, shown once per visit. creamAt is the second the film turns cream, so the page around it can match. */
  intro: { video: "images/reels/intro.mp4", poster: "images/reels/intro.jpg", creamAt: 7.6, maxSeconds: 11 },

  /* "Reya in motion": short vertical films, 9:16. */
  reels: [
    { video: "images/reels/reel-festive.mp4", poster: "images/reels/reel-festive.jpg", label: "Festive Edit 2026", title: "A look for every occasion" },
    { video: "images/reels/reel-flagship.mp4", poster: "images/reels/reel-flagship.jpg", label: "Flagship", title: "From vision to final detail" },
    { video: "images/reels/reel-craft.mp4", poster: "images/reels/reel-craft.jpg", label: "Heritage craft", title: "It begins with a detail" },
    { video: "images/reels/reel-moodboard.mp4", poster: "images/reels/reel-moodboard.jpg", label: "The studio", title: "Where every reference comes together" },
  ],

  /* The category tiles on the homepage, in this order. image is optional. */
  featuredCategories: [
    { name: "Lehengas", image: "images/reya/festive-rack.webp" },
    { name: "Festive Sets", image: "images/reya/set-blush-embroidered.webp" },
    { name: "Jewellery", image: "images/reya/jhumka-classic.webp" },
    { name: "Bags & Clutches", image: "images/reya/clutch-mirror-red.webp" },
    { name: "Sarees" },
    { name: "Anarkalis" },
    { name: "Sharara Sets" },
    { name: "Kurta Sets" },
  ],

  /* status: "in-stock" | "made-to-order" | "sold-out"
     added:  the date it arrived (YYYY-MM-DD). The newest show first in "New in".
     price:  a number, or null for "Price on request".
     sample: true marks a placeholder piece. Delete these once your own photos are in. */
  products: [
    /* ---- From Reya's Instagram (names and details to be confirmed by the store) ---- */
    {
      id: "classic-jhumka",
      name: "The Classic Jhumka",
      category: "Jewellery",
      colour: "Gold, emerald, ruby",
      price: null,
      status: "in-stock",
      added: "2026-10-23",
      images: ["images/reya/jhumka-classic.webp"],
      description: "A little tradition, a lot of timeless charm. A classic jhumka with a carved stone top and a gold bell, made to finish every festive look.",
      work: "Jewellery by House of Damaya",
      sizes: ["One size"],
    },
    {
      id: "emerald-statement-drops",
      name: "Emerald Statement Drops",
      category: "Jewellery",
      colour: "Emerald, sapphire, gold",
      price: null,
      status: "in-stock",
      added: "2026-10-23",
      images: ["images/reya/earrings-emerald-drop.webp"],
      description: "Long statement earrings layered with emerald and sapphire stones. A little more drama for the festive season.",
      work: "Jewellery by House of Damaya",
      sizes: ["One size"],
    },
    {
      id: "blush-embellished-ensemble",
      name: "Blush Embellished Ensemble",
      category: "Festive Sets",
      colour: "Blush",
      price: null,
      status: "in-stock",
      added: "2026-10-22",
      images: ["images/reya/set-blush-embroidered.webp"],
      description: "From the Reya Festive Edit 2026. Soft blush worked with hand-placed beads, sequins and thread embroidery, for celebrations that call for something more.",
      work: "Hand beadwork, thread embroidery",
      sizes: ["XS", "S", "M", "L", "XL", "Custom"],
    },
    {
      id: "mirror-work-clutch",
      name: "Mirror Work Clutch",
      category: "Bags & Clutches",
      colour: "Red, gold",
      price: null,
      status: "in-stock",
      added: "2026-10-07",
      images: ["images/reya/clutch-mirror-red.webp"],
      description: "A refined expression of Indian craft and contemporary style, worked with mirrors and pearls and designed to complement the art of dressing.",
      work: "Mirror work, pearl",
      sizes: ["One size"],
    },
    {
      id: "kundan-box-clutch",
      name: "Kundan Box Clutch",
      category: "Bags & Clutches",
      colour: "Antique gold",
      price: null,
      status: "in-stock",
      added: "2026-10-07",
      images: ["images/reya/clutch-kundan-box.webp"],
      description: "An antique-gold box clutch set with kundan stones, made to sit beautifully with your Indian wardrobe.",
      work: "Kundan, metalwork",
      sizes: ["One size"],
    },
    {
      id: "pearl-fringe-clutch",
      name: "Pearl Fringe Clutch",
      category: "Bags & Clutches",
      colour: "Gold, pearl",
      price: null,
      status: "in-stock",
      added: "2026-10-07",
      images: ["images/reya/clutch-pearl-fringe.webp"],
      description: "Gold beadwork with a fall of pearl fringing and a top handle. A closer look at the colour and craft.",
      work: "Beadwork, pearl",
      sizes: ["One size"],
    },
    {
      id: "beaded-top-handle-bag",
      name: "Beaded Top-Handle Bag",
      category: "Bags & Clutches",
      colour: "Black, multicolour",
      price: null,
      status: "in-stock",
      added: "2026-10-07",
      images: ["images/reya/bag-beaded-handle.webp"],
      description: "Black bead-embroidered bag with jewel-tone motifs and a top handle. A detail worth carrying.",
      work: "Bead embroidery",
      sizes: ["One size"],
    },
    {
      id: "pastel-floral-lehenga",
      name: "Pastel Floral Lehenga",
      category: "Lehengas",
      colour: "Mint, pastel floral",
      price: null,
      status: "made-to-order",
      added: "2026-08-21",
      images: ["images/reya/lehenga-pastel-floral.webp"],
      description: "A soft mint lehenga with a floral ground and an embellished blouse, styled in the Reya studio. Every detail is shaped around the woman who wears it.",
      work: "Hand embroidery",
      sizes: ["Custom"],
    },

    /* ---- SAMPLE pieces: placeholders until the store's own product photos are added ---- */
    { id: "ivory-mukaish-lehenga", sample: true, name: "Ivory Mukaish Lehenga", category: "Lehengas", colour: "Ivory", price: null, status: "made-to-order", added: "2026-10-20",
      images: ["images/samples/ivory-mukaish-lehenga.webp"], description: "Net lehenga worked with silver mukaish and seed pearls, with a sheer dupatta.", fabric: "Net", work: "Mukaish, pearl", sizes: ["XS", "S", "M", "L", "XL", "Custom"] },
    { id: "wine-velvet-lehenga", sample: true, name: "Wine Velvet Lehenga", category: "Lehengas", colour: "Wine", price: null, status: "made-to-order", added: "2026-10-18",
      images: ["images/samples/wine-velvet-lehenga.webp"], description: "Wine velvet with antique gold dabka and zardozi.", fabric: "Velvet", work: "Dabka, zardozi", sizes: ["XS", "S", "M", "L", "XL", "Custom"] },
    { id: "blush-gota-sharara", sample: true, name: "Blush Gota Sharara Set", category: "Sharara Sets", colour: "Blush", price: null, status: "in-stock", added: "2026-10-16",
      images: ["images/samples/blush-gota-sharara.webp"], description: "Short kurta and sharara edged with hand-applied gota patti.", fabric: "Chanderi", work: "Gota patti", sizes: ["XS", "S", "M", "L", "XL"] },
    { id: "sage-organza-saree", sample: true, name: "Sage Organza Saree", category: "Sarees", colour: "Sage", price: null, status: "in-stock", added: "2026-10-14",
      images: ["images/samples/sage-organza-saree.webp"], description: "Sheer organza with a fine zardozi border.", fabric: "Organza", work: "Zardozi", sizes: ["Free size"] },
    { id: "midnight-sequin-saree", sample: true, name: "Midnight Sequin Saree", category: "Sarees", colour: "Navy", price: null, status: "in-stock", added: "2026-10-12",
      images: ["images/samples/midnight-sequin-saree.webp"], description: "Pre-draped saree in tonal sequins.", fabric: "Georgette", work: "Sequin", sizes: ["XS", "S", "M", "L"] },
    { id: "rani-bandhej-anarkali", sample: true, name: "Rani Bandhej Anarkali", category: "Anarkalis", colour: "Rani pink", price: null, status: "in-stock", added: "2026-10-10",
      images: ["images/samples/rani-bandhej-anarkali.webp"], description: "Silk bandhej anarkali with a gota border.", fabric: "Silk", work: "Bandhej, gota", sizes: ["S", "M", "L", "XL"] },
    { id: "peach-tissue-anarkali", sample: true, name: "Peach Tissue Anarkali", category: "Anarkalis", colour: "Peach", price: null, status: "sold-out", added: "2026-10-06",
      images: ["images/samples/peach-tissue-anarkali.webp"], description: "Floor-length tissue anarkali with zari at the yoke.", fabric: "Tissue", work: "Zari", sizes: ["S", "M", "L"] },
    { id: "mint-chikankari-set", sample: true, name: "Mint Chikankari Set", category: "Kurta Sets", colour: "Mint", price: null, status: "in-stock", added: "2026-09-28",
      images: ["images/samples/mint-chikankari-set.webp"], description: "Straight kurta in fine chikankari with a mulmul dupatta.", fabric: "Mulmul", work: "Chikankari", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
    { id: "mustard-leheriya-set", sample: true, name: "Mustard Leheriya Set", category: "Kurta Sets", colour: "Mustard", price: null, status: "in-stock", added: "2026-09-25",
      images: ["images/samples/mustard-leheriya-set.webp"], description: "Leheriya kurta set with gota lace.", fabric: "Cotton silk", work: "Leheriya, gota", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  ],
};
