import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Copy,
  MessageCircle,
  Phone,
  MapPin,
  FileText,
  ArrowUpRight,
  Menu,
  Check,
  ChefHat,
  Sparkles,
  ShieldCheck,
  UtensilsCrossed,
  Award,
  Cpu,
  SlidersHorizontal,
  Thermometer,
  Droplets,
  Timer,
  ClipboardCheck,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

// ==========================================
// CURATED FOOD PHOTOGRAPHY (UNSPLASH)
// ==========================================
const IMG = {
  hero: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1400&q=85',
  momos: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=900&q=80',
  momosFried: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80',
  whiteSauce: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=80',
  redSauce: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80',
  springRoll: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
  manchurian: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
  idli: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80',
  vada: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80',
  sambar: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80',
  upma: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=900&q=80',
  chutney: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80',
  samosa: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  kebabVeg: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80',
  pakoda: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80',
  patty: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  seekh: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
  tikka: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
  wings: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80',
  strips: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80',
  dalMakhani: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80',
  chole: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80',
  rajma: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
  yellowDal: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
  mixVeg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  butterChicken: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
  shahi: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80',
  mutton: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=900&q=80',
  greenGravy: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  gulabJamun: 'https://images.unsplash.com/photo-1605197161470-5d2a4b68c3e7?auto=format&fit=crop&w=900&q=80',
  rasmalai: 'https://images.unsplash.com/photo-1589119908999-568a3854870f?auto=format&fit=crop&w=900&q=80',
  halwa: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80',
  brownie: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  croissant: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  muffin: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=900&q=80',
  puff: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  cookies: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
  bread: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  paratha: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=900&q=80',
  naan: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
  rice: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=900&q=80',
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
  friedRice: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80',
};

const CATEGORIES = [
  'All',
  'Momos & Continental',
  'South Indian',
  'Snacks',
  'Main Course',
  'Sweets',
  'Bakery',
  'Flat Breads',
  'Rice',
];

const PRODUCTS = [
  // --- CATEGORY 1: MOMOS & CONTINENTAL (10) ---
  { id: 'm1', name: 'Chicken Momos', category: 'Momos & Continental', diet: 'Non-Veg', primaryPack: '33 pcs', weightPerPc: '28-30 g', masterBox: '400 pc', image: IMG.momos, featured: true, description: 'Handcrafted chicken momos made from the finest chicken and vegetables. Juicy chicken with selected Chinese spices.' },
  { id: 'm2', name: 'Soya Momos', category: 'Momos & Continental', diet: 'Veg', primaryPack: '33 pcs', weightPerPc: '28-30 g', masterBox: '400 pc', image: IMG.momosFried, description: 'Momos made from marinated soya chaap with vegetables and an Indian spice mix.' },
  { id: 'm3', name: 'Veg Momos', category: 'Momos & Continental', diet: 'Veg', primaryPack: '33 pcs', weightPerPc: '28-30 g', masterBox: '400 pc', image: IMG.momos, description: 'Authentic veg momos, handcrafted and made using a traditional recipe and sauces.' },
  { id: 'm4', name: 'Corn Cheese Momos', category: 'Momos & Continental', diet: 'Veg', primaryPack: '33 pcs', weightPerPc: '28-30 g', masterBox: '400 pc', image: IMG.momosFried, description: 'Cheese-filled momos with the sweetness of corn and other spices, curated by our expert chef. Handmade with love.' },
  { id: 'm5', name: 'Paneer Momos', category: 'Momos & Continental', diet: 'Veg', primaryPack: '33 pcs', weightPerPc: '28-30 g', masterBox: '400 pc', image: IMG.momos, description: 'Traditional paneer momos for vegetarians, mixed with selected vegetables and spices.' },
  { id: 'm6', name: 'Pasta Sauce White', category: 'Momos & Continental', diet: 'Veg', primaryPack: '1 kg', masterBox: '6 kg', quality: 'Premium', image: IMG.whiteSauce, description: 'Authentic Italian cream cheese sauce with oregano and Italian herbs, mixed to perfection.' },
  { id: 'm7', name: 'Pasta Sauce Red', category: 'Momos & Continental', diet: 'Veg', primaryPack: '1 kg', masterBox: '6 kg', quality: 'Premium', image: IMG.redSauce, description: 'Tomato red pasta sauce, specially made with an age-old recipe and fresh tomato, herbs and spices.' },
  { id: 'm8', name: 'Spring Roll Veg', category: 'Momos & Continental', diet: 'Veg', primaryPack: '10 pcs', weightPerPc: '100 gms', masterBox: '50 pcs', image: IMG.springRoll, description: 'Hand-rolled veg rolls, crispy on the outside with a soft filling inside.' },
  { id: 'm9', name: 'Manchurian Balls', category: 'Momos & Continental', diet: 'Veg', primaryPack: '50 pcs', weightPerPc: '20-22 gms', masterBox: '500 pcs', image: IMG.manchurian, description: 'Cabbage balls mixed with carrot, onions and other selected spices. Deep fried and ready to use.' },
  { id: 'm10', name: 'Manchurian Sauce', category: 'Momos & Continental', diet: 'Veg', primaryPack: '500 gms', masterBox: '5 kg', quality: 'Premium', image: IMG.redSauce, description: 'Chinese gravy made with sauces and vegetables. Just add Manchurian balls for a great food experience.' },

  // --- CATEGORY 2: SOUTH INDIAN (10) ---
  { id: 'si1', name: 'Idli Plain', category: 'South Indian', diet: 'Veg', primaryPack: '25 pcs', weightPerPc: '35-40 gms', masterBox: '250 pcs', image: IMG.idli, description: 'Rice cakes made with an age-old recipe and accuracy.' },
  { id: 'si2', name: 'Podi Idli', category: 'South Indian', diet: 'Veg', primaryPack: '80 pcs', weightPerPc: '10-12 gm', masterBox: '720 pcs approx', image: IMG.idli, description: 'Small rice cakes tossed in selected spices with South Indian secrets.' },
  { id: 'si3', name: 'Medu Vada (25 pcs)', category: 'South Indian', diet: 'Veg', primaryPack: '25 pcs', weightPerPc: '40 gm', skuSize: '250 pcs', image: IMG.vada, description: 'Our vada is one of the most sold products in the South Indian category. Golden brown rings add flavour to your breakfast.' },
  { id: 'si4', name: 'Sambhar', category: 'South Indian', diet: 'Veg', primaryPack: '1 kg', skuSize: '12 kg', quality: 'Premium', image: IMG.sambar, featured: true, description: 'Another South Indian gem. Made traditionally with vegetables like pumpkin, carrots, beans and drumsticks.' },
  { id: 'si5', name: 'Rasam', category: 'South Indian', diet: 'Veg', primaryPack: '1 kg', masterBox: '12 kg', quality: 'Premium', image: IMG.yellowDal, description: 'South Indian starter made from the finest ingredients like kokum, tamarind, curry leaves and tomato.' },
  { id: 'si6', name: 'Mini Plain Idli', category: 'South Indian', diet: 'Veg', primaryPack: '1 kg', weightPerPc: '10 gm/pcs', masterBox: '1000 pcs', image: IMG.idli, description: 'Rice cakes made with an age-old recipe and accuracy.' },
  { id: 'si7', name: 'Veg Upma', category: 'South Indian', diet: 'Veg', primaryPack: '250 gm', masterBox: '5 kg', quality: 'Premium', image: IMG.upma, description: 'A delightful breakfast for light food lovers, made with minimal spices and colourful veggies.' },
  { id: 'si8', name: 'Medu Vada (18 pcs)', category: 'South Indian', diet: 'Veg', primaryPack: '18 pcs', weightPerPc: '40-45 gm', skuSize: '250 pcs', image: IMG.vada, description: 'Our vada is one of the most sold products in the South Indian category. Golden brown rings add flavour to your breakfast.' },
  { id: 'si9', name: 'Red South Indian Chatni', category: 'South Indian', diet: 'Veg', primaryPack: '500 gm', masterBox: '6 kg', quality: 'Premium', image: IMG.chutney, description: 'Spicy red chatni made with red chillies, tomato and South Indian spices. Pairs well with idli, dosa and vada.' },
  { id: 'si10', name: 'Coconut Chatni', category: 'South Indian', diet: 'Veg', primaryPack: '500 gm', masterBox: '6 kg', quality: 'Premium', image: IMG.idli, description: 'Tender coconut chatni made with extra love and care.' },

  // --- CATEGORY 3: SNACKS (16) ---
  { id: 'sn1', name: 'Aloo Samosa', category: 'Snacks', diet: 'Veg', primaryPack: '12 pcs', variants: '20 gm / 70 gm', masterBox: '420 pcs (20 gm) / 120 pcs (70 gm)', image: IMG.samosa, description: 'Handmade aloo samosa with a crispy, tasty filling. Just fry and enjoy.' },
  { id: 'sn2', name: 'Hara Bhara Kebab', category: 'Snacks', diet: 'Veg', primaryPack: '13 pcs', weightPerPc: '40-45 gm', skuSize: '130 pcs', image: IMG.kebabVeg, description: 'Kebab made from peas and pulses mixed with selected secret spices, cooked on a hot plate.' },
  { id: 'sn3', name: 'Bread Pakoda', category: 'Snacks', diet: 'Veg', primaryPack: '10 pcs', weightPerPc: '60-65 gm', skuSize: '80 pcs', image: IMG.pakoda, description: 'Indian snack filled with a potato mix and fried to perfection.' },
  { id: 'sn4', name: 'Aloo Bonda', category: 'Snacks', diet: 'Veg', primaryPack: '13 pcs', weightPerPc: '40-45 gm', skuSize: '130 pcs', image: IMG.samosa, description: 'Potato fritter, best for snacking and parties. Mixed with South Indian and North Indian spices.' },
  { id: 'sn5', name: 'Aloo Patty', category: 'Snacks', diet: 'Veg', primaryPack: '25 pcs / 13 pcs', variants: '40 gm / 70 gm', skuSize: '125 pcs (40 gm) / 90 pcs (70 gm)', image: IMG.patty, description: 'Crispy hash-brown potato burger patty for veg lovers. Crispy outside and flavourful inside.' },
  { id: 'sn6', name: 'Chicken Seekh Tandoori', category: 'Snacks', diet: 'Non-Veg', primaryPack: '6 pcs', weightPerPc: '80-90 gm', masterBox: '72 pcs', image: IMG.seekh, description: 'Tender minced chicken mixed with selected Indian spices, slow cooked in a tandoor. Ready to eat.' },
  { id: 'sn7', name: 'Chicken Seekh Lucknowi', category: 'Snacks', diet: 'Non-Veg', primaryPack: '6 pcs', weightPerPc: '80 gm', masterBox: '72 pcs', image: IMG.seekh, description: 'Premium quality chicken mince tossed with Lucknowi spices and cooked in a tandoor for delicious taste and texture.' },
  { id: 'sn8', name: 'Chicken Tikka Tandoori', category: 'Snacks', diet: 'Non-Veg', primaryPack: '8 pcs', packSize: '250 gm', masterPack: '5 kg', image: IMG.tikka, description: 'Chicken cubes marinated in tandoori flavour, slow cooked in a tandoor to perfection with butter and spices.' },
  { id: 'sn9', name: 'Chicken Malai Tikka', category: 'Snacks', diet: 'Non-Veg', primaryPack: '8 pcs', packSize: '250 gm', masterPack: '5 kg', image: IMG.shahi, description: 'Creamy chicken cubes marinated in buttermilk cream and Indian spices, making it one of the smoothest recipes.' },
  { id: 'sn10', name: 'Chicken Galouti Kebab', category: 'Snacks', diet: 'Non-Veg', primaryPack: '25 pcs', weightPerPc: '40 gm', skuSize: '125 pcs', image: IMG.kebabVeg, description: 'Smoked chicken patty made from premium chicken keema and flavourful Indian spices. Smooth, mouth-melting texture makes it a go-to snack at every party.' },
  { id: 'sn11', name: 'Chicken Seekh Kebab', category: 'Snacks', diet: 'Non-Veg', packSize: '1 kg', pcsPerPack: '23-25 pcs', image: IMG.seekh, description: 'Handcrafted minced chicken seekh with Indian spices. Heat on a tawa or grill and serve.' },
  { id: 'sn12', name: 'Crunchy Chicken Wings', category: 'Snacks', diet: 'Non-Veg', packSize: '1 kg', pcsPerPack: '12-14 pcs', image: IMG.wings, description: 'Marinated chicken wings with a crispy, spiced coating. Fry and serve hot.' },
  { id: 'sn13', name: 'Crunchy Chicken Strips', category: 'Snacks', diet: 'Non-Veg', packSize: '1 kg', pcsPerPack: '40-50 pcs', image: IMG.strips, description: 'Tender chicken breast strips with a golden, crunchy coating. Fry and serve with dips.' },
  { id: 'sn14', name: 'Crunchy Chicken Nuggets', category: 'Snacks', diet: 'Non-Veg', packSize: '1 kg', pcsPerPack: '35-40 pcs', image: IMG.strips, description: 'Juicy chicken nuggets in a crisp golden crumb. Fry and serve with your favourite dip.' },
  { id: 'sn15', name: 'Crunchy Chicken Popcorn', category: 'Snacks', diet: 'Non-Veg', packSize: '1 kg', pcsPerPack: '80-100 pcs', image: IMG.wings, description: 'Bite-sized boneless chicken in a crunchy spiced coating. Perfect for sharing platters.' },
  { id: 'sn16', name: 'Chicken Herb Cheese Balls', category: 'Snacks', diet: 'Non-Veg', packSize: '1 kg', pcsPerPack: '45-50 pcs', image: IMG.manchurian, description: 'Chicken and herb balls with a molten cheese centre in a crisp crumb. Fry and serve.' },

  // --- CATEGORY 4: MAIN COURSE (25) ---
  { id: 'mc1', name: 'Dal Makhani', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.dalMakhani, featured: true, description: 'Traditional Indian lentils slow cooked for 16-18 hours with spices, then mixed with tomato-onion paste and finished with butter and milk cream.' },
  { id: 'mc2', name: 'Pindi Choley', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.chole, description: 'A Punjabi delight: thick gravy mixed with boiled chickpeas and tangy Punjabi flavours, to serve with bhature and parantha.' },
  { id: 'mc3', name: 'Choley Masala', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.chole, description: 'Pure chole recipe made with mixed spices, onion, tomatoes and other Indian household spices.' },
  { id: 'mc4', name: 'Rajma Masala', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.rajma, description: 'One of our most sought-after recipes and a must-have in your product portfolio, made with a recipe perfected over time.' },
  { id: 'mc5', name: 'Yellow Dal', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.yellowDal, description: "India's go-to dish at every hour of the day. Comfort food that is easy to serve." },
  { id: 'mc6', name: 'Soya Keema Matar', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.mutton, description: 'Minced soya cooked with spices and peas. Thick gravy and smooth texture.' },
  { id: 'mc7', name: 'Mix Vegetables', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.mixVeg, description: 'Selected vegetables cooked together with a variety of spices one of the most ordered dishes in India.' },
  { id: 'mc8', name: 'Pav Bhaji', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.redSauce, description: 'Mashed potatoes and vegetables slow cooked in spices. Best accompanied by parantha or pav.' },
  { id: 'mc9', name: 'Chop Masala', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.chole, description: 'Ready-to-mix masala gravy for various needs in gravies or other dishes. Add vegetables, cottage cheese or meat.' },
  { id: 'mc10', name: 'Red Gravy Multipurpose', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.redSauce, description: 'Multipurpose gravy to be mixed with vegetables, grains or meat, making cooking easy and less time-consuming with perfect taste every time.' },
  { id: 'mc11', name: 'Butter Chicken Gravy', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.butterChicken, description: 'Creamy butter chicken gravy perfected over a decade of trials, ready to serve with cottage cheese or chicken.' },
  { id: 'mc12', name: 'Shahi Gravy', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.shahi, description: 'Cashew gravy for all premium dishes and side dishes, curated with perfection and taste.' },
  { id: 'mc13', name: 'Kadhai Gravy', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.butterChicken, description: 'Thick vegetable gravy for kadhai chicken and other dishes. Easy to cook and serve.' },
  { id: 'mc14', name: 'Korma Gravy', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.shahi, description: 'Indian Mughlai gravy made with keema and other selected spices for mutton korma and chicken korma.' },
  { id: 'mc15', name: 'Makhni Gravy', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.butterChicken, description: 'Butter-flavoured gravy for multipurpose use in a restaurant or hotel. Great taste and texture.' },
  { id: 'mc16', name: 'White Gravy', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.whiteSauce, description: 'Afghani creamy gravy made with Amul milk cream and butter, mixed with Indian spices and black pepper.' },
  { id: 'mc17', name: 'Tomato Base Gravy', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.redSauce, description: 'Tomato gravy for soup, pasta, purée and other uses.' },
  { id: 'mc18', name: 'Lababdar Gravy', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.butterChicken, description: 'Thick tomato gravy for lavish food products and starters.' },
  { id: 'mc19', name: 'Rogan Josh Gravy', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.mutton, description: 'Age-old mutton rogan josh gravy, ready to use with boiled and fried mutton pieces.' },
  { id: 'mc20', name: 'Chetinad Gravy', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.mutton, description: 'Thick South Indian-flavoured gravy for authentic southern taste, ready to cook with chicken and other ingredients.' },
  { id: 'mc21', name: 'Mutton Curry Gravy', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.mutton, description: 'Dhaba-style mutton curry gravy for cooking home-style mutton with Mughal-era flavours and texture.' },
  { id: 'mc22', name: 'Mutton Rogan Josh', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.mutton, description: 'Kashmiri-style mutton slow cooked in a rich, aromatic rogan josh gravy. Ready to heat and serve.' },
  { id: 'mc23', name: 'Egg Curry Gravy', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.butterChicken, description: 'Thick curry, ready to mix with shallow-fried eggs a must-have on any menu. Also serves as side dish.' },
  { id: 'mc24', name: 'Rara Masala Gravy', category: 'Main Course', diet: 'Non-Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.mutton, description: 'Keema gravy perfected over time in taste, using selected Indian spices and recipes.' },
  { id: 'mc25', name: 'Green Gravy', category: 'Main Course', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.greenGravy, description: 'Spinach gravy for multipurpose use, available throughout the year.' },

  // --- CATEGORY 5: SWEETS (10) ---
  { id: 'sw1', name: 'Gulab Jamun', category: 'Sweets', diet: 'Veg', primaryPack: '12 pcs', weightPerPc: '35-40 gm', masterBox: '144 pcs', image: IMG.gulabJamun, featured: true, description: 'Mawa rolled into balls, slow fried in ghee and soaked in sugar syrup.' },
  { id: 'sw2', name: 'Rasmalai', category: 'Sweets', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', masterBox: '96 pcs', image: IMG.rasmalai, description: 'Cottage cheese dumplings soaked in sweetened, thickened milk syrup.' },
  { id: 'sw3', name: 'Rabdi', category: 'Sweets', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.rasmalai, description: 'Slow-cooked thickened milk mixed with cardamom, sugar and kewra. Ready to serve alone or with other sweets.' },
  { id: 'sw4', name: 'Moongdal Halwa', category: 'Sweets', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.halwa, description: 'Lentils soaked overnight, crushed and fried in ghee with added sugar, cardamom and dry fruits.' },
  { id: 'sw5', name: 'Gajar Halwa', category: 'Sweets', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.halwa, description: 'Carrots cooked in milk with sugar and mawa, served with a variety of dry fruits and desi ghee.' },
  { id: 'sw6', name: 'Phirni', category: 'Sweets', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.rasmalai, description: 'Rice pieces cooked in milk with cardamom, saffron and dry fruits. Serve chilled.' },
  { id: 'sw7', name: 'Rajbhog', category: 'Sweets', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', skuSize: '96 pcs', image: IMG.gulabJamun, description: 'Cottage cheese dough balls soaked in sugar syrup. Soft and white texture, served chilled.' },
  { id: 'sw8', name: 'Rasgulla', category: 'Sweets', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', skuSize: '96 pcs', image: IMG.rasmalai, description: 'Mawa mix fried in sugar syrup, giving it a translucent texture with softness and sweetness. Served chilled.' },
  { id: 'sw9', name: 'Sooji Halwa', category: 'Sweets', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', quality: 'Premium', image: IMG.halwa, description: 'Shallow-fried sooji mixed with sugar and water. Served chilled with dry fruits.' },
  { id: 'sw10', name: 'Channa Burfi', category: 'Sweets', diet: 'Veg', primaryPack: '1 kg', weightPerPc: '30-35 gm', quality: 'Premium', image: IMG.halwa, description: 'Shakkar and besan cooked together to golden perfection, then cut into rectangular pieces to be served as a single piece or as required.' },

  // --- CATEGORY 6: BAKERY (10) ---
  { id: 'bk1', name: 'Walnut Brownie', category: 'Bakery', diet: 'Veg', weightPerPc: '80-85 gm', skuSize: '60 pcs', image: IMG.brownie, description: 'Chocolate brownie made from cocoa and chocolate chips. Fudgy and dense; can be served with cream and walnuts.' },
  { id: 'bk2', name: 'Croissant', category: 'Bakery', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', skuSize: '96 pcs', image: IMG.croissant, description: 'Crescent-shaped puff pastry made with maida and butter, which makes it crisp and flaky.' },
  { id: 'bk3', name: 'Chocolava / Muffin', category: 'Bakery', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', skuSize: '96 pcs', image: IMG.muffin, description: 'Cupcake filled with chocolate sauce; can be topped with a variety of icing and gems.' },
  { id: 'bk4', name: 'Veg Puffs', category: 'Bakery', diet: 'Veg', masterPack: '100 pcs', weightPerPc: '120 gm', quality: 'Premium', image: IMG.puff, description: 'Puff pastry filled with spiced potatoes and veggies. Flaky, crispy and baked to perfection.' },
  { id: 'bk5', name: 'Cookies', category: 'Bakery', diet: 'Veg', masterPack: '100 pcs', weightPerPc: '60 gm', quality: 'Premium', image: IMG.cookies, description: 'Flat cakes made from sweetened dough and mixed with either chocolate chips or other nuts.' },
  { id: 'bk6', name: 'Sandwich Bread', category: 'Bakery', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', skuSize: '96 pcs', image: IMG.bread, description: 'Soft, evenly sliced sandwich bread, ideal for sandwiches, toast and breakfast menus.' },
  { id: 'bk7', name: 'Garlic Bread', category: 'Bakery', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', skuSize: '96 pcs', image: IMG.bread, description: 'Soft bread topped with garlic butter and herbs. Bake or toast and serve hot.' },
  { id: 'bk8', name: 'Pav', category: 'Bakery', diet: 'Veg', primaryPack: '8 pcs', weightPerPc: '60 gm', skuSize: '96 pcs', image: IMG.bread, description: 'Soft, fluffy pav buns, perfect for pav bhaji, vada pav and misal.' },
  { id: 'bk9', name: 'Burger Bun', category: 'Bakery', diet: 'Veg', masterPack: '100 pcs', weightPerPc: '60 gm', quality: 'Premium', image: IMG.patty, description: 'Soft, golden burger buns, ideal for burgers and sliders.' },
  { id: 'bk10', name: 'Kulcha', category: 'Bakery', diet: 'Veg', weightPerPc: '60-70 gm', quality: 'Premium', image: IMG.naan, description: 'Soft, leavened Indian flatbread. Heat on a tawa or in a tandoor and serve with choley or gravies.' },

  // --- CATEGORY 7: FLAT BREADS (5) ---
  { id: 'fb1', name: 'Malabar / Laccha Paratha', category: 'Flat Breads', diet: 'Veg', primaryPack: '12 pcs', weightPerPc: '80 gm, 7"', skuSize: '144 pcs', image: IMG.paratha, featured: true, description: 'Handmade layered, flaky maida parantha. A mouthful of sweet taste and crispness in every bite.' },
  { id: 'fb2', name: 'Garlic / Plain Naan', category: 'Flat Breads', diet: 'Veg', primaryPack: '4 pcs', weightPerPc: '80 gm, 7"', skuSize: '144 pcs', image: IMG.naan, description: 'Layered naan cooked to perfection; only needs a tawa to regenerate and serve.' },
  { id: 'fb3', name: 'Bhature', category: 'Flat Breads', diet: 'Veg', primaryPack: '4 pcs', weightPerPc: '70 gm, 5.5"', skuSize: '40 pcs', image: IMG.paratha, description: 'Ready-to-eat bhature made from maida. Paired with our pindi choley, a must-have for breakfast or snacks.' },
  { id: 'fb4', name: 'Palak / Ajwain Poori', category: 'Flat Breads', diet: 'Veg', primaryPack: '10 pcs', weightPerPc: '28-30 gm, 3.5"', skuSize: '400 pcs', image: IMG.paratha, description: 'Poori made from spinach or ajwain dough. Ready to fry and serve, with high nutritional value.' },
  { id: 'fb5', name: 'Stuffed Paratha', category: 'Flat Breads', diet: 'Veg', primaryPack: '4 pcs', weightPerPc: '120 gm / 180 gm', skuSize: '100 pcs', image: IMG.paratha, description: 'A choice of traditional Indian variants: aloo, aloo pyaz, gobhi, mix veg and paneer parantha.' },

  // --- CATEGORY 8: RICE (5) ---
  { id: 'rm1', name: 'Plain Rice', category: 'Rice', diet: 'Veg', primaryPack: '1 kg', masterPack: '10 kg', image: IMG.rice, description: 'Superior quality rice made with a desi ghee tadka. Ready to serve.' },
  { id: 'rm2', name: 'Veg Biryani', category: 'Rice', diet: 'Veg', primaryPack: '333 gm', masterPack: '10 kg', masterBox: '30 packs', quality: 'Premium', image: IMG.biryani, description: 'Biryani full of colourful vegetables and spices, topped with golden brown fried onion and masala.' },
  { id: 'rm3', name: 'Chicken Biryani', category: 'Rice', diet: 'Non-Veg', primaryPack: '333 gm', masterPack: '10 kg', masterBox: '30 packs', image: IMG.biryani, featured: true, description: 'Biryani rice cooked in chicken broth with selected spices, combined with juicy chicken pieces.' },
  { id: 'rm4', name: 'Biryani Rice', category: 'Rice', diet: 'Non-Veg', primaryPack: '333 gm', masterPack: '10 kg', masterBox: '40 packs', image: IMG.rice, description: 'Rice cooked in chicken stock, ready to serve with chicken tikka; many variants can be made.' },
  { id: 'rm5', name: 'Fried Rice', category: 'Rice', diet: 'Veg', primaryPack: '333 gm', masterPack: '10 kg', masterBox: '30 packs', image: IMG.friedRice, description: 'Chinese fried rice made with soy sauce, vinegar and other spices, mixed with beans, carrots and peas.' },
];

// Helper to extract EVERY available PDF specification field for an item
const getProductSpecs = (item) => {
  const specs = [];
  if (item.primaryPack) specs.push({ label: 'Primary Pack', value: item.primaryPack });
  if (item.weightPerPc) specs.push({ label: 'Weight Per Pc', value: item.weightPerPc });
  if (item.variants) specs.push({ label: 'Variants', value: item.variants });
  if (item.packSize) specs.push({ label: 'Pack Size', value: item.packSize });
  if (item.pcsPerPack) specs.push({ label: 'Pcs Per Pack', value: item.pcsPerPack });
  if (item.masterBox) specs.push({ label: 'Master Box', value: item.masterBox });
  if (item.masterPack) specs.push({ label: 'Master Pack', value: item.masterPack });
  if (item.skuSize) specs.push({ label: 'SKU Size', value: item.skuSize });
  if (item.quality) specs.push({ label: 'Quality', value: item.quality });
  return specs;
};

const WHY_POINTS = [
  { num: '01', title: 'FSSAI Compliant', desc: 'All our ready-to-eat meals meet rigorous health, safety, and regulatory guidelines.', icon: ShieldCheck },
  { num: '02', title: 'Multi Cuisine', desc: 'A diverse selection of Indian, South Indian, Continental, and Bakery delicacies.', icon: UtensilsCrossed },
  { num: '03', title: 'Expert Chefs', desc: 'Crafted from sealed, chef-perfected recipes for gourmet dining with every bite.', icon: ChefHat },
  { num: '04', title: 'Automation', desc: 'Automated production ensures consistent quality, efficiency, and zero stock outs.', icon: Cpu },
  { num: '05', title: 'Hygiene', desc: 'Strict cleanliness standards across every step of food preparation and freezing.', icon: Sparkles },
  { num: '06', title: 'Customization', desc: 'Tailored gravies and recipes crafted to suit your brand’s unique taste profile.', icon: SlidersHorizontal },
];

const REGENERATION_RULES = [
  { num: '01', title: 'Optimal Temperature Control', desc: 'Avoid sudden high temperatures. Keep temperatures below 70°C to preserve original taste and texture.', icon: Thermometer },
  { num: '02', title: 'Temperature Monitoring', desc: 'Use a heat probe to ensure the heart of the food reaches 65°C to 70°C for at least 10 minutes.', icon: Award },
  { num: '03', title: 'Humidity Balance', desc: 'Incorporate optimal steam during regeneration to maintain juiciness and prevent water loss.', icon: Droplets },
  { num: '04', title: 'Time & Temp Management', desc: 'Ensure the regeneration process does not exceed two hours to preserve quality and flavour.', icon: Timer },
  { num: '05', title: 'Strategic Planning', desc: 'Plan regeneration with ample rest time without cooling to retain aroma and serve at peak quality.', icon: ClipboardCheck },
];

function DishImage({ src, alt, className = '' }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-[#EFEAE2] ${className}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse bg-[#E6E0D6]" />
      )}
      {error ? (
        <div className="w-full h-full flex flex-col items-center justify-center text-[#1C1C1C]/40 p-6 text-center">
          <UtensilsCrossed className="w-8 h-8 mb-2 opacity-50" />
          <span className="text-[10px] uppercase tracking-[0.2em]">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inquiryCart, setInquiryCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDish, setActiveDish] = useState(null);
  const [toast, setToast] = useState('');
  const [showHeader, setShowHeader] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 60) {
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down -> hide header
        setShowHeader(false);
        setMobileMenuOpen(false);
      } else {
        // Scrolling up -> show header
        setShowHeader(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);

  const categoryCounts = useMemo(() => {
    const counts = { All: PRODUCTS.length };
    CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = PRODUCTS.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesDiet = dietFilter === 'All' || p.diet === dietFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesDiet && matchesSearch;
    });
  }, [selectedCategory, dietFilter, searchQuery]);

  const addToCart = (product) => {
    setInquiryCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added ${product.name} to Quote List`);
  };

  const updateQty = (id, delta) => {
    setInquiryCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setInquiryCart((prev) => prev.filter((i) => i.id !== id));
  };

  const totalItems = inquiryCart.reduce((sum, i) => sum + i.qty, 0);

  const getWhatsAppUrl = () => {
    const header = `Hello Manoj Kumawat (Bunny Foods),\nI would like to request a HoReCa wholesale quote for:\n\n`;
    const body = inquiryCart
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} [${item.diet}] — Qty: ${item.qty}${
            item.primaryPack ? ` | Primary: ${item.primaryPack}` : ''
          }${item.masterBox ? ` | Master: ${item.masterBox}` : item.masterPack ? ` | Master Pack: ${item.masterPack}` : ''}`
      )
      .join('\n');
    const text = inquiryCart.length > 0 ? header + body : 'Hello Manoj Kumawat (Bunny Foods), I would like to inquire about your HoReCa frozen food range.';
    return `https://wa.me/919829260106?text=${encodeURIComponent(text)}`;
  };

  const copyQuoteList = async () => {
    const text = inquiryCart
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} [${item.diet}] | Primary: ${item.primaryPack || 'N/A'} | Master: ${item.masterBox || item.masterPack || 'N/A'} | Qty: ${item.qty}`
      )
      .join('\n');

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast('Quote list copied to clipboard');
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (successful) {
          showToast('Quote list copied to clipboard');
        } else {
          showToast('Could not copy automatically. Please copy manually.');
        }
      } catch {
        showToast('Copy blocked by browser policy');
      }
    }
  };

  const serifStyle = { fontFamily: "'Cormorant Garamond', Georgia, serif" };
  const sansStyle = { fontFamily: "'Inter', system-ui, sans-serif" };

  return (
    <div style={sansStyle} className="min-h-screen bg-[#FAF8F5] text-[#1C1C1C] antialiased selection:bg-[#C85A32]/15 selection:text-[#1B4332]">
      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] bg-[#1B4332] text-[#FAF8F5] px-6 py-3 rounded-full text-xs tracking-wider uppercase font-medium shadow-2xl flex items-center gap-2 border border-[#FAF8F5]/20">
          <Check className="w-3.5 h-3.5 text-[#C85A32]" />
          {toast}
        </div>
      )}

      {/* ==========================================
          1. MINIMAL STICKY HEADER (K-EDITORIAL)
      ========================================== */}
      <header
        className={`sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6E0D6] transition-transform duration-300 ease-in-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          {/* Bunny Foods PDF Logo (Inline SVG) */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <svg
              viewBox="0 0 64 64"
              className="w-11 h-11 shrink-0 transition-transform duration-300 group-hover:scale-105"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Bunny Foods Logo"
            >
              {/* Warm Golden Sun Circle */}
              <circle cx="32" cy="36" r="22" fill="#F59E0B" />
              {/* Left & Right Green Leaf Accents */}
              <path d="M9 28C6 25 7 22 10 23C12 24 12 27 11 29" fill="#1B4332" />
              <path d="M55 28C58 25 57 22 54 23C52 24 52 27 53 29" fill="#1B4332" />
              {/* Left Bunny Ear */}
              <path d="M23 26C19 16 18 7 22 6C26 5 28 14 29 22" fill="#FFFFFF" stroke="#E6D5C3" strokeWidth="1" />
              <path d="M23 23C21 16 21 10 23 9.5C25 9 26 15 27 21" fill="#E65100" />
              {/* Right Bunny Ear (flopped slightly) */}
              <path d="M39 24C43 15 47 10 50 13C52 15 48 22 42 26" fill="#FFFFFF" stroke="#E6D5C3" strokeWidth="1" />
              <path d="M41 23C44 17 47 14 48 15.5C49 17 46 21 42 24" fill="#E65100" />
              {/* Chef Hat */}
              <path d="M25 22C23 18 27 14 31 15C33 12 39 13 40 17C43 17 43 22 40 23H25V22Z" fill="#FFFFFF" stroke="#E6D5C3" strokeWidth="1" />
              {/* Bunny Face */}
              <ellipse cx="32" cy="36" rx="13" ry="11" fill="#FFFFFF" />
              {/* Happy Eyes */}
              <path d="M25 34C26 32 28.5 32 29.5 34" stroke="#1C1C1C" strokeWidth="2" strokeLinecap="round" />
              <path d="M34.5 34C35.5 32 38 32 39 34" stroke="#1C1C1C" strokeWidth="2" strokeLinecap="round" />
              {/* Nose */}
              <path d="M30.5 36.5C30.5 35.5 33.5 35.5 33.5 36.5C33.5 37.5 32 38.5 32 38.5C32 38.5 30.5 37.5 30.5 36.5Z" fill="#E65100" />
              {/* Happy Smile */}
              <path d="M27.5 39.5C29 44.5 35 44.5 36.5 39.5C34 40.5 30 40.5 27.5 39.5Z" fill="#1C1C1C" />
              <path d="M30 41.8C31 43.2 33 43.2 34 41.8" fill="#E65100" />
              {/* Red Chef Scarf */}
              <path d="M22 45C27 48.5 37 48.5 42 45L40 49.5C35 52 29 52 24 49.5L22 45Z" fill="#E65100" />
              {/* Whiskers */}
              <path d="M16 35L22 36.5M16 38L22 38M48 35L42 36.5M48 38L42 38" stroke="#1C1C1C" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
            </svg>
            <div className="flex flex-col leading-none">
              <div className="flex items-start gap-0.5">
                <span style={serifStyle} className="text-[26px] font-bold tracking-tight text-[#1B4332] leading-none">
                  Bunny
                </span>
                <span className="inline-block w-2 h-2 rounded-tr-full rounded-bl-full bg-[#2D6A4F] mt-0.5 -rotate-12" />
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="w-2.5 h-[1.5px] bg-[#F59E0B] rounded-full" />
                <span className="text-[9px] uppercase tracking-[0.26em] text-[#C85A32] font-bold leading-none">
                  FOODS
                </span>
                <span className="w-2.5 h-[1.5px] bg-[#F59E0B] rounded-full" />
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {[
              { label: 'Collection', href: '#catalog' },
              { label: 'Story', href: '#story' },
              { label: 'Regeneration', href: '#regeneration' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.18em] text-[#1C1C1C]/75 hover:text-[#1B4332] transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-5">
            <a
              href="#catalog"
              className="hidden sm:flex items-center gap-2 text-xs text-[#1C1C1C]/60 hover:text-[#1B4332] transition-colors"
              aria-label="Search Catalog"
            >
              <Search className="w-4 h-4" />
            </a>
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF8F5] transition-all text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Quote</span>
              {totalItems > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#C85A32] text-white text-[10px] flex items-center justify-center font-semibold">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-[#1C1C1C]"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E6E0D6] bg-[#FAF8F5] px-6 py-6 space-y-4">
            {['Collection', 'Story', 'Regeneration', 'Contact'].map((label) => (
              <a
                key={label}
                href={`#${label === 'Collection' ? 'catalog' : label.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm uppercase tracking-[0.18em] text-[#1C1C1C] font-medium"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ==========================================
          2. EDITORIAL HERO SECTION
      ========================================== */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-[#E6E0D6]">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Typography */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#C85A32] font-medium">
              <span className="w-8 h-px bg-[#C85A32]" />
              Greater Noida, U.P. • GSTIN 09AJXPC2884J1ZI
            </div>

            <h1 style={serifStyle} className="text-5xl sm:text-6xl lg:text-[64px] font-medium leading-[1.04] tracking-tight text-[#1C1C1C]">
              Ready to eat.
              <br />
              <span className="italic text-[#1B4332]">Ready to cook.</span>
              <br />
              Ready to serve.
            </h1>

            <p className="text-base text-[#1C1C1C]/70 leading-relaxed max-w-lg font-light">
              A refined HoReCa culinary platform offering 90–95% cooked, FSSAI-compliant
              Indian &amp; multi-cuisine frozen meals — engineered for effortless scaling
              and uncompromised kitchen consistency.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalog"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1B4332] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#143326] transition-all shadow-sm hover:shadow-md"
              >
                Explore Collection
                <ArrowUpRight className="w-4 h-4 text-[#C85A32]" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#E6E0D6] hover:border-[#1B4332] text-[#1C1C1C] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                Request Wholesale Sample
              </a>
            </div>
          </div>

          {/* Right Oversized Framed Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative p-3.5 rounded-[2rem] border border-[#E6E0D6] bg-white shadow-sm">
              <DishImage
                src={IMG.hero}
                alt="Bunny Foods Signature HoReCa Spread"
                className="w-full aspect-[4/5] max-h-[580px] rounded-[1.5rem]"
              />
              <div className="flex items-center justify-between pt-3 px-1 text-[10px] uppercase tracking-[0.22em] text-[#1C1C1C]/60">
                <span>No. 01 — Signature Collection</span>
                <span>{PRODUCTS.length} Curated SKUs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          3. SIGNATURE HIGHLIGHTS (OVERSIZED GRID)
      ========================================== */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 border-b border-[#E6E0D6]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C85A32] font-medium">
              01 / Signature Highlights
            </span>
            <h2 style={serifStyle} className="text-4xl lg:text-5xl font-medium text-[#1C1C1C] mt-3">
              Chef-Curated Bestsellers
            </h2>
          </div>
          <p className="text-sm text-[#1C1C1C]/65 max-w-sm font-light">
            Our most requested HoReCa staples, photographed fresh from regeneration. Tap any
            dish to inspect exact pack specs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuredProducts.map((dish, index) => (
            <article
              key={dish.id}
              onClick={() => setActiveDish(dish)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative mb-5">
                <DishImage
                  src={dish.image}
                  alt={dish.name}
                  className="w-full aspect-[4/5] rounded-3xl shadow-sm group-hover:shadow-lg group-hover:scale-[1.01] transition-all duration-700"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#FAF8F5]/90 backdrop-blur-sm px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-[#1C1C1C] font-medium shadow-xs">
                  0{index + 1}
                </span>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-[#FAF8F5]/95 p-2.5 rounded-full shadow-md">
                  <Maximize2 className="w-4 h-4 text-[#1B4332]" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C85A32]">
                  {dish.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[#1C1C1C]/60">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      dish.diet === 'Veg' ? 'bg-[#1B4332]' : 'bg-[#C85A32]'
                    }`}
                  />
                  {dish.diet}
                </span>
              </div>

              <h3 style={serifStyle} className="text-2xl font-semibold text-[#1C1C1C] group-hover:text-[#1B4332] transition-colors">
                {dish.name}
              </h3>
              <p className="text-xs text-[#1C1C1C]/65 mt-2 line-clamp-2 font-light leading-relaxed">
                {dish.description}
              </p>
              <div className="mt-4 pt-3 border-t border-[#E6E0D6] flex items-center justify-between text-[11px] text-[#1C1C1C]/70">
                <span>Primary: {dish.primaryPack}</span>
                <span>Master: {dish.masterBox}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ==========================================
          4. FULL INTERACTIVE CATALOG (LARGE 4:5 IMAGES)
      ========================================== */}
      <section id="catalog" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 border-b border-[#E6E0D6]">
        <div className="mb-8">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#C85A32] font-medium">
            02 / Complete Portfolio
          </span>
          <h2 style={serifStyle} className="text-4xl lg:text-5xl font-medium text-[#1C1C1C] mt-3">
            Full Product Catalog
          </h2>
        </div>

        {/* STICKY & HIGHLIGHTED FILTER BAR (Moves to top-0 when header hides on scroll down) */}
        <div
          className={`sticky z-40 -mx-6 lg:-mx-10 px-6 lg:px-10 py-4 mb-10 bg-[#FAF8F5]/95 backdrop-blur-md border-y border-[#E6E0D6] shadow-sm transition-all duration-300 ease-in-out ${
            showHeader ? 'top-16' : 'top-0'
          }`}
        >
          <div className="flex flex-col gap-4">
            {/* Top Row: Search + Diet Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Highlighted Search Input */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#1B4332] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search any dish, gravy, snack..."
                  className="pl-11 pr-4 py-2.5 bg-white rounded-full border border-[#D8D0C5] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none text-sm w-full shadow-xs transition-all"
                />
              </div>

              {/* Highlighted Diet Filter Pills */}
              <div className="flex items-center gap-1.5 rounded-full border border-[#D8D0C5] p-1 bg-white shadow-xs self-start sm:self-auto">
                {['All', 'Veg', 'Non-Veg'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDietFilter(d)}
                    className={`px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      dietFilter === d
                        ? d === 'Non-Veg'
                          ? 'bg-[#C85A32] text-white shadow-sm'
                          : 'bg-[#1B4332] text-[#FAF8F5] shadow-sm'
                        : 'text-[#1C1C1C]/65 hover:text-[#1C1C1C] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {d !== 'All' && (
                      <span
                        className={`w-2 h-2 rounded-full ${
                          dietFilter === d
                            ? 'bg-white'
                            : d === 'Veg'
                            ? 'bg-[#1B4332]'
                            : 'bg-[#C85A32]'
                        }`}
                      />
                    )}
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Row: Highlighted Category Pill Tabs with Exact PDF Counts */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.15em] font-medium transition-all cursor-pointer flex items-center gap-1.5 border ${
                    selectedCategory === cat
                      ? 'bg-[#1B4332] border-[#1B4332] text-[#FAF8F5] shadow-sm'
                      : 'bg-white border-[#E6E0D6] text-[#1C1C1C]/75 hover:border-[#1B4332] hover:text-[#1B4332]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      selectedCategory === cat
                        ? 'bg-[#C85A32] text-white'
                        : 'bg-[#EFEAE2] text-[#1C1C1C]/60'
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Count */}
        <div className="flex items-center justify-between text-xs text-[#1C1C1C]/55 mb-8">
          <span>Showing {filteredProducts.length} items</span>
          {(selectedCategory !== 'All' || dietFilter !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setDietFilter('All');
                setSearchQuery('');
              }}
              className="text-[#C85A32] uppercase tracking-wider font-medium hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        {/* Spacious Large-Image Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center rounded-3xl border border-dashed border-[#E6E0D6]">
            <p style={serifStyle} className="text-2xl text-[#1C1C1C]/60">
              No dishes found matching your filter.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProducts.map((item) => {
              const inCart = inquiryCart.find((c) => c.id === item.id);
              return (
                <article key={item.id} className="group flex flex-col">
                  {/* Large Hero Dish Image */}
                  <div
                    onClick={() => setActiveDish(item)}
                    className="relative cursor-pointer mb-5 overflow-hidden rounded-3xl bg-[#EFEAE2] shadow-sm group-hover:shadow-md transition-shadow"
                  >
                    <DishImage
                      src={item.image}
                      alt={item.name}
                      className="w-full aspect-[4/5] rounded-3xl group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/95 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#1C1C1C] shadow-xs">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.diet === 'Veg' ? 'bg-[#1B4332]' : 'bg-[#C85A32]'
                        }`}
                      />
                      {item.diet}
                    </div>
                    {item.quality && (
                      <div className="absolute top-3.5 right-3.5 rounded-full bg-[#1B4332] text-[#FAF8F5] px-3 py-1 text-[9px] uppercase tracking-[0.18em] font-medium shadow-xs">
                        {item.quality}
                      </div>
                    )}
                  </div>

                  {/* Editorial Caption & Full PDF Specifications */}
                  <div className="flex-1 flex flex-col">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#C85A32] mb-1">
                      {item.category}
                    </div>
                    <h3
                      onClick={() => setActiveDish(item)}
                      style={serifStyle}
                      className="text-2xl font-semibold text-[#1C1C1C] group-hover:text-[#1B4332] transition-colors cursor-pointer"
                    >
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#1C1C1C]/65 mt-2 font-light leading-relaxed flex-1">
                      {item.description}
                    </p>

                    {/* Complete Bordered PDF Specification Grid */}
                    <div className="mt-4 overflow-hidden rounded-2xl grid grid-cols-2 gap-px bg-[#E6E0D6] border border-[#E6E0D6]">
                      {getProductSpecs(item).map((spec) => (
                        <div key={spec.label} className="bg-[#FAF8F5] px-3 py-2.5 flex flex-col justify-center">
                          <span className="block text-[9px] uppercase tracking-[0.14em] text-[#1C1C1C]/45">
                            {spec.label}
                          </span>
                          <span className="text-[11px] font-medium text-[#1C1C1C] leading-snug">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                      <button
                        onClick={() => addToCart(item)}
                        className={`px-3 py-2.5 text-[10px] uppercase tracking-[0.14em] font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          inCart
                            ? 'bg-[#C85A32] text-white'
                            : 'bg-[#1B4332] text-[#FAF8F5] hover:bg-[#143326]'
                        }`}
                      >
                        {inCart ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Added ({inCart.qty})
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" /> Add to Quote
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ==========================================
          5. STORY & WHY BUNNY FOODS (01–06 EDITORIAL)
      ========================================== */}
      <section id="story" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 border-b border-[#E6E0D6]">
        <div className="grid lg:grid-cols-12 gap-14 mb-20">
          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C85A32] font-medium">
              03 / Our Story
            </span>
            <h2 style={serifStyle} className="text-4xl lg:text-5xl font-medium text-[#1C1C1C] mt-3 leading-tight">
              Built for Modern Kitchens &amp; HoReCa Scale
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-[#1C1C1C]/75 font-light leading-relaxed">
            <p className="text-base">
              At <strong className="font-medium text-[#1C1C1C]">Bunny Foods</strong>, we are
              building a one-stop platform designed to empower food startups, hotels,
              restaurants, and caterers with standardized Ready-To-Cook and Ready-To-Eat
              solutions.
            </p>
            <p className="text-sm">
              Our vision is a future where food businesses thrive and scale effortlessly
              without heavy investments in kitchen infrastructure — cutting preparation time,
              eliminating wastage, and maintaining identical gourmet taste across every shift.
            </p>
          </div>
        </div>

        {/* 01–06 Editorial Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E6E0D6]">
          {WHY_POINTS.map((pt) => (
            <div
              key={pt.num}
              className="p-8 lg:p-10 border-r border-b border-[#E6E0D6] bg-[#FAF8F5] hover:bg-white transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <span style={serifStyle} className="text-3xl font-medium text-[#C85A32]">
                  {pt.num}
                </span>
                <pt.icon className="w-5 h-5 text-[#1B4332]" />
              </div>
              <h3 style={serifStyle} className="text-2xl font-semibold text-[#1C1C1C] mb-2">
                {pt.title}
              </h3>
              <p className="text-sm text-[#1C1C1C]/65 font-light leading-relaxed">{pt.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          6. HANDLING GUIDE — 5 GOLDEN RULES
      ========================================== */}
      <section id="regeneration" className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 border-b border-[#E6E0D6]">
        <div className="max-w-2xl mb-14">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#C85A32] font-medium">
            04 / Handling Guide
          </span>
          <h2 style={serifStyle} className="text-4xl lg:text-5xl font-medium text-[#1C1C1C] mt-3">
            Five Golden Rules of Frozen Regeneration
          </h2>
        </div>

        <div className="divide-y divide-[#E6E0D6] border-t border-b border-[#E6E0D6]">
          {REGENERATION_RULES.map((rule) => (
            <div
              key={rule.num}
              className="py-8 grid md:grid-cols-12 gap-4 items-center hover:bg-white/60 transition-colors px-2"
            >
              <div style={serifStyle} className="md:col-span-1 text-3xl text-[#C85A32] font-medium">
                {rule.num}
              </div>
              <div className="md:col-span-4 flex items-center gap-3">
                <rule.icon className="w-5 h-5 text-[#1B4332] shrink-0" />
                <h3 style={serifStyle} className="text-2xl font-semibold text-[#1C1C1C]">
                  {rule.title}
                </h3>
              </div>
              <p className="md:col-span-7 text-sm text-[#1C1C1C]/70 font-light leading-relaxed">
                {rule.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          7. CONTACT & FOOTER
      ========================================== */}
      <footer id="contact" className="bg-[#1B4332] text-[#FAF8F5] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-[#FAF8F5]/15">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#C85A32] font-medium">
                05 / Inquiries &amp; Samples
              </span>
              <h2 style={serifStyle} className="text-4xl lg:text-5xl font-medium">
                Partner with Bunny Foods
              </h2>
              <p className="text-sm text-[#FAF8F5]/75 max-w-md font-light leading-relaxed">
                Reach out directly for wholesale HoReCa pricing, custom recipe trials, or
                sample boxes dispatched from our Greater Noida facility.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C85A32] hover:bg-[#b24d29] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Inquiry
                </a>
                <a
                  href="tel:9829260106"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#FAF8F5]/30 hover:border-[#FAF8F5] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  9829260106
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-8 text-sm">
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5]/50">
                  Contact Person
                </div>
                <div style={serifStyle} className="text-2xl font-medium">
                  Manoj Kumawat
                </div>
                <div className="text-[#FAF8F5]/80">+91 9829260106</div>
              </div>
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5]/50">
                  Location
                </div>
                <div className="font-medium">Greater Noida, Uttar Pradesh</div>
                <div className="text-[#FAF8F5]/60 font-mono text-xs pt-2">
                  GSTIN: 09AJXPC2884J1ZI
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5]/50 gap-4">
            <span>© {new Date().getFullYear()} Bunny Foods</span>
            <span>Ready to Eat • Ready to Cook • Ready to Serve</span>
          </div>
        </div>
      </footer>

      {/* ==========================================
          SPOTLIGHT / QUICK-VIEW MODAL (SPLIT SCREEN)
      ========================================== */}
      {activeDish && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-[#1C1C1C]/70 backdrop-blur-sm"
            onClick={() => setActiveDish(null)}
          />
          <div className="relative z-10 w-full max-w-5xl rounded-3xl bg-[#FAF8F5] grid md:grid-cols-2 overflow-hidden shadow-2xl max-h-[90vh]">
            <button
              onClick={() => setActiveDish(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FAF8F5]/90 hover:bg-white flex items-center justify-center text-[#1C1C1C] shadow-md cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left HUGE Photograph */}
            <div className="bg-[#EFEAE2] min-h-[280px] md:min-h-[520px] p-4 md:p-5">
              <DishImage
                src={activeDish.image}
                alt={activeDish.name}
                className="w-full h-full rounded-2xl shadow-sm"
              />
            </div>

            {/* Right Editorial Details */}
            <div className="p-8 lg:p-12 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C85A32] font-medium">
                    {activeDish.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#1C1C1C]/60">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        activeDish.diet === 'Veg' ? 'bg-[#1B4332]' : 'bg-[#C85A32]'
                      }`}
                    />
                    {activeDish.diet}
                  </span>
                </div>

                <h3 style={serifStyle} className="text-4xl font-semibold text-[#1C1C1C] leading-tight">
                  {activeDish.name}
                </h3>

                <p className="text-sm text-[#1C1C1C]/75 font-light leading-relaxed mt-5">
                  {activeDish.description}
                </p>

                <div className="mt-8 border-t border-[#E6E0D6] divide-y divide-[#E6E0D6] text-sm">
                  {getProductSpecs(activeDish).map((spec) => (
                    <div key={spec.label} className="py-3 flex justify-between gap-4">
                      <span className="text-[#1C1C1C]/55 uppercase text-[11px] tracking-wider shrink-0">
                        {spec.label}
                      </span>
                      <span className="font-medium text-[#1C1C1C] text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  addToCart(activeDish);
                  setActiveDish(null);
                }}
                className="mt-8 w-full py-4 rounded-full bg-[#1B4332] hover:bg-[#143326] text-[#FAF8F5] text-xs uppercase tracking-[0.22em] font-medium transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#C85A32]" />
                Add to Quote List
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          SLIDE-OVER QUOTE DRAWER
      ========================================== */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[110] flex justify-end">
          <div
            className="absolute inset-0 bg-[#1C1C1C]/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl flex flex-col">
            <div className="px-6 py-6 border-b border-[#E6E0D6] flex items-center justify-between">
              <div>
                <h3 style={serifStyle} className="text-2xl font-semibold text-[#1C1C1C]">
                  Quote List
                </h3>
                <p className="text-[11px] uppercase tracking-widest text-[#1C1C1C]/50">
                  {totalItems} item(s) selected
                </p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-2 hover:bg-[#EFEAE2] rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {inquiryCart.length === 0 ? (
                <div className="py-20 text-center text-[#1C1C1C]/45">
                  <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p style={serifStyle} className="text-xl">
                    Your quote list is empty.
                  </p>
                </div>
              ) : (
                inquiryCart.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-5 border-b border-[#E6E0D6]">
                    <DishImage src={item.image} alt={item.name} className="w-20 h-24 rounded-2xl shrink-0 shadow-xs" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 style={serifStyle} className="text-lg font-semibold text-[#1C1C1C] leading-tight">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#1C1C1C]/40 hover:text-[#C85A32] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[11px] text-[#1C1C1C]/55 mt-1">
                        {item.primaryPack} / Master: {item.masterBox}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => updateQty(item.id, -1)}
                          className="w-7 h-7 rounded-full border border-[#E6E0D6] flex items-center justify-center hover:border-[#1B4332] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-5 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, 1)}
                          className="w-7 h-7 rounded-full border border-[#E6E0D6] flex items-center justify-center hover:border-[#1B4332] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {inquiryCart.length > 0 && (
              <div className="p-6 border-t border-[#E6E0D6] bg-white space-y-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#1B4332] hover:bg-[#143326] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#C85A32]" />
                  Send via WhatsApp
                </a>
                <button
                  onClick={copyQuoteList}
                  className="w-full py-3 rounded-full border border-[#E6E0D6] hover:border-[#1B4332] text-[#1C1C1C] text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy Formatted Quote
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}