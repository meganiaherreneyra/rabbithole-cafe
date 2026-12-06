import storefrontAsset from "@/assets/storefront.jpg.asset.json";
import logoAsset from "@/assets/rabbit-hole-logo.png.asset.json";
import storefrontSign from "@/assets/rabbit-hole-storefront-sign.jpg.asset.json";
import windowSeating from "@/assets/rabbit-hole-window-seating.jpg.asset.json";
import counterRoom from "@/assets/rabbit-hole-counter-room.jpg.asset.json";
import cafeSeating from "@/assets/rabbit-hole-cafe-seating.jpg.asset.json";
import litRabbitSign from "@/assets/rabbit-hole-lit-sign.jpg.asset.json";
import serviceCounter from "@/assets/rabbit-hole-service-counter.jpg.asset.json";
import seoulPhoto from "@/assets/seoul-einspanner-hq.jpg";
import limasawaPhoto from "@/assets/limasawa-hq.jpg";
import matchaOatPhoto from "@/assets/matcha-oat-latte-hq.jpg";
import acapulcoPhoto from "@/assets/acapulco-hot-hq.jpg";
import coldBrewPhoto from "@/assets/vanilla-oat-cold-brew-centered.jpg";
import laTrinidadPhoto from "@/assets/la-trinidad-hq.jpg";

export const LOGO_URL = logoAsset.url;
export const STOREFRONT_URL = storefrontAsset.url;
export const CAFE_PHOTOS = {
  storefrontSign: storefrontSign.url,
  windowSeating: windowSeating.url,
  counterRoom: counterRoom.url,
  cafeSeating: cafeSeating.url,
  litRabbitSign: litRabbitSign.url,
  serviceCounter: serviceCounter.url,
} as const;

export const CAFE = {
  name: "Coffee + Design Rabbit Hole",
  shortName: "Rabbit Hole",
  tagline: "Specialty coffee, tea, curiosities",
  rating: 4.6,
  address: "Lot 26 Block 47 Abel Nosce Street, BF Resort Dr, Village, Las Piñas, 1740 Metro Manila, Philippines",
  addressShort: "BF Resort Village, Las Piñas, Metro Manila",
  plusCode: "CXJV+JM Las Piñas, Metro Manila",
  hoursNote: "Opens 11:30 AM — see Google Maps for today's full schedule",
  mapsUrl: "https://maps.app.goo.gl/YQL6UKiAv83hDS9L6",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=14.431519%2C120.9942475",
  mapEmbedUrl: "https://www.google.com/maps?q=14.431519,120.9942475&z=17&output=embed",
  facebook: "https://www.facebook.com/Rabbitholecoffeeph/",
  instagram: "https://www.instagram.com/rabbitholecoffeeph/",
  messenger: "https://m.me/Rabbitholecoffeeph",
  igDirect: "https://ig.me/m/rabbitholecoffeeph",
  igHandle: "@rabbitholecoffeeph",
};

export type Drink = { name: string; blurb: string; price: number; photo: string; note?: string };

export const SIGNATURE_DRINKS: Drink[] = [
  {
    name: "Seoul Einspänner",
    blurb: "RH's day one icon. Korean cafe hit of Viennese origins: long black with thick, sweet Einspänner cream topped with Dalgona candy. Like drinking melted coffee ice cream.",
    price: 195,
    photo: seoulPhoto,
    note: "Hot / Iced",
  },
  {
    name: "Limasawa",
    blurb: "Our flagship. Spanish latte with a touch of history — Torrefacto-style dark roast with spices inspired by what the Spaniards gathered in the Magellan Expedition of 1519.",
    price: 185,
    photo: limasawaPhoto,
    note: "Hot / Iced",
  },
  {
    name: "Matcha Oat Latte",
    blurb: "What RH is known for: serious premium matcha. Our Uji ceremonial quality matcha blended with Oatside oat milk, and may be sweetened using kuromitsu.",
    price: 265,
    photo: matchaOatPhoto,
    note: "Hot / Iced · Dairy -40 · Standard -30 · Make it dirty +50",
  },
  {
    name: "Acapulco Hot",
    blurb: "Chocolate came to our shores via the Manila–Acapulco trade. This RH original spiced hot chocolate features a fusion of South American and Southeast Asian flavors.",
    price: 215,
    photo: acapulcoPhoto,
  },
  {
    name: "Vanilla Oat Cold Brew",
    blurb: "Our signature cold brew blended with creamy oat milk and a hint of natural vanilla for a smooth, mellow sweetness. Balanced, refreshing, and refined.",
    price: 195,
    photo: coldBrewPhoto,
  },
  {
    name: "La Trinidad",
    blurb: "A delightful beverage featuring home-made strawberry puree blended with dairy milk and topped with vanilla sweet cream.",
    price: 195,
    photo: laTrinidadPhoto,
    note: "Hot / Iced · Make it Ichigo Matcha: Ceremonial +70 / Standard +40",
  },
];

export type MenuItem = { name: string; desc?: string; price: number; variant?: string; variants?: { name: string; price: number }[]; prep?: string };
export type MenuGroup = { group: string; prep?: string; items: MenuItem[] };
export type MenuCategory = { id: string; label: string; note?: string; groups: MenuGroup[] };

export const MENU: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee Classics",
    note: "Extra espresso shot +40 · Oat milk upgrade +40",
    groups: [
      {
        group: "Premium Black Coffee",
        prep: "2 – 3 minutes",
        items: [
          { name: "Espresso Shot", desc: "Medium roasted Arabica beans with flavor notes of dark chocolate and caramel. Flavorful, concentrated, pure — just like how the Italians love their coffee.", price: 95 },
          { name: "Long Black", desc: "The 'Americano' down under. Water + espresso with thick golden crema on top.", price: 135 },
          { name: "Long Bronze", desc: "The modern Long Black. Espresso is aerated with ice to create a bronze-colored cascading beverage that is rich in texture and flavor notes.", price: 135 },
          { name: "Mazagran", desc: "A refreshing citrusy Algerian beverage. We use fruit-forward espresso for this caffeinated drink.", price: 195 },
          { name: "Manual-Brewed Barako", desc: "The most authentic Filipino coffee experience: medium-dark roasted Liberica (Barako) beans manual-brewed with brown sugar for a full-bodied cup with flavor notes of 'langka' (jack fruit).", price: 125 },
        ],
      },
      {
        group: "Coffee + Sweet + Milky",
        prep: "3 – 4 minutes",
        items: [
          { name: "Caffe Bombon", desc: "Our take on the 'Spanish Latte': dark roasted espresso beans pulled 'Café Cubano' style and infused with sweet milk.", price: 165 },
          { name: "Okinawa Soy Latte", desc: "Caffe soy latte sweetened using an Okinawa Kuromitsu-inspired black sugar syrup. A coffee version of the famous milk tea drink.", price: 165 },
          { name: "Vietnamese Cà phê sữa nóng / đá", desc: "Vietnam's traditional coffee, sweetened with condensed milk. Watch authentic dark roast Vietnamese coffee brew in front of you using the coffee Phin, a traditional Vietnamese filter.", price: 135, prep: "10 – 14 minutes" },
        ],
      },
      {
        group: "Coffee + Sweet + Creamy",
        prep: "4 – 5 minutes",
        items: [
          { name: "Limasawa", desc: "Spanish latte with a touch of history: Torrefacto-style dark roast espresso-based Spanish latte with spices inspired by those the Spaniards gathered during the Magellan Expedition of 1519.", price: 195 },
          { name: "Seoul-Style Einspänner 서울", desc: "A Korean cafe hit of Viennese origins: long black with thick, sweet Einspänner cream and topped with Dalgona candy. It's like drinking melted coffee ice cream.", price: 185 },
          { name: "Manila Einspänner บัวใจ", desc: "Einspänner taking on the flavors of our own turon with Chocnut.", price: 195 },
          { name: "Tokyo Einspänner 東京", desc: "A Sakura / cherry blossom infused Einspänner topped with a visually pleasing surprise.", price: 195 },
        ],
      },
      {
        group: "Coffee + Milk",
        prep: "2 – 3 minutes",
        items: [
          { name: "Dairy Caffe Latte", desc: "The classic caffe latte. Espresso + 100% full-cream dairy milk. Flat white / cappuccino available.", price: 185, variants: [{ name: "Hot Dairy Cortado (equal parts espresso and dairy milk)", price: 135 }] },
          { name: "Oat Caffe Latte", desc: "Our most premium caffe latte using barista grade Oatside® oat milk. Flat white / cappuccino available.", price: 235, variants: [{ name: "Hot Oat Cortado (equal parts espresso and oat milk)", price: 185 }] },
          { name: "Kori Kohi", desc: "A Japanese iced coffee preparation where coffee is brewed hot, then flash frozen into ice cubes, and served with milk.", price: 125 },
        ],
      },
      {
        group: "Coffee + Milk + Cacao / Matcha",
        prep: "4 – 5 minutes",
        items: [
          { name: "Davao Mocha Latte", desc: "Our premium Davao cocoa latte infused with our medium roast espresso.", price: 195 },
          { name: "Dirty Matcha Latte", desc: "Medium roast espresso added to the premium matcha latte.", price: 195, variants: [{ name: "Dirty Matcha Soy / Dairy Latte", price: 195 }, { name: "Dirty Matcha Oat Latte", price: 235 }] },
        ],
      },
    ],
  },
  {
    id: "non-coffee",
    label: "Matcha & Cacao",
    note: "Add espresso shot +40 · Oat milk upgrade +40",
    groups: [
      {
        group: "Ceremonial Grade Uji Matcha",
        prep: "4 – 5 minutes",
        items: [
          { name: "Matcha Latte", desc: "Whisked ceremonial grade Uji matcha poured on milk for a high-grade, healthful and creamy experience. Hot / iced, unsweetened.", price: 165 },
          { name: "Matcha Oat Latte", price: 205 },
          { name: "Kyoto Einspänner 京都市", desc: "Pure matcha topped with coconut-infused sweet cream. Hot / iced, lightly sweetened.", price: 215 },
          { name: "Matcha Sakura Latte", desc: "Premium matcha latte sweetened with sakura. Hot / iced, sweetened.", price: 185 },
          { name: "Ichigo Matcha Latte", desc: "A delightful blend of matcha latte and strawberry puree. Hot / iced, sweetened.", price: 185 },
          { name: "Sparkling Citrus Matcha", desc: "Iced citrus blended sparkling water topped with pure matcha for a very refreshing beverage. Iced, sweetened.", price: 215 },
        ],
      },
      {
        group: "Single-Origin Davao Cacao",
        prep: "4 – 5 minutes",
        items: [
          { name: "Davao Cocoa Latte", desc: "Premium single-origin cacao from Davao on top of full-cream milk. Hot / iced, unsweetened.", price: 165 },
        ],
      },
      {
        group: "Auro® Premium Davao Cacao + Milk",
        prep: "5 – 7 minutes",
        items: [
          { name: "Auro® Davao Cacao Oat Latte", desc: "Premium single origin Auro® cacao from Davao blended with Oatside® oat milk. Hot / iced, unsweetened.", price: 245, variants: [{ name: "Auro® Mocha Oat", price: 295 }, { name: "Standard Cacao Oat", price: 195 }, { name: "Standard Cacao Mocha Oat", price: 245 }] },
          { name: "Auro® Davao Cacao Dairy Latte", desc: "Premium single origin Auro® cacao + 100% full cream dairy milk. Hot / iced, unsweetened.", price: 195, variants: [{ name: "Auro® Mocha Dairy", price: 245 }, { name: "Standard Cacao Dairy", price: 145 }, { name: "Standard Cacao Mocha Dairy", price: 195 }] },
        ],
      },
    ],
  },
  {
    id: "teas",
    label: "Teas & Fruit",
    note: "Oat milk upgrade +40",
    groups: [
      {
        group: "Teas",
        prep: "4 – 6 minutes",
        items: [
          { name: "Earl Grey Tea", desc: "The quintessential British tea. We brew this Bergamot orange rind oil flavored black tea using a French press. Hot / iced, unsweetened.", price: 125 },
          { name: "London Fog", desc: "A sophisticated and minimalist milk tea of Canadian origins. Sweet vanilla 'fog' is poured on top of Earl Grey tea. Hot / iced, lightly sweetened.", price: 185 },
        ],
      },
      {
        group: "Caffeine-Free Teas, Fruit Drinks & Dairy",
        prep: "3 – 6 minutes",
        items: [
          { name: "Authentic Taiwanese Wintermelon Tea", desc: "A refreshing tea made with authentic sweetened wintermelon, brewed the traditional, Taiwanese way. Hot / iced, sweetened.", price: 95, variants: [{ name: "Upgrade to Wintermelon Milk Tea", price: 145 }] },
          { name: "Formosa Lemonade", desc: "An extremely addicting tea-fruit drink hybrid that originated from Taiwan. Fresh lemon juice is poured on top of sweetened Taiwanese wintermelon tea. Iced, sweetened.", price: 145 },
          { name: "Sparkling Butterfly Lemonade", desc: "Real butterfly pea tea poured over sparkling water, topped with fresh lemon juice. Be ready for a visual spectacle when blue, mixed with yellow, turns to purple. Iced, sweetened.", price: 145 },
          { name: "Butterfly Latte", desc: "Real butterfly pea tea poured over sparkling water, topped with fresh lemon juice — blue, mixed with yellow, slowly turns to purple. Hot / iced, unsweetened.", price: 145 },
          { name: "Vanilla Sweet Cream Ichigo Milk", desc: "A delightful beverage treat featuring sweetened strawberry puree blended with milk and topped with vanilla sweet cream. Hot / iced, sweetened.", price: 195 },
        ],
      },
    ],
  },
  {
    id: "fusion",
    label: "Fusion Dishes",
    note: "Extra rice +40 · Preparation time (less queue): 12 – 15 minutes",
    groups: [
      {
        group: "Fusion Noodles",
        prep: "12 – 15 minutes",
        items: [
          { name: "Creamy Miso Mushroom Udon", desc: "A Japanese western fusion noodle dish: udon in creamy, miso blended umami sauce with mushrooms, topped with nori and ebiko. Creamy, umami.", price: 225 },
          { name: "KGK Noodles", desc: "Filipino meets Korean meets Hong Kong: Hong Kong egg noodles in a Filipino curry or 'kare' (peanut) + Korean kimchi and gochujang blended glaze, garnished with sesame seeds. Savory, fermented, peanutty, mildly sweet, mildly spicy.", price: 225 },
        ],
      },
      {
        group: "Rice Dishes",
        prep: "12 – 15 minutes",
        items: [
          { name: "Authentic Japanese Curry", desc: "Authentic recipe Japanese-style curry served with premium rice, carrots, and potatoes. Just like what you'd find in an authentic Japanese kissaten. Choice of pork or chicken. Savory, mildly spicy, hints of fruity sweetness.", price: 245 },
          { name: "Malayan Curry", desc: "A curry recipe inspired by the flavors of Southeast Asia. This coconut-blended curry is flavor rich and the spiciest curry on our menu. Served with premium rice, carrots and potatoes. Choice of pork or chicken. Rich, creamy, hot.", price: 245 },
          { name: "Filipino Style Curry", desc: "Bright yellow, creamy, a little sweet and with just a hint of spice — the Filipino version of the curry, an all-time cultural favorite. Served with premium rice, carrots and potatoes. Choice of pork or chicken.", price: 245 },
          { name: "Demiglace Hambagu ハンバーグ Steak", desc: "Another staple of the Japanese kissaten: 100% pure beef hamburger steak with home-made Japanese-style demiglace sauce, served with premium rice and mashed potatoes on the side. Savory, mildly sweet, tangy, winey.", price: 245 },
        ],
      },
      {
        group: "Light Fusion Snacks",
        prep: "12 – 15 minutes",
        items: [
          { name: "Crispy Fries in Nori and Mitarashi Cream", desc: "Crispy potato fries garnished with nori strips and drizzled in sweet-savory home-made mitarashi cream. Good for one. Savory, sweet.", price: 105 },
          { name: "Toasted Cheese Sando with Kaldereta Cream Dip", desc: "3-piece toasted cheese sandwiches that are crispy on the outside and soft on the inside. Served with chips and our home-made kaldereta cream dip. Good for one. Rich, cheesy, mildly spicy.", price: 145 },
        ],
      },
    ],
  },
];
