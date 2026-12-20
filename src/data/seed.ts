import heroJewelryWater from '../assets/images/hero_jewelry_water_1797780988961.jpg';
import type { CartItem, Order, Product, ProductCategory } from '../types';

export const HERO_IMAGE = heroJewelryWater;

export const BRIDAL_BANNER_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAzoQsVYhI2kshaE1YYByvb6VETJVjWDlHAtsTb4X1gWkRJPEkK1NeVNyFuXYWRvm5AeiSImLdyKfOJ9H_GLNRr8SSE0dezI_GH5ka6s6c5ZSvcL0maEDH0LzEsigtKYlIy2WPUZ7s8DKLQTPKImjInII1mN0A0KbnlvCtUEhkNd7SRd9G1V_r6BJEESj6dW2U4pUn8G6kDvfmw6kC9QBYit47vImsND6DuuFbJMzKG';

export const ADMIN_AVATAR_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCEqJHYqo_nA1asX3Jzk0PSbmMVtVIjU0vZ-YShh-NPxfVYowVcVm00bAjJ6tLRbk_y7HOMqb_PF4eotazTAVRb2ML9d0Yak9dlVb9TLPD4Qxt7lSbM0lWu1QJEE43YtJfW9FE6HdBBC4L05Y2elTU4tRPVQoxb5lvI1btvHXlDEcOlAGEt8zeeQydIAdeqNA1TMxI2Wb5UorD45P8iD1kbxhzYm4K7SBnFrILbn4wO';

export const ADMIN_MONOGRAM_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDhSGgwldu6Q4LbddnquiS5YCVowwAz5jgyMQ5HxxTUkSch9yMVdPtOznZR5LQVEHEJ9OVtl_yndUapi83JaQRdURKa1KR-9zPHUn7liwyzMwi5NBj4sxATsnhyDUcZCLIQpLsE6k9ZiPnWx1DTOFERAezm6nsfqC_fLTXwomZ677kXUdZ8NNaxbbqUztsgsNpt7OLYNGflVbYZphdR2JL4RyAK7UaTD001JOu89ceN';

export const CATEGORY_CARDS: {
  name: ProductCategory;
  image: string;
  alt: string;
}[] = [
  {
    name: 'Necklaces',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfcGbf_iq24eANL2YhoCc09_jO2uHuMP-b1R_pqu97RnA6fajX1g0WUNrMsgzRq7mAH9vq31IOUF25WhtL4Ndd0W0DjC3M-QbZtQnxlaRXJFUUpYkqFXyWTXT9Tu_-75AIHMfenjtwK51_QTbJ_AGWLyJBVhSmpNk6hL_ZumvPLlV1nae3C5LoyxUm2sAnYR4iTUzxoQquHMRIIluto9dXP091lbqGPh0gZ4_4x0Hz',
    alt: 'Delicate 18k champagne gold pendant necklace with emerald-cut diamond on ivory linen',
  },
  {
    name: 'Rings',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDe4nR92M2xLrVqnYKJQtsALCTETcVPGN3PaTS-wuFhp2vk7DUbdUBD7FxlMFedccjOa9KIB4pg67lbaZMxPAOpHD21jkUt8d7Jr6mC9QjZxm4-0Uw3ih9SqXjA-1rtygRZhjkTFC1oXWONKkVEzdTYo4g2TB3xokHmYUkMMOPXvxxoPpS6NZbX3IMGFm2neaNdEBkTT_xXjshUT_BNZ4PPqVWvxLi2CVHIqYqDq_SV',
    alt: 'Solitaire diamond ring set in brushed champagne gold on cream marble',
  },
  {
    name: 'Earrings',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDGaJMvgU2v67ia0LLwcaQoP_fb8FH-IAUd5eItCQLtqG35K89bmXLSUtoG1aO5ocsD7oNk96IHaG9FMyRnjvXzJDH0JY_yUvpiMFefu9lKlzxX6MQv1u8cg_2k9KI_A_G42dYxlSAI6C-m0urKkZQHg83PYCAJOe82cwn8HsTzVYkYJd8k-SUiK7HwPfx7ziuO8IZ1LgVBwazCvxI2474sZ6IYlNIR-MowLh6zF--J',
    alt: 'Sculptural 22k gold and pearl drop earrings on warm beige limestone',
  },
  {
    name: 'Bracelets',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMifOIUP-oMWN_ckFfXC-BQLDjoU4yjnpggvAZJ7eOpKAbg4VlTtjawVw5bvou21MGHRbZ7M7OssjMZHcijMAMDGbfepRdQ2S8fdbH69Cfkw5CcLdO7FDtf1KhOK_tMmMlTtDZNHGD-hrtk6nFEVq9IqPbe1uocBVAOU7KfAZZoLNOc8SycKZjEmM1x1ynw51Wbz0kpNTmUerZiB194XK3JDm1ZoW3F3wy1CrgpWvQ',
    alt: 'Sleek diamond tennis bracelet in champagne gold on ivory ceramic dish',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'noor-e-jahan-necklace',
    sku: 'BZR-NCK-001',
    name: 'Noor-e-Jahan Emerald & Diamond Necklace',
    collection: 'Haute Joaillerie',
    category: 'Necklaces',
    metal: '22K Gold',
    gemstone: 'Emerald',
    shortSpec: '22K Gold · Zambian Emerald · VS1 Diamond',
    price: 685000,
    stock: 4,
    maxStock: 8,
    badge: 'Certified',
    featured: false,
    bestSeller: false,
    rating: 5,
    reviewsCount: 18,
    description:
      'Handcrafted in Lahore, this heirloom choker pairs ethically sourced Zambian emeralds with VS1 brilliant-cut diamonds, articulated in solid 18K gold for effortless drape along the collarbone.',
    craftsmanship:
      'Crafted in solid 18K gold with 4.20 carats of natural Zambian emeralds and 1.85 carats of F-G color, VS1 clarity diamonds. Each link is individually articulated for fluid comfort.',
    certification:
      'Accompanied by an independent GIA gemstone dossier and BAZAAR 18K hallmark stamp guaranteeing gold purity, gemstone origin, and lifetime authenticity.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCOI6QXVT25m9RdIhhFXW1uKyCCXIIMGg3I5RBTSfVGNHd4ACLjQmZDjXWUjThDdoj5uA1GpP132c_YmxEib7yY57YDk3-5s6fjyhtlZJxBmHoLOlP1nDmsPzSjTLmApsqIqCoVE-gWsTBFXBlaqxQ17GJRzPJChmw4aDro6ZAKrnRRtPEhtai2S0yui79bTVhNDMYoij7wFbtCFMyZc8zfLNxNBO5cvmzgvmx_k4Sx',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCOI6QXVT25m9RdIhhFXW1uKyCCXIIMGg3I5RBTSfVGNHd4ACLjQmZDjXWUjThDdoj5uA1GpP132c_YmxEib7yY57YDk3-5s6fjyhtlZJxBmHoLOlP1nDmsPzSjTLmApsqIqCoVE-gWsTBFXBlaqxQ17GJRzPJChmw4aDro6ZAKrnRRtPEhtai2S0yui79bTVhNDMYoij7wFbtCFMyZc8zfLNxNBO5cvmzgvmx_k4Sx',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA9h9rSRHkfmz3J4Ruqgzz1FsKQpt2oytti4wDCnRK0_CgbeBOfZconkXQBNq1pZFK89ufYSQwPXmFTGgdDCNgA20d_PwykSiPOQgizt54Ibffor7rJbwQcd1-laajNGIgkj7suNow06fBCgotWDVDetEi2KN-OS5SDQEaXy3ND097Xf_jcmxFRYYcKwUlEXw_-3pM-FBCR5R_rWGIyoudZcT1urM7-s85h46wlk6fN',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4mNtVarKXMaRoNVbpId1-i9Qn1Y33iTQ9MzTWCyeDwLchkTsBGqZK3bRNw8sVlOCG6Y8VqVm8tkGffhg4z0v9g6WCDfLuP_4GepOaJKXBfErysARI35Ntx0Ih_Vtx2x8b1bGx_-Co0lBRXz906BBkheLZ_A7Wn5uZBs2zDyHaNmDUEDcKX1r0gclZ93Z3ff75f1TWrbsrKGDjnyTcVEc4yj6YpOyGee-AlApnToW5',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBOogv_1zwwxhUVLTfNjLBKAnKXOv_8v6aAVFtwaMm6V8NJqdRnC6xAOhI5PvAHJcbOV32gVmyp1PpK8FqW4lY-qpNkrDeWviD1SsL2GQNT7orwy1KbCRpMz5ss9coPFEE-iYQvrjkd4Lc2bfL98gG0Fhp6OX8MnHlYSvc8UMeaZ-ZG6Y7x03ltW-x33zQxSUKoVmi7vV_YKOKbxzzvLHEoIRA55OhqJgWWCLzdp0cv',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBry5Y9zOU7nWfGdaNIAAZZU-sWVn2VpqRPgiY89EHr7KlX5sYPKXIAVtx_oQZTbCCqrIsgmsD6pNItadd2W-HKL9wiUqBujw404EF7uOdLi6anyH0F-nF6dcGIC3XCh9uAnzOEtx1O439E9WVEQryWXIlTIEmaDaxVZsSkq6VjAgeCPdZ02Pf094n6abSKYrWK5LGt7Qz-cKFEnJTpAOXdlCL9W-OR4gop9xx543ly',
    ],
    availableMetals: ['18K Gold', '18K White Gold'],
    availableLengths: ['16"', '17"', '18"'],
    lengthLabel: 'Length',
  },
  {
    id: 'zoya-solitaire-pendant',
    sku: 'BZR-NCK-014',
    name: 'Zoya Solitaire Pendant',
    collection: 'Royal Heritage',
    category: 'Necklaces',
    metal: '22K Gold',
    gemstone: 'Emerald',
    shortSpec: '18k Gold · Diamond',
    price: 245000,
    stock: 12,
    maxStock: 15,
    badge: 'Certified',
    featured: true,
    bestSeller: false,
    rating: 5,
    reviewsCount: 24,
    description:
      'A minimalist emerald-cut solitaire suspended from a delicate hand-drawn chain. Designed for quiet everyday luminosity and timeless layering.',
    craftsmanship:
      'Hand-finished in 22K brushed gold with a precision four-prong basket that invites maximum light through the emerald-cut pavilion.',
    certification:
      'Hallmarked 22K purity seal with individual laser-inscribed diamond certificate.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAf2Tl8hze7Gt1T1LzjFiLDoiJN-nx3eUXbemWn0zC7LldeqvDjkU3M4YCYUF2fqy9kv6M5JQJ1cT_0BUIlxzDpT-KVqivEJgELTA9jviH3nFYBf5lxFlPjfKr5ABhsaFtTqPuwWHztKi35aVAguqn0L53Jl2QHcZT2WDRaHDWYfC1KpZkqQMqEcxkhzFmb165FFfz9PJshfdK6HcSSPYSWSCrkx8TsPliIJWrp0luD',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAf2Tl8hze7Gt1T1LzjFiLDoiJN-nx3eUXbemWn0zC7LldeqvDjkU3M4YCYUF2fqy9kv6M5JQJ1cT_0BUIlxzDpT-KVqivEJgELTA9jviH3nFYBf5lxFlPjfKr5ABhsaFtTqPuwWHztKi35aVAguqn0L53Jl2QHcZT2WDRaHDWYfC1KpZkqQMqEcxkhzFmb165FFfz9PJshfdK6HcSSPYSWSCrkx8TsPliIJWrp0luD',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC3FrzhfS5iAwfCrZkWi76A7g26JXEJYKtnh4q49UIpPtD2QhRm20O4wPtKJASsPN7AaX_WRVtswjPXavFC79tkdhn4ocGBN8xt-gtvGVn6FSt8_xHwk4ohLRaK2VQmZp4jJzjz7f6ecQtePew68BRhZuOImnXKz6ENTtt-vV5bWeL-eIAcgOxMp1g4JJIMraVwnX2S8eppywK3-A8TOSOUhqpibvDt2WXWxDf613OY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAK3xIBkZWKlUXyTIq4eBpD-C36wsRFu7pu-Z6O_LOdBw9nbAL9ktbK6RqPt9Ue9e9rRw2uN-IfJtTvSzXkhULs7ilXEKg1NKOAOyrnHCtTbdALHXJQKF-6-YqIlken4rHeLxxslV5woR2UgvKPOVrlqIsRQ69M_Fk0dtRTWnheVFIK0-fJSjPmadHZDd4SNCl5pjZqjJrpUusR_uM_gtbBWiD7bUeEcaKIPMe70FxL',
    ],
    availableMetals: ['22K Gold', '18K White Gold'],
    availableLengths: ['16"', '18"', '20"'],
    lengthLabel: 'Chain Length',
  },
  {
    id: 'noor-emerald-ring',
    sku: 'BZR-RNG-089',
    name: 'Noor Emerald Ring',
    collection: 'Bridal Atelier',
    category: 'Rings',
    metal: '22K Gold',
    gemstone: 'Emerald',
    shortSpec: '22k Gold · Emerald',
    price: 380000,
    stock: 3,
    maxStock: 10,
    badge: 'In Stock',
    featured: true,
    bestSeller: false,
    rating: 5,
    reviewsCount: 15,
    description:
      'A rich Colombian emerald crowned by a delicate pavé diamond halo, set in warm satin-polished 22K gold crafted for heirloom permanence.',
    craftsmanship:
      'Set by master stone-setters using micro-prong pavé framing to accentuate the vibrant saturation of the center emerald.',
    certification: 'Accompanied by natural emerald origin certificate and BAZAAR hallmark.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAH6_ttvRNBvtnJlSVPAzeu8MIUJILho7vDD2VnArfTOB5S6RMz3QuUfWzraz4Uo0YV2SNaJMSf5yxzjP5Sz9jjixzVLWY2E8uRathgpwJe_5IgUxcRpwQF9qKqaWZ9HkYsx9tbo1BCcYFye4hl3P1bGZGxcpBLeZUhFd179P5dKA1b_mFn5CrFUXeaKWhHbicOVAIS7Ef-T7sC0s4WQrttAN4VQVgla2KziwTFGwqw',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAH6_ttvRNBvtnJlSVPAzeu8MIUJILho7vDD2VnArfTOB5S6RMz3QuUfWzraz4Uo0YV2SNaJMSf5yxzjP5Sz9jjixzVLWY2E8uRathgpwJe_5IgUxcRpwQF9qKqaWZ9HkYsx9tbo1BCcYFye4hl3P1bGZGxcpBLeZUhFd179P5dKA1b_mFn5CrFUXeaKWhHbicOVAIS7Ef-T7sC0s4WQrttAN4VQVgla2KziwTFGwqw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsqxZlmKH4RmNfYqIuliTpIFSZmpU6P6jTpr2GIyGp3Uh_ag1BoflGV8okgkr6-vNzy_ZzVEaSES-i2R5EO00d5UArDjBZJ4De_i1qPdebWTbD5uSTxNzmvgr9sXQ7VoF2knyLxM7IUu4jS0KRY_xdVGWnA38bA6fZe7F5oFUyQbuVOrQ2BYovpTBV80JNHE3LxiFNyCesJzANG7CAuTi4axFrQTLUt2T7VeH7CHMD',
    ],
    availableMetals: ['22K Gold', 'Platinum'],
    availableLengths: ['US 5', 'US 6', 'US 7'],
    lengthLabel: 'Ring Size',
  },
  {
    id: 'aurelia-diamond-hoops',
    sku: 'BZR-EAR-203',
    name: 'Aurelia Diamond Hoops',
    collection: 'Lumière',
    category: 'Earrings',
    metal: '22K Gold',
    gemstone: 'Diamond',
    shortSpec: '18k Gold · Baguette',
    price: 195000,
    stock: 9,
    maxStock: 14,
    featured: true,
    bestSeller: false,
    rating: 4.9,
    reviewsCount: 31,
    description:
      'Architectural champagne gold hoops lined with channel-set baguette diamonds that catch directional light with subtle precision.',
    craftsmanship:
      'Balanced weight distribution and seamless hinged clasp engineered for all-day comfort and effortless wear.',
    certification: 'GIA-verified diamond melee and hallmarked gold assay guarantee.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDPhmjmT2PbaQDqMAGr7kg7_xrTUrXzmSQk32nz-m4q9S3Kj501bhBy7OKt0AJC6qINq7vgSCV_uv1uotH-BLiLVTSvJx1rgi6gwaX6nqef0T8WSRAqWttU3-9cIR68xR0DZktNlB-LWm2T1BDwxXpQVfAifUrLqIVqJIvOaK2WXCk2abRw2FSyz4b5x04byXPiTpZ3i3nuc9qM8QJAGu4acAnAFBMGkK9_6-zlOMVw',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDPhmjmT2PbaQDqMAGr7kg7_xrTUrXzmSQk32nz-m4q9S3Kj501bhBy7OKt0AJC6qINq7vgSCV_uv1uotH-BLiLVTSvJx1rgi6gwaX6nqef0T8WSRAqWttU3-9cIR68xR0DZktNlB-LWm2T1BDwxXpQVfAifUrLqIVqJIvOaK2WXCk2abRw2FSyz4b5x04byXPiTpZ3i3nuc9qM8QJAGu4acAnAFBMGkK9_6-zlOMVw',
    ],
    availableMetals: ['22K Gold', '18K White Gold'],
    availableLengths: ['14mm', '18mm', '22mm'],
    lengthLabel: 'Diameter',
  },
  {
    id: 'meher-filigree-cuff',
    sku: 'BZR-BRC-041',
    name: 'Meher Filigree Cuff',
    collection: 'Mughal Revival',
    category: 'Bracelets',
    metal: '22K Gold',
    gemstone: 'Diamond',
    shortSpec: '22k Gold · Heritage',
    price: 310000,
    stock: 0,
    maxStock: 8,
    featured: true,
    bestSeller: false,
    rating: 4.8,
    reviewsCount: 11,
    description:
      'A delicate hand-engraved 22K gold cuff featuring subtle jaali filigree motifs inspired by classical Lahore courtyard architecture.',
    craftsmanship:
      'Formed and hand-pierced by third-generation goldsmiths, finished with soft brushed bevels to catch warm ambient light.',
    certification: 'Individually numbered atelier piece with gold purity dossier.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbI-3OhQ1IFsuHvUf7_qRN_XfzqkmkPj5OedLcvGvkzYyH6f-j1eBeCx8NgDHQIYfgK7ZiY-dh2Pb9rvfwHwG_Fx7zDYnH2iD_7NVGEZXkWbB0bHEoVDCfHYM8UYH3TupH_Cq8_zdmb4wOSfFuVlTVXS675STQ82tebAgjD_sPPUtO9T_Cu5Ca1XmnKLdO554Ujw2e8yltZfmsOBtmX82Ohzw4PFWEOd3guSbd6z4g',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbI-3OhQ1IFsuHvUf7_qRN_XfzqkmkPj5OedLcvGvkzYyH6f-j1eBeCx8NgDHQIYfgK7ZiY-dh2Pb9rvfwHwG_Fx7zDYnH2iD_7NVGEZXkWbB0bHEoVDCfHYM8UYH3TupH_Cq8_zdmb4wOSfFuVlTVXS675STQ82tebAgjD_sPPUtO9T_Cu5Ca1XmnKLdO554Ujw2e8yltZfmsOBtmX82Ohzw4PFWEOd3guSbd6z4g',
    ],
    availableMetals: ['22K Gold', 'Rose Gold'],
    availableLengths: ['Small', 'Medium', 'Large'],
    lengthLabel: 'Wrist Size',
  },
  {
    id: 'celeste-tennis-bracelet',
    sku: 'BZR-BRC-058',
    name: 'Celeste Tennis Bracelet',
    collection: 'Celestial',
    category: 'Bracelets',
    metal: '18K White Gold',
    gemstone: 'Diamond',
    shortSpec: '18k Gold · 3.5ct',
    price: 520000,
    stock: 3,
    maxStock: 9,
    badge: 'Best Seller',
    featured: false,
    bestSeller: true,
    rating: 5,
    reviewsCount: 42,
    description:
      'A fluid ribbon of 3.50 carats of matched round brilliant diamonds housed in low-profile gallery links with a concealed double-safety clasp.',
    craftsmanship:
      'Each diamond is calibrated within 0.05mm tolerance for uniform scintillation across the full circumference of the wrist.',
    certification: 'Full diamond grading report specifying F-G color and VS1-VS2 clarity.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB_qCCRWHyZIQa0lCRzx9KIgd5f7kwZRpS_jDymVYdPtxUcK3uC4vbDmqVvq6aqeOHe2Eprcsl6rXxMc-l6iQgtKtRBGocbynVJ-BsmxfDV2QQ2kXRSGu8v24yfn326YeYDXrn0SxA9jDwigBz7KnYqYbzJjs-LtAoh4CWwWp59TQ5Z3kCg7-3xXBji-9B-M2hGiDB6klRM7dj31kiSot8D0TEaf0IoGbD3wU2AItg6',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB_qCCRWHyZIQa0lCRzx9KIgd5f7kwZRpS_jDymVYdPtxUcK3uC4vbDmqVvq6aqeOHe2Eprcsl6rXxMc-l6iQgtKtRBGocbynVJ-BsmxfDV2QQ2kXRSGu8v24yfn326YeYDXrn0SxA9jDwigBz7KnYqYbzJjs-LtAoh4CWwWp59TQ5Z3kCg7-3xXBji-9B-M2hGiDB6klRM7dj31kiSot8D0TEaf0IoGbD3wU2AItg6',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCTelqaz_OE4rZA7-A-CljBeCWpnfMZsGr0bfb9w8LSeqgovqeybUM0fsrU0TAkbo9LQcX6s8M_we-GEPI35tAt5ku8pIiSH3eHDZal6SE4dfKQ9ES6XytRkXXBxqIXumSNwkYCyFA71lLCiachHB4Sv1aHGCsoo5aTAQhZjECbiVH2fN6fh0m9JR4Hkq7vc2nUrb17xTDxdEyl7PWKvk5965_j3bsdBxmCz9abdBQr',
    ],
    availableMetals: ['18K White Gold', '22K Gold'],
    availableLengths: ['6.5"', '7.0"', '7.5"'],
    lengthLabel: 'Length',
  },
  {
    id: 'lumi-pearl-studs',
    sku: 'BZR-EAR-178',
    name: 'Lumi Pearl Studs',
    collection: 'Lumière',
    category: 'Earrings',
    metal: '22K Gold',
    gemstone: 'Pearl',
    shortSpec: '18k Gold · Pearl',
    price: 145000,
    stock: 2,
    maxStock: 12,
    featured: false,
    bestSeller: true,
    rating: 4.9,
    reviewsCount: 27,
    description:
      'Lustrous South Sea pearls paired with understated marquise diamond accents in warm champagne gold settings.',
    craftsmanship:
      'Hand-matched for orient, surface smoothness, and creamy ivory overtone.',
    certification: 'Authentic South Sea cultured pearl certificate included.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwbUbZ0PWoizoT3lW1AyNBN--4YzhaYQ5Witqr-o1JBqyUMdPhFKIfeVretcfDYpJlCh78mWpVkMce6W8sl-spff-6YNOTX8HCUb8uUl_5Ovy1pjS4GIUTkFW72YM7oanqkuBguMQAKnQOr4O3mxYW1bgyRUeULo9AKdFAYiOr_efteba4Iql6PSmzcXzQU5aEkcv5s13CDK1R6XbVYJ7ZJnaqv5VhrbTxNwM2GOJ7',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwbUbZ0PWoizoT3lW1AyNBN--4YzhaYQ5Witqr-o1JBqyUMdPhFKIfeVretcfDYpJlCh78mWpVkMce6W8sl-spff-6YNOTX8HCUb8uUl_5Ovy1pjS4GIUTkFW72YM7oanqkuBguMQAKnQOr4O3mxYW1bgyRUeULo9AKdFAYiOr_efteba4Iql6PSmzcXzQU5aEkcv5s13CDK1R6XbVYJ7ZJnaqv5VhrbTxNwM2GOJ7',
    ],
    availableMetals: ['22K Gold', '18K White Gold'],
    availableLengths: ['9mm', '11mm'],
    lengthLabel: 'Pearl Size',
  },
  {
    id: 'sovereign-signet-ring',
    sku: 'BZR-RNG-104',
    name: 'Sovereign Signet Ring',
    collection: 'Modernist',
    category: 'Rings',
    metal: '22K Gold',
    gemstone: 'Diamond',
    shortSpec: '22k Gold · Marquise',
    price: 215000,
    stock: 7,
    maxStock: 10,
    featured: false,
    bestSeller: true,
    rating: 4.9,
    reviewsCount: 19,
    description:
      'An architectural signet sculpted in solid 22K gold with a flush-set marquise diamond resting cleanly along its satin plateau.',
    craftsmanship:
      'Substantial inner-comfort court band hand-burnished for tactile permanence.',
    certification: 'Hallmarked 22K assay seal with diamond origin documentation.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDB-jfQDufrN08XuUl030-9hGbPgV5ziSMYI21FjknS2qdE5GZ08Drsl7RMAkaeFFEtP5-GmKq1UBWnGLq-n8rMbh_3a1BFNkz9bYBE2Ac4WZjXsgj2tYCMH7810DewM-cQ7S-kKSXLD0jcRxeLkW2TGh0Z53fCc6mfHXH8TcNswnu37o0-oG4BOhaiYMK6w8JYb2IFHaoV8pmlYKeJh0hCekHgzraqyzwsLGb1MAil',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDB-jfQDufrN08XuUl030-9hGbPgV5ziSMYI21FjknS2qdE5GZ08Drsl7RMAkaeFFEtP5-GmKq1UBWnGLq-n8rMbh_3a1BFNkz9bYBE2Ac4WZjXsgj2tYCMH7810DewM-cQ7S-kKSXLD0jcRxeLkW2TGh0Z53fCc6mfHXH8TcNswnu37o0-oG4BOhaiYMK6w8JYb2IFHaoV8pmlYKeJh0hCekHgzraqyzwsLGb1MAil',
    ],
    availableMetals: ['22K Gold', 'Rose Gold'],
    availableLengths: ['US 6', 'US 7', 'US 8'],
    lengthLabel: 'Ring Size',
  },
  {
    id: 'aria-bezel-chain',
    sku: 'BZR-NCK-112',
    name: 'Aria Bezel Chain',
    collection: 'Celestial',
    category: 'Necklaces',
    metal: '22K Gold',
    gemstone: 'Diamond',
    shortSpec: '18k Gold · Layered',
    price: 275000,
    stock: 7,
    maxStock: 12,
    featured: false,
    bestSeller: true,
    rating: 4.9,
    reviewsCount: 22,
    description:
      'A double-layered champagne gold chain dotted with bezel-set round diamonds that move fluidly with every turn.',
    craftsmanship:
      'Low-profile hand-rubbed bezels keep each stone secure and luminous from front and reverse.',
    certification: 'BAZAAR hallmark and conflict-free diamond guarantee.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBTAsLwfiiY2XbydnJOZHk0ojHBnbBhJusgOECcAQJ1Gw9QaDVwBDONgXNq2zodUO95_uNXJGpC_BK7Q-kjeFx-XnSTZCa3QW9GsWHUO2qFsjhBFqGqIGdcsDeLiOukTUJ2McSiV_-YQlHJakAL4eltt_sjOGuJ7pZZe-j4EL8EOAtUEKZNG6jX7Dz6UlPHBIcvjIyxF_9NBMgTyhRwCWzAmIOt2bXSdoAk2Ogvc89E',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBTAsLwfiiY2XbydnJOZHk0ojHBnbBhJusgOECcAQJ1Gw9QaDVwBDONgXNq2zodUO95_uNXJGpC_BK7Q-kjeFx-XnSTZCa3QW9GsWHUO2qFsjhBFqGqIGdcsDeLiOukTUJ2McSiV_-YQlHJakAL4eltt_sjOGuJ7pZZe-j4EL8EOAtUEKZNG6jX7Dz6UlPHBIcvjIyxF_9NBMgTyhRwCWzAmIOt2bXSdoAk2Ogvc89E',
    ],
    availableMetals: ['22K Gold', '18K White Gold'],
    availableLengths: ['16"', '18"', '20"'],
    lengthLabel: 'Length',
  },
  {
    id: 'aurelia-pave-eternity-band',
    sku: 'BZR-RNG-122',
    name: 'Aurelia Pavé Eternity Band',
    collection: 'Bridal Atelier',
    category: 'Rings',
    metal: '18K White Gold',
    gemstone: 'Diamond',
    shortSpec: '18K White Gold · Diamond',
    price: 320000,
    stock: 6,
    maxStock: 10,
    featured: false,
    bestSeller: false,
    rating: 5,
    reviewsCount: 16,
    description:
      'A continuous circle of brilliant-cut pavé diamonds set in cool rhodium-finished 18K white gold, designed to stack effortlessly beside any solitaire.',
    craftsmanship:
      'Micro-setting under 40x magnification keeps metal presence minimal and brilliance uninterrupted.',
    certification: 'GIA-certified melee diamond dossier and purity hallmark.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDz17VlS_V1hKI_Vc9niQXsdTRDkD3ChNr0v1ykF7iPtjUrpQD-3CKdMvZyNE0yuXu8hBVelWGaWTDGL1Kvy8Z0U0LDHq3QPTIhMnkNjC_0XWQAeuDgQeTw_vNlzbCYIY_s6znkhpjNU7AH2q6F9NESBFMzN7VMZPbKi_kJ-gVR02DiUVPmY7iGVXR3_qKzNDUoQ3gkRgu__hgsl9c2w--t50At34T79WYIsfL_YaxM',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDz17VlS_V1hKI_Vc9niQXsdTRDkD3ChNr0v1ykF7iPtjUrpQD-3CKdMvZyNE0yuXu8hBVelWGaWTDGL1Kvy8Z0U0LDHq3QPTIhMnkNjC_0XWQAeuDgQeTw_vNlzbCYIY_s6znkhpjNU7AH2q6F9NESBFMzN7VMZPbKi_kJ-gVR02DiUVPmY7iGVXR3_qKzNDUoQ3gkRgu__hgsl9c2w--t50At34T79WYIsfL_YaxM',
    ],
    availableMetals: ['18K White Gold', 'Platinum'],
    availableLengths: ['US 5', 'US 6', 'US 7'],
    lengthLabel: 'Ring Size',
  },
  {
    id: 'noor-south-sea-pearl-drops',
    sku: 'BZR-EAR-144',
    name: 'Noor South Sea Pearl Drops',
    collection: 'Lumière',
    category: 'Earrings',
    metal: '22K Gold',
    gemstone: 'Pearl',
    shortSpec: '22K Gold · Pearl',
    price: 145000,
    stock: 10,
    maxStock: 12,
    badge: 'In Stock',
    featured: false,
    bestSeller: false,
    rating: 4.8,
    reviewsCount: 14,
    description:
      'Architectural 22K gold drop silhouettes suspending lustrous South Sea pearls that sway subtly with natural movement.',
    craftsmanship:
      'Hand-forged gold bars paired with individually drilled natural pearls.',
    certification: 'Pearl provenance card and BAZAAR 22K hallmark.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeqOuYmO8QDwAcyLgFxGBZNyTSS3j80Rbwkx_b01y_t7r7qQgvKdU3Tgh8XqURTy2jRZdI1-YhLrJ0zKXDyf78RNHl88_l3bBhlL4xhoOttL_0ReQe0HdvcyCXI-gdpc-ob2Hs8zJPz0BA8MfhbnkKT9so9bA4xgY-2eKPX60SmEBAYFNZ2YXPoPlYYVNuah2e8BkHSZFRa4FsDH8r56rhAn_X6MrKzuob5oT4bt3x',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeqOuYmO8QDwAcyLgFxGBZNyTSS3j80Rbwkx_b01y_t7r7qQgvKdU3Tgh8XqURTy2jRZdI1-YhLrJ0zKXDyf78RNHl88_l3bBhlL4xhoOttL_0ReQe0HdvcyCXI-gdpc-ob2Hs8zJPz0BA8MfhbnkKT9so9bA4xgY-2eKPX60SmEBAYFNZ2YXPoPlYYVNuah2e8BkHSZFRa4FsDH8r56rhAn_X6MrKzuob5oT4bt3x',
    ],
    availableMetals: ['22K Gold', 'Rose Gold'],
    availableLengths: ['Standard Drop'],
    lengthLabel: 'Style',
  },
  {
    id: 'meher-sculpted-ruby-cuff',
    sku: 'BZR-BRC-077',
    name: 'Meher Sculpted Ruby Cuff',
    collection: 'Royal Heritage',
    category: 'Bracelets',
    metal: 'Rose Gold',
    gemstone: 'Ruby',
    shortSpec: 'Rose Gold · Ruby',
    price: 275000,
    stock: 5,
    maxStock: 8,
    featured: false,
    bestSeller: false,
    rating: 4.9,
    reviewsCount: 9,
    description:
      'A satin-brushed rose gold open cuff anchored by a vivid crimson Burmese ruby in a clean bezel setting.',
    craftsmanship:
      'Hand-forged solid gold band with softly tapered inner profile for ergonomic fit.',
    certification: 'Natural ruby origin report and hallmarked stamp.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFVp6hSGmD0sq6oL0qfSDi9sQGnufK35dKOgdG9ivqXEF6hFzFzQf3O3ZC4ojRDW1QEVWUS6QMxjiPAnsoKrg8qRaaHRLw8AsIwyylUHVw9LtbcZEZPfPFyrn4RKtoWG9Ju4xUNjn0OXHiX1Z3mqDH-dnCK5yKzGOJbFnYrfd5SxRRmMZJu2w_0HfN9QJTnjTBbi41z47MtQbqOd0dnaYYP2y4ITWhDTnsqDRxFDuf',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDFVp6hSGmD0sq6oL0qfSDi9sQGnufK35dKOgdG9ivqXEF6hFzFzQf3O3ZC4ojRDW1QEVWUS6QMxjiPAnsoKrg8qRaaHRLw8AsIwyylUHVw9LtbcZEZPfPFyrn4RKtoWG9Ju4xUNjn0OXHiX1Z3mqDH-dnCK5yKzGOJbFnYrfd5SxRRmMZJu2w_0HfN9QJTnjTBbi41z47MtQbqOd0dnaYYP2y4ITWhDTnsqDRxFDuf',
    ],
    availableMetals: ['Rose Gold', '22K Gold'],
    availableLengths: ['Small', 'Medium'],
    lengthLabel: 'Wrist Size',
  },
  {
    id: 'safa-emerald-cut-bridal-ring',
    sku: 'BZR-RNG-130',
    name: 'Safa Emerald-Cut Bridal Ring',
    collection: 'Bridal Atelier',
    category: 'Bridal',
    metal: 'Platinum',
    gemstone: 'Diamond',
    shortSpec: 'Platinum · Diamond',
    price: 540000,
    stock: 2,
    maxStock: 6,
    badge: 'Certified',
    featured: false,
    bestSeller: false,
    rating: 5,
    reviewsCount: 13,
    description:
      'A crisp emerald-cut solitaire mounted in mirror-polished Platinum 950 with tapered architectural shoulders.',
    craftsmanship:
      'Hand-forged platinum claw prongs calibrated to protect sharp emerald-cut corners while preserving step-cut hall-of-mirrors clarity.',
    certification: 'GIA Diamond Dossier included with laser inscription.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAJ5uHvklo4Ek0FwB6pa_6Ygob3TLoyuo2qNQ9c8_wSUe_r2SNz2ukFQ9afNRsZ1O-k4oKxdc1A0Xs5_t7dc69nglGIzRRNhMCwIST4MfGbkQeNm-0x_PyzQBNOEIh-JlWpSJGBCaL7VJ9sUXNvH3_Ze1Gvp7qLrZgkIbj62rS0Hz3K-r3Q05UKrLL4f82U7zCp60dtF1z37_qWThE96UtdzdROp1IcvCF2BsiUdBGg',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAJ5uHvklo4Ek0FwB6pa_6Ygob3TLoyuo2qNQ9c8_wSUe_r2SNz2ukFQ9afNRsZ1O-k4oKxdc1A0Xs5_t7dc69nglGIzRRNhMCwIST4MfGbkQeNm-0x_PyzQBNOEIh-JlWpSJGBCaL7VJ9sUXNvH3_Ze1Gvp7qLrZgkIbj62rS0Hz3K-r3Q05UKrLL4f82U7zCp60dtF1z37_qWThE96UtdzdROp1IcvCF2BsiUdBGg',
    ],
    availableMetals: ['Platinum', '18K White Gold'],
    availableLengths: ['US 5', 'US 6', 'US 7'],
    lengthLabel: 'Ring Size',
  },
  {
    id: 'tara-heritage-emerald-collar',
    sku: 'BZR-NCK-195',
    name: 'Tara Heritage Emerald Collar',
    collection: 'Bridal Atelier',
    category: 'Bridal',
    metal: '22K Gold',
    gemstone: 'Emerald',
    shortSpec: '22K Gold · Emerald',
    price: 680000,
    stock: 1,
    maxStock: 4,
    badge: 'Certified',
    featured: false,
    bestSeller: false,
    rating: 5,
    reviewsCount: 8,
    description:
      'A regal bridal collar uniting hand-hammered 22K gold panels with cabochon Zambian emerald drops in quiet editorial majesty.',
    craftsmanship:
      'Over 120 artisan hours dedicated to articulating the layered collar and hand-setting each emerald drop.',
    certification: 'Full bridal suite certification and velvet heirloom trunk.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCobIdPz6uAGwH6qdDTTTY5eO9xDS-jo5Hjc4AC_ek9c9smiKQNPOAyEcoBxnHzoMvvUUmFEsm6jbZm-93MYIN7ckxOpSUoLcMBpHzDH0678UPwDtxvfvtxUausIRqopnrNVlP9IMgTGV3ZveTKKq_TJF7vv6Wh31CD0K6aUXoR4FFN5jeL-WZMHjR95c4SGiYKGNzEFTixkp4YE5ZK6EHWZRb5qaRhXlVl82HlhXFN',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCobIdPz6uAGwH6qdDTTTY5eO9xDS-jo5Hjc4AC_ek9c9smiKQNPOAyEcoBxnHzoMvvUUmFEsm6jbZm-93MYIN7ckxOpSUoLcMBpHzDH0678UPwDtxvfvtxUausIRqopnrNVlP9IMgTGV3ZveTKKq_TJF7vv6Wh31CD0K6aUXoR4FFN5jeL-WZMHjR95c4SGiYKGNzEFTixkp4YE5ZK6EHWZRb5qaRhXlVl82HlhXFN',
    ],
    availableMetals: ['22K Gold'],
    availableLengths: ['15"', '16"'],
    lengthLabel: 'Collar Fit',
  },
  {
    id: 'rhea-pave-ruby-huggies',
    sku: 'BZR-EAR-219',
    name: 'Rhea Pavé Ruby Huggies',
    collection: 'Celestial',
    category: 'Earrings',
    metal: 'Rose Gold',
    gemstone: 'Ruby',
    shortSpec: 'Rose Gold · Ruby',
    price: 125000,
    stock: 8,
    maxStock: 12,
    badge: 'In Stock',
    featured: false,
    bestSeller: false,
    rating: 4.8,
    reviewsCount: 15,
    description:
      'Petite rose gold huggie hoops illuminated with deeply saturated pavé-set rubies for subtle warmth day through evening.',
    craftsmanship:
      'Precision click-lock hinge ensures an uninterrupted circular contour on the lobe.',
    certification: 'Hallmarked 18K rose gold and natural ruby dossier.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0qzWIY3yT93V6xam-Sn1xObPeL9evJDSi8hBohW_YvrP9YtzorDDFwYi_FAIraKWLB3Fdoj2HFTpA0auCy0pfkUBULPz16y9Cju8o7TWeuAGXZ9LcSkVHwq1o6577Tl9EsY-gc6brjy0-fVGnzmL1zdqMohB0pYBNKsocduq7kREE5BO9vhi5-KghbdARoFE1LynieH0xHavmwhAKqP-lZ3X6U1BY3PkFlKgGJgCg',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0qzWIY3yT93V6xam-Sn1xObPeL9evJDSi8hBohW_YvrP9YtzorDDFwYi_FAIraKWLB3Fdoj2HFTpA0auCy0pfkUBULPz16y9Cju8o7TWeuAGXZ9LcSkVHwq1o6577Tl9EsY-gc6brjy0-fVGnzmL1zdqMohB0pYBNKsocduq7kREE5BO9vhi5-KghbdARoFE1LynieH0xHavmwhAKqP-lZ3X6U1BY3PkFlKgGJgCg',
    ],
    availableMetals: ['Rose Gold', '22K Gold'],
    availableLengths: ['10mm', '12mm'],
    lengthLabel: 'Diameter',
  },
  {
    id: 'alizeh-akoya-pearl-strand',
    sku: 'BZR-NCK-240',
    name: 'Alizeh Akoya Pearl Strand',
    collection: 'Lumière',
    category: 'Necklaces',
    metal: '22K Gold',
    gemstone: 'Pearl',
    shortSpec: '22K Gold · Pearl',
    price: 230000,
    stock: 4,
    maxStock: 8,
    featured: false,
    bestSeller: false,
    rating: 4.9,
    reviewsCount: 12,
    description:
      'An individually hand-knotted strand of luminous Akoya pearls anchored by an antique-inspired 22K gold box clasp.',
    craftsmanship:
      'Strung on double-twisted natural silk with safety knots between every pearl.',
    certification: 'Akoya pearl grade certification and gold assay mark.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDS98ea3U2l83pQ0_8R5uGHOaEe4FMDbAzOkmnJjArv0ArLtq6ruBhDr0qme_v8lDbSDBDuaCSbQ_cwDN0ELquy89FtIfq2mlI7yu5jCzbUHS0HJoNaIQYTZ7jAscaC_p0FF_trOE92cpAUZlVK4hFQCxZuO495UHsHQ9I0vcUZH8eE-TFYkgTOWxVSifhxpwf7YNAvVNhIa-J1j6FBIh-a0RpmSMO7ciNAuKXJk51q',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDS98ea3U2l83pQ0_8R5uGHOaEe4FMDbAzOkmnJjArv0ArLtq6ruBhDr0qme_v8lDbSDBDuaCSbQ_cwDN0ELquy89FtIfq2mlI7yu5jCzbUHS0HJoNaIQYTZ7jAscaC_p0FF_trOE92cpAUZlVK4hFQCxZuO495UHsHQ9I0vcUZH8eE-TFYkgTOWxVSifhxpwf7YNAvVNhIa-J1j6FBIh-a0RpmSMO7ciNAuKXJk51q',
    ],
    availableMetals: ['22K Gold', '18K White Gold'],
    availableLengths: ['16"', '18"'],
    lengthLabel: 'Length',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    productId: 'noor-e-jahan-necklace',
    quantity: 1,
    selectedMetal: '22K Gold',
    selectedLength: '18"',
  },
  {
    productId: 'aurelia-diamond-hoops',
    quantity: 1,
    selectedMetal: '18K White Gold',
    selectedLength: '18mm',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#BZ-2025-8492',
    customerName: 'Ayesha Khan',
    customerEmail: 'ayesha.khan@example.com',
    city: 'Lahore',
    items: [
      {
        productId: 'tara-heritage-emerald-collar',
        name: '22K Polki Emerald Choker',
        spec: '22K Gold · Zambian Emerald',
        price: 245000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuC13qHI1RfIrIF2CYKIaA6mjdsl_o5w8pHGXcdo0N3GZnG1rA-qDs5T-nAZxZ55stEJRBdGIclVy7AWgD62YuojIHF8wd3PwmEzEwtyPDPdUnmDLlPQoqTpZ2w_cGVymRYJFdvlNFTDIC_-bTu-8ow_GPWbICuD6cnrfNDo9gHKWh2ltU3nvoWAO85akEJNMPBiH6J_bpzIgcTrAVWc8XLwInjAG8s9YUw85cMh0W71',
      },
    ],
    itemCount: 3,
    subtotal: 485000,
    discount: 0,
    total: 485000,
    paymentMethod: 'card',
    paymentLabel: 'Visa Signature •••• 4821',
    paymentStatus: 'Paid',
    deliveryMethod: 'armored',
    fulfillmentStatus: 'Delivered',
    date: 'May 14, 2025',
    estimatedDelivery: 'May 18, 2025',
    shippingAddress: {
      fullName: 'Ayesha Khan',
      email: 'ayesha.khan@example.com',
      phone: '+92 300 5550192',
      streetAddress: 'House 14, Street 7, Gulberg III',
      city: 'Lahore',
      postalCode: '54660',
      country: 'Pakistan',
    },
    giftWrap: true,
  },
  {
    id: '#BZ-2025-8491',
    customerName: 'Zainab Malik',
    customerEmail: 'zainab.malik@example.com',
    city: 'Karachi',
    items: [
      {
        productId: 'aurelia-pave-eternity-band',
        name: '18K Solitaire Diamond Ring',
        spec: '18K White Gold · Diamond',
        price: 320000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCErodxaecAU1WmaCYz8xmK2H9Ms78snF6cfddWsxk2lEvCokWkXmyEc1KCdZ7pSO0Omx0Ko-iGMPWZfpiJAR71vlRoHFEN2gG8XPg6MgwaYnzJrpYax9XwLWLyPklJ-USRTxpTpT2ofrhcIscY84a14rCXuXCIWRP_g1uO19E50J90aXNooYR8CU76IqOjub1yDvQ6HY0CINMI9MPHho1ou1rxpnvDdB2j-PyGVWAX',
      },
    ],
    itemCount: 1,
    subtotal: 320000,
    discount: 0,
    total: 320000,
    paymentMethod: 'card',
    paymentLabel: 'Mastercard •••• 7712',
    paymentStatus: 'Paid',
    deliveryMethod: 'armored',
    fulfillmentStatus: 'Processing',
    date: 'May 14, 2025',
    estimatedDelivery: 'May 19, 2025',
    shippingAddress: {
      fullName: 'Zainab Malik',
      email: 'zainab.malik@example.com',
      phone: '+92 321 4450921',
      streetAddress: 'Flat 8B, Clifton Block 4',
      city: 'Karachi',
      postalCode: '75600',
      country: 'Pakistan',
    },
    giftWrap: true,
  },
  {
    id: '#BZ-2025-8490',
    customerName: 'Omar Farooq',
    customerEmail: 'omar.farooq@example.com',
    city: 'Islamabad',
    items: [
      {
        productId: 'noor-south-sea-pearl-drops',
        name: 'Champagne Pearl Drop Earrings',
        spec: '22K Gold · South Sea Pearl',
        price: 145000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCPJi9FFXgGfdtWKvUruRK2kCtU9BDnUyVkmFyRdldi7qpYTnIVZuCNL0vEsyZ8IoDILB51ruKgovrz4Sf0zOwrJ8wkNXV1ItFQCjH6IPi4WfkyBuf-HUIcwqk4cEitbSK3FeYvK8f1vp5npFaceFksT83BvBj-ZAlLLcItXDj0CbMFhBeavjGczEv-vrAK28kDeBXOGk5ZwlJayTJz21OfmLDBftwPmqNcze2j3FRu',
      },
      {
        productId: 'zoya-solitaire-pendant',
        name: 'Zoya Solitaire Pendant',
        spec: '22K Gold · Diamond',
        price: 167000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAf2Tl8hze7Gt1T1LzjFiLDoiJN-nx3eUXbemWn0zC7LldeqvDjkU3M4YCYUF2fqy9kv6M5JQJ1cT_0BUIlxzDpT-KVqivEJgELTA9jviH3nFYBf5lxFlPjfKr5ABhsaFtTqPuwWHztKi35aVAguqn0L53Jl2QHcZT2WDRaHDWYfC1KpZkqQMqEcxkhzFmb165FFfz9PJshfdK6HcSSPYSWSCrkx8TsPliIJWrp0luD',
      },
    ],
    itemCount: 2,
    subtotal: 312000,
    discount: 0,
    total: 312000,
    paymentMethod: 'bank',
    paymentLabel: 'Bank Transfer (IBFT)',
    paymentStatus: 'Paid',
    deliveryMethod: 'armored',
    fulfillmentStatus: 'Shipped',
    date: 'May 13, 2025',
    estimatedDelivery: 'May 17, 2025',
    shippingAddress: {
      fullName: 'Omar Farooq',
      email: 'omar.farooq@example.com',
      phone: '+92 333 9120445',
      streetAddress: 'House 22, Street 18, Sector F-7/2',
      city: 'Islamabad',
      postalCode: '44000',
      country: 'Pakistan',
    },
    giftWrap: false,
  },
  {
    id: '#BZ-2025-8489',
    customerName: 'Sara Ahmed',
    customerEmail: 'sara.ahmed@example.com',
    city: 'Rawalpindi',
    items: [
      {
        productId: 'meher-filigree-cuff',
        name: '22K Heritage Kada Bracelet',
        spec: '22K Gold · Heritage',
        price: 245000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAbI-3OhQ1IFsuHvUf7_qRN_XfzqkmkPj5OedLcvGvkzYyH6f-j1eBeCx8NgDHQIYfgK7ZiY-dh2Pb9rvfwHwG_Fx7zDYnH2iD_7NVGEZXkWbB0bHEoVDCfHYM8UYH3TupH_Cq8_zdmb4wOSfFuVlTVXS675STQ82tebAgjD_sPPUtO9T_Cu5Ca1XmnKLdO554Ujw2e8yltZfmsOBtmX82Ohzw4PFWEOd3guSbd6z4g',
      },
    ],
    itemCount: 1,
    subtotal: 245000,
    discount: 0,
    total: 245000,
    paymentMethod: 'cod',
    paymentLabel: 'Cash on Delivery',
    paymentStatus: 'COD',
    deliveryMethod: 'armored',
    fulfillmentStatus: 'Pending',
    date: 'May 13, 2025',
    estimatedDelivery: 'May 18, 2025',
    shippingAddress: {
      fullName: 'Sara Ahmed',
      email: 'sara.ahmed@example.com',
      phone: '+92 345 7781230',
      streetAddress: 'Bahria Town Phase 7, Villa 92',
      city: 'Rawalpindi',
      postalCode: '46220',
      country: 'Pakistan',
    },
    giftWrap: true,
  },
  {
    id: '#BZ-2025-8488',
    customerName: 'Bilal Qureshi',
    customerEmail: 'bilal.qureshi@example.com',
    city: 'Multan',
    items: [
      {
        productId: 'sovereign-signet-ring',
        name: '18K Emerald Signet Ring',
        spec: '22K Gold · Marquise',
        price: 215000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDB-jfQDufrN08XuUl030-9hGbPgV5ziSMYI21FjknS2qdE5GZ08Drsl7RMAkaeFFEtP5-GmKq1UBWnGLq-n8rMbh_3a1BFNkz9bYBE2Ac4WZjXsgj2tYCMH7810DewM-cQ7S-kKSXLD0jcRxeLkW2TGh0Z53fCc6mfHXH8TcNswnu37o0-oG4BOhaiYMK6w8JYb2IFHaoV8pmlYKeJh0hCekHgzraqyzwsLGb1MAil',
      },
      {
        productId: 'lumi-pearl-studs',
        name: 'Lumi Pearl Studs',
        spec: '22K Gold · Pearl',
        price: 145000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDwbUbZ0PWoizoT3lW1AyNBN--4YzhaYQ5Witqr-o1JBqyUMdPhFKIfeVretcfDYpJlCh78mWpVkMce6W8sl-spff-6YNOTX8HCUb8uUl_5Ovy1pjS4GIUTkFW72YM7oanqkuBguMQAKnQOr4O3mxYW1bgyRUeULo9AKdFAYiOr_efteba4Iql6PSmzcXzQU5aEkcv5s13CDK1R6XbVYJ7ZJnaqv5VhrbTxNwM2GOJ7',
      },
    ],
    itemCount: 4,
    subtotal: 475000,
    discount: 0,
    total: 475000,
    paymentMethod: 'card',
    paymentLabel: 'Visa Platinum •••• 3019',
    paymentStatus: 'Paid',
    deliveryMethod: 'armored',
    fulfillmentStatus: 'Delivered',
    date: 'May 12, 2025',
    estimatedDelivery: 'May 16, 2025',
    shippingAddress: {
      fullName: 'Bilal Qureshi',
      email: 'bilal.qureshi@example.com',
      phone: '+92 301 6654120',
      streetAddress: '45-C Model Town Boulevard',
      city: 'Multan',
      postalCode: '60000',
      country: 'Pakistan',
    },
    giftWrap: true,
  },
  {
    id: '#BZ-2025-8487',
    customerName: 'Hira Siddiqui',
    customerEmail: 'hira.siddiqui@example.com',
    city: 'Faisalabad',
    items: [
      {
        productId: 'rhea-pave-ruby-huggies',
        name: 'Rhea Pavé Ruby Huggies',
        spec: 'Rose Gold · Ruby',
        price: 125000,
        quantity: 1,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuB0qzWIY3yT93V6xam-Sn1xObPeL9evJDSi8hBohW_YvrP9YtzorDDFwYi_FAIraKWLB3Fdoj2HFTpA0auCy0pfkUBULPz16y9Cju8o7TWeuAGXZ9LcSkVHwq1o6577Tl9EsY-gc6brjy0-fVGnzmL1zdqMohB0pYBNKsocduq7kREE5BO9vhi5-KghbdARoFE1LynieH0xHavmwhAKqP-lZ3X6U1BY3PkFlKgGJgCg',
      },
    ],
    itemCount: 1,
    subtotal: 125000,
    discount: 0,
    total: 125000,
    paymentMethod: 'card',
    paymentLabel: 'Visa •••• 9904',
    paymentStatus: 'Refunded',
    deliveryMethod: 'armored',
    fulfillmentStatus: 'Cancelled',
    date: 'May 11, 2025',
    estimatedDelivery: 'Cancelled',
    shippingAddress: {
      fullName: 'Hira Siddiqui',
      email: 'hira.siddiqui@example.com',
      phone: '+92 312 8820190',
      streetAddress: '12 Peoples Colony No. 1',
      city: 'Faisalabad',
      postalCode: '38000',
      country: 'Pakistan',
    },
    giftWrap: false,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'The craftsmanship of my bridal emerald set was beyond anything I imagined. Every detail felt timeless and deeply personal.',
    author: 'Ayesha K., Lahore',
  },
  {
    quote:
      'BAZAAR’s private consultation made selecting our engagement ring effortless. The diamond certification and finish are impeccable.',
    author: 'Zainab & Omar, Karachi',
  },
  {
    quote:
      'I wear the Zoya Solitaire Pendant every single day. Quiet luxury at its finest—subtle, luminous, and unmistakably refined.',
    author: 'Sana M., Islamabad',
  },
];

export const REVENUE_CHART_DATA: Record<
  '30d' | '90d' | 'ytd',
  {
    labels: string[];
    revenuePath: string;
    areaPath: string;
    bespokePath: string;
    points: { x: number; y: number; value: string }[];
    revenueDisplay: string;
    revenueDelta: string;
    ordersCount: number;
    bespokeCount: number;
    aovDisplay: string;
  }
> = {
  '30d': {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Current'],
    areaPath:
      'M 60 180 C 120 165, 160 125, 220 132 C 280 138, 320 90, 380 82 C 440 74, 490 102, 550 68 C 610 34, 670 46, 730 28 L 730 230 L 60 230 Z',
    revenuePath:
      'M 60 180 C 120 165, 160 125, 220 132 C 280 138, 320 90, 380 82 C 440 74, 490 102, 550 68 C 610 34, 670 46, 730 28',
    bespokePath:
      'M 60 205 C 120 198, 160 182, 220 176 C 280 170, 320 154, 380 148 C 440 142, 490 156, 550 130 C 610 108, 670 116, 730 96',
    points: [
      { x: 60, y: 180, value: 'PKR 2.1M' },
      { x: 220, y: 132, value: 'PKR 2.8M' },
      { x: 380, y: 82, value: 'PKR 3.2M' },
      { x: 550, y: 68, value: 'PKR 3.1M' },
      { x: 730, y: 28, value: 'PKR 3.65M' },
    ],
    revenueDisplay: 'PKR 14,850,000',
    revenueDelta: '+18.4%',
    ordersCount: 142,
    bespokeCount: 18,
    aovDisplay: 'PKR 104,577',
  },
  '90d': {
    labels: ['March', 'April', 'Early May', 'Late May', 'Quarter'],
    areaPath:
      'M 60 168 C 120 152, 160 140, 220 118 C 280 96, 320 110, 380 92 C 440 72, 490 56, 550 60 C 610 64, 670 36, 730 22 L 730 230 L 60 230 Z',
    revenuePath:
      'M 60 168 C 120 152, 160 140, 220 118 C 280 96, 320 110, 380 92 C 440 72, 490 56, 550 60 C 610 64, 670 36, 730 22',
    bespokePath:
      'M 60 198 C 120 186, 160 174, 220 162 C 280 150, 320 144, 380 138 C 440 128, 490 120, 550 118 C 610 105, 670 96, 730 82',
    points: [
      { x: 60, y: 168, value: 'PKR 6.4M' },
      { x: 220, y: 118, value: 'PKR 8.2M' },
      { x: 380, y: 92, value: 'PKR 9.1M' },
      { x: 550, y: 60, value: 'PKR 10.4M' },
      { x: 730, y: 22, value: 'PKR 11.2M' },
    ],
    revenueDisplay: 'PKR 45,300,000',
    revenueDelta: '+24.1%',
    ordersCount: 398,
    bespokeCount: 54,
    aovDisplay: 'PKR 113,819',
  },
  ytd: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    areaPath:
      'M 60 190 C 120 170, 160 145, 220 140 C 280 135, 320 105, 380 78 C 440 60, 490 80, 550 52 C 610 38, 670 30, 730 18 L 730 230 L 60 230 Z',
    revenuePath:
      'M 60 190 C 120 170, 160 145, 220 140 C 280 135, 320 105, 380 78 C 440 60, 490 80, 550 52 C 610 38, 670 30, 730 18',
    bespokePath:
      'M 60 212 C 120 202, 160 192, 220 182 C 280 172, 320 156, 380 142 C 440 132, 490 124, 550 112 C 610 100, 670 92, 730 76',
    points: [
      { x: 60, y: 190, value: 'PKR 9.8M' },
      { x: 220, y: 140, value: 'PKR 12.1M' },
      { x: 380, y: 78, value: 'PKR 15.6M' },
      { x: 550, y: 52, value: 'PKR 16.9M' },
      { x: 730, y: 18, value: 'PKR 18.4M' },
    ],
    revenueDisplay: 'PKR 72,800,000',
    revenueDelta: '+31.6%',
    ordersCount: 642,
    bespokeCount: 89,
    aovDisplay: 'PKR 113,395',
  },
};
