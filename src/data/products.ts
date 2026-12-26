import type { Product } from "@/types/product";
import { asset } from "@/lib/asset";

const finishes = (sku: string, base: number): Product["variants"] => [
  {
    id: `${sku}-2-cilali`,
    label: "2 cm · Cilalı",
    sku: `${sku}-2C`,
    price: base,
    inventory: "in_stock",
    attributes: { kalinlik: "2 cm", yuzey: "Cilalı" },
  },
  {
    id: `${sku}-3-cilali`,
    label: "3 cm · Cilalı",
    sku: `${sku}-3C`,
    price: Math.round(base * 1.18),
    inventory: "in_stock",
    attributes: { kalinlik: "3 cm", yuzey: "Cilalı" },
  },
  {
    id: `${sku}-2-honlu`,
    label: "2 cm · Honlu",
    sku: `${sku}-2H`,
    price: Math.round(base * 0.96),
    inventory: "made_to_order",
    attributes: { kalinlik: "2 cm", yuzey: "Honlu" },
  },
];

export const CATEGORIES = [
  "Quartz",
  "Traverten",
  "Granit",
  "Oniks",
  "Mozaik",
] as const;

const demoProducts: Product[] = [
  {
    id: "p-nero",
    slug: "nero-obsidian",
    name: "Nero Obsidian",
    description:
      "Derin siyah zemin, ince gümüş damar. Tezgâh, duvar kaplama ve özel hacimler için.",
    category: "Quartz",
    images: ["/products/nero-obsidian.svg", "/products/noir-bookmatch.svg"],
    price: 4200,
    sku: "KL-M-001",
    variants: finishes("KL-M-001", 4200),
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "İç mekân", bakim: "Nötr temizleyici" },
    published: true,
    featured: true,
    isDemo: true,
    relatedIds: ["p-calacatta", "p-silver", "p-bookmatch"],
  },
  {
    id: "p-calacatta",
    slug: "calacatta-night",
    name: "Calacatta Night",
    description:
      "Koyu zemin üzerinde dramatik damar. Ada tezgâhı ve feature duvarlar için.",
    category: "Quartz",
    images: ["/products/calacatta-night.svg", "/products/ivory-line.svg"],
    price: 6800,
    sku: "KL-M-002",
    variants: finishes("KL-M-002", 6800),
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "İç mekân", bakim: "Kuvars bakımı" },
    published: true,
    featured: true,
    isDemo: true,
    relatedIds: ["p-nero", "p-ivory", "p-onyx"],
  },
  {
    id: "p-silver",
    slug: "silver-vein",
    name: "Silver Vein",
    description:
      "Grafit zemin, keskin gümüş hatlar. Çağdaş mimari yüzeyler için.",
    category: "Quartz",
    images: ["/products/silver-vein.svg", "/products/nero-obsidian.svg"],
    price: 5100,
    sku: "KL-M-003",
    variants: finishes("KL-M-003", 5100),
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "İç / yarı açık", bakim: "Nötr temizleyici" },
    published: true,
    featured: true,
    isDemo: true,
    relatedIds: ["p-nero", "p-granite", "p-honed"],
  },
  {
    id: "p-ivory",
    slug: "ivory-line",
    name: "Ivory Line",
    description:
      "Sakin damar, sıcak gri-fildişi geçiş. Geniş zemin ve duvar uygulamaları.",
    category: "Quartz",
    images: ["/products/ivory-line.svg", "/products/calacatta-night.svg"],
    price: 3900,
    sku: "KL-M-004",
    variants: finishes("KL-M-004", 3900),
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "İç mekân", bakim: "Kuvars bakımı" },
    published: true,
    isDemo: true,
    relatedIds: ["p-calacatta", "p-trav"],
  },
  {
    id: "p-bookmatch",
    slug: "noir-bookmatch",
    name: "Noir Bookmatch",
    description:
      "Ayna kesim levha çifti. Feature duvar ve özel hacimler için rezerve.",
    category: "Quartz",
    images: ["/products/noir-bookmatch.svg", "/products/nero-obsidian.svg"],
    price: 9200,
    sku: "KL-M-005",
    variants: [
      {
        id: "KL-M-005-pair",
        label: "Çift levha · Cilalı",
        sku: "KL-M-005-P",
        price: 9200,
        inventory: "made_to_order",
        attributes: { kalinlik: "2 cm", yuzey: "Cilalı" },
      },
      {
        id: "KL-M-005-pair-3",
        label: "Çift levha · 3 cm",
        sku: "KL-M-005-P3",
        price: 10800,
        inventory: "made_to_order",
        attributes: { kalinlik: "3 cm", yuzey: "Cilalı" },
      },
    ],
    inventory: "made_to_order",
    attributes: { koken: "Eşleştirilmiş levha", kullanim: "Feature duvar", bakim: "Nötr temizleyici" },
    published: true,
    featured: true,
    isDemo: true,
    relatedIds: ["p-nero", "p-onyx"],
  },
  {
    id: "p-trav",
    slug: "travertine-graphite",
    name: "Travertine Graphite",
    description:
      "Dolgu ve honlu seçenekleriyle grafit traverten. Zemin ve ıslak hacim.",
    category: "Traverten",
    images: ["/products/travertine-graphite.svg", "/products/honed-slate.svg"],
    price: 2800,
    sku: "KL-T-001",
    variants: finishes("KL-T-001", 2800),
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "Zemin / duvar", bakim: "Traverten bakımı" },
    published: true,
    featured: true,
    isDemo: true,
    relatedIds: ["p-honed", "p-ivory"],
  },
  {
    id: "p-honed",
    slug: "honed-slate-stone",
    name: "Honed Graphite",
    description:
      "Mat honlu yüzey, düşük yansıma. Geniş zemin plakaları.",
    category: "Traverten",
    images: ["/products/honed-slate.svg", "/products/travertine-graphite.svg"],
    price: 2450,
    sku: "KL-T-002",
    variants: finishes("KL-T-002", 2450),
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "Zemin", bakim: "Mat yüzey bakımı" },
    published: true,
    isDemo: true,
    relatedIds: ["p-trav", "p-granite"],
  },
  {
    id: "p-granite",
    slug: "granite-ash",
    name: "Granite Ash",
    description:
      "Yoğun dokulu kül grisi granit. Dış mekân ve yoğun kullanım yüzeyleri.",
    category: "Granit",
    images: ["/products/granite-ash.svg", "/products/silver-vein.svg"],
    price: 3100,
    sku: "KL-G-001",
    variants: finishes("KL-G-001", 3100),
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "İç / dış", bakim: "Granit bakımı" },
    published: true,
    featured: true,
    isDemo: true,
    relatedIds: ["p-verde", "p-silver"],
  },
  {
    id: "p-verde",
    slug: "verde-depth",
    name: "Verde Depth",
    description:
      "Koyu yeşil damarlı granit. Tezgâh ve özel kesim parçalar.",
    category: "Granit",
    images: ["/products/verde-depth.svg", "/products/granite-ash.svg"],
    price: 3600,
    sku: "KL-G-002",
    variants: [
      ...finishes("KL-G-002", 3600),
      {
        id: "KL-G-002-out",
        label: "2 cm · Alevli",
        sku: "KL-G-002-2A",
        price: 3750,
        inventory: "unavailable",
        attributes: { kalinlik: "2 cm", yuzey: "Alevli" },
      },
    ],
    inventory: "in_stock",
    attributes: { koken: "Seçilmiş levha", kullanim: "Tezgâh", bakim: "Granit bakımı" },
    published: true,
    isDemo: true,
    relatedIds: ["p-granite", "p-nero"],
  },
  {
    id: "p-onyx",
    slug: "onyx-ice",
    name: "Onyx Ice",
    description:
      "Yarı saydam oniks. Arkadan aydınlatmalı feature yüzeyler için.",
    category: "Oniks",
    images: ["/products/onyx-ice.svg", "/products/calacatta-night.svg"],
    price: 12400,
    sku: "KL-O-001",
    variants: [
      {
        id: "KL-O-001-20",
        label: "2 cm · Cilalı",
        sku: "KL-O-001-2C",
        price: 12400,
        inventory: "made_to_order",
        attributes: { kalinlik: "2 cm", yuzey: "Cilalı" },
      },
      {
        id: "KL-O-001-15",
        label: "1.5 cm · Backlit",
        sku: "KL-O-001-15B",
        price: 14800,
        inventory: "made_to_order",
        attributes: { kalinlik: "1.5 cm", yuzey: "Backlit" },
      },
    ],
    inventory: "made_to_order",
    attributes: { koken: "Seçilmiş levha", kullanim: "Aydınlatmalı duvar", bakim: "Hassas yüzey" },
    published: true,
    featured: true,
    isDemo: true,
    relatedIds: ["p-bookmatch", "p-calacatta"],
  },
  {
    id: "p-mosaic",
    slug: "obsidian-mosaic",
    name: "Obsidian Mosaic",
    description:
      "30×30 cm mozaik karo. Islak hacim ve detay yüzeyler.",
    category: "Mozaik",
    images: ["/products/mosaic-grid.svg", "/products/nero-obsidian.svg"],
    price: 890,
    sku: "KL-Z-001",
    variants: [
      {
        id: "KL-Z-001-30",
        label: "30×30 · Mat",
        sku: "KL-Z-001-30M",
        price: 890,
        inventory: "in_stock",
        attributes: { kalinlik: "1 cm", yuzey: "Mat" },
      },
      {
        id: "KL-Z-001-30p",
        label: "30×30 · Cilalı",
        sku: "KL-Z-001-30C",
        price: 960,
        inventory: "in_stock",
        attributes: { kalinlik: "1 cm", yuzey: "Cilalı" },
      },
    ],
    inventory: "in_stock",
    attributes: { koken: "Karo", kullanim: "Duvar / zemin detay", bakim: "Derz bakımı" },
    published: true,
    isDemo: true,
    relatedIds: ["p-nero", "p-honed"],
  },
  {
    id: "p-mosaic-ice",
    slug: "ice-mosaic",
    name: "Ice Mosaic",
    description:
      "Açık gümüş mozaik. Spa ve ıslak hacim detayları.",
    category: "Mozaik",
    images: ["/products/mosaic-grid.svg", "/products/onyx-ice.svg"],
    price: 940,
    sku: "KL-Z-002",
    variants: [
      {
        id: "KL-Z-002-30",
        label: "30×30 · Mat",
        sku: "KL-Z-002-30M",
        price: 940,
        inventory: "in_stock",
        attributes: { kalinlik: "1 cm", yuzey: "Mat" },
      },
    ],
    inventory: "in_stock",
    attributes: { koken: "Karo", kullanim: "Duvar", bakim: "Derz bakımı" },
    published: true,
    isDemo: true,
    relatedIds: ["p-mosaic", "p-onyx"],
  },
];

for (const product of demoProducts) {
  product.images = product.images.map(asset);
}

type ModelDefinition = { brand: string; model: string; code: string; slug: string; image: string; look: string };

const models: ModelDefinition[] = [
  { brand: "Belenco", model: "Boletus", code: "3333", slug: "belenco-3333-boletus", image: "belenco-3333-boletus.jpg", look: "sıcak bej zemin ve ince koyu dokular" },
  { brand: "Calisco", model: "Alaska", code: "4403", slug: "calisco-4403-alaska", image: "calisco-4403-alaska.jpg", look: "açık gri-beyaz zemin ve ince benekli doku" },
  { brand: "Calisco", model: "Cordelia", code: "2001", slug: "calisco-2001-cordelia", image: "calisco-2001-cordelia.jpg", look: "kırık beyaz zemin ve çok hafif gri damarlar" },
  { brand: "Çimstone", model: "Kaffa", code: "273", slug: "cimstone-273-kaffa", image: "cimstone-273-kaffa.jpg", look: "açık gri zemin ve sıcak kahverengi damarlar" },
  { brand: "Çimstone", model: "Iglo", code: "335", slug: "cimstone-335-iglo", image: "cimstone-335-iglo.jpg", look: "açık beyaz ve sakin, az desenli yüzey" },
  { brand: "Çimstone", model: "Tundra", code: "870", slug: "cimstone-870-tundra", image: "cimstone-870-tundra.jpg", look: "gri zemin ve açık tonlu düzensiz damarlar" },
  { brand: "Çimstone", model: "Terra", code: "890", slug: "cimstone-890-terra", image: "cimstone-890-terra.jpg", look: "sıcak krem-bej zemin ve yumuşak açık geçişler" },
  { brand: "Çimstone", model: "Thyra", code: "970", slug: "cimstone-970-thyra", image: "cimstone-970-thyra.jpg", look: "açık zemin ve ince koyu çizgiler" },
  { brand: "Çimstone", model: "Sineda", code: "990", slug: "cimstone-990-sineda", image: "cimstone-990-sineda.jpg", look: "beyaz zemin ve ince sıcak gri-bej damarlar" },
  { brand: "Coante", model: "Dreamy", code: "5501", slug: "coante-5501-dreamy", image: "coante-5501-dreamy.jpg", look: "açık zemin ve seyrek, ince çapraz gri damarlar" },
  { brand: "Coante (Krearte)", model: "Camelvia", code: "30101", slug: "coante-krearte-30101-camelvia", image: "coante-krearte-30101-camelvia.jpg", look: "açık krem zemin ve yatay katmanlı çizgiler" },
  { brand: "Coante (Krearte)", model: "Sabbialuna", code: "30102", slug: "coante-krearte-30102-sabbialuna", image: "coante-krearte-30102-sabbialuna.jpg", look: "bej-gri zemin ve yatay dokulu geçişler" },
];

export const products: Product[] = models.map((model, index) => {
  const name = `${model.brand} ${model.model}`;
  const newFirstImage = !["camelvia", "sabbialuna"].includes(model.model.toLowerCase());
  return {
    id: `p-${model.slug}`,
    slug: model.slug,
    name,
    description: `${name} (${model.code}) kuvars deseninde mutfak eviyesi veya banyo lavabosu. ${model.look} içeren kuvars yüzey seçeneği.`,
    category: "Kuvars eviye",
    images: [
      ...(newFirstImage ? [asset(`/products/${model.slug}-tezgah.png`)] : []),
      asset(`/products/${model.slug}-eviye.jpg`),
      asset(`/products/${model.image}`),
    ],
    imageAlt: `${name} ${model.code} kuvars eviye görseli`,
    price: 0,
    sku: model.code,
    variants: [
      { id: `${model.slug}-mutfak`, label: "Mutfak eviyesi", sku: model.code, price: 0, inventory: "inquiry_only", attributes: { "İç ölçüler": "48 × 40 cm", "Dış ölçüler": "51,5 × 43,5 cm", "İç derinlik": "16 cm", "Dış derinlik": "17 cm" } },
      { id: `${model.slug}-banyo`, label: "Banyo lavabosu", sku: model.code, price: 0, inventory: "inquiry_only", attributes: { "İç ölçüler": "55 × 36 cm", "Dış ölçüler": "59 × 40 cm", "İç derinlik": "10,5 cm", "Dış derinlik": "12 cm" } },
    ],
    inventory: "inquiry_only",
    attributes: { Marka: model.brand, Model: model.model, "Renk kodu": model.code },
    published: true,
    featured: index < 4,
    isDemo: false,
    seoReady: true,
    relatedIds: [1, 2, 3].map((offset) => `p-${models[(index + offset) % models.length].slug}`),
  };
});

export const publishedProducts = products.filter((p) => p.published);

export function getProductBySlug(slug: string) {
  return publishedProducts.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return publishedProducts.find((p) => p.id === id);
}

export const PRICE_BOUNDS = {
  min: Math.min(...publishedProducts.map((p) => p.price)),
  max: Math.max(...publishedProducts.map((p) => p.price)),
};
