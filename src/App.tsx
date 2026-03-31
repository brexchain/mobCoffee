/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Plus, 
  Minus, 
  X, 
  ChevronRight, 
  MessageCircle, 
  Info, 
  MapPin, 
  Clock, 
  Coffee, 
  Utensils, 
  Check,
  User,
  ArrowLeft,
  Moon,
  Sun,
  Calendar,
  Heart,
  Users,
  UsersRound,
  MessageSquare,
  Share2,
  Home
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- CONFIGURATION BLOCK ---
const CONFIG = {
  businessName: "Sarajevo Coffee Werk",
  phone: "447000000000", // WhatsApp number (international format)
  baristaPhone: "447000000002", // Female barista WhatsApp channel
  bossPhone: "447000000001",
  hours: "Mon-Sun: 08:00 - 22:00 (or until we get tired)",
  timezone: "Europe/Sarajevo",
  mapsUrl: "https://maps.google.com",
  currency: "KM", // Bosnian Mark
  tables: [
    { id: 'takeaway', name: { ba: 'Za ponijeti', en: 'Takeaway' } },
    { id: 'table_1', name: { ba: 'Sto 1', en: 'Table 1' } },
    { id: 'table_2', name: { ba: 'Sto 2', en: 'Table 2' } },
    { id: 'table_3', name: { ba: 'Sto 3', en: 'Table 3' } },
    { id: 'table_4', name: { ba: 'Sto 4', en: 'Table 4' } },
    { id: 'table_5', name: { ba: 'Sto 5', en: 'Table 5' } }
  ],
  baristas: [
    { name: "Amra", role: "Order Queen & Table Ninja" },
    { name: "Selma", role: "Coffee Artist & Table Ninja" }
  ],
  milkOptions: [
    { id: 'regular', name: { ba: 'Obično mlijeko', en: 'Regular Milk' } },
    { id: 'lactose_free', name: { ba: 'Bez laktoze', en: 'Lactose-free' } },
    { id: 'oatly', name: { ba: 'Zobeno (Oatly)', en: 'Oat Milk (Oatly)' } },
    { id: 'almond', name: { ba: 'Bademovo', en: 'Almond Milk' } },
    { id: 'soy', name: { ba: 'Sojino', en: 'Soy Milk' } }
  ],
  extras: [
    { id: 'extra_shot', name: { ba: 'Dupli udar (Extra Shot)', en: 'Extra Shot' }, price: 1.00 },
    { id: 'vanilla', name: { ba: 'Vanilija sirup', en: 'Vanilla Syrup' }, price: 0.50 },
    { id: 'caramel', name: { ba: 'Karamel sirup', en: 'Caramel Syrup' }, price: 0.50 }
  ],
  brandColors: {
    primary: "#1b3c33", // Deep Forest Green
    accent: "#f59e0b", // Amber-500
    bg: "#fdfbf7", // Warm Paper
  }
};

// --- MENU DATA ---
interface MenuItem {
  id: string;
  name: { ba: string; en: string };
  price: number;
  category: string;
  description?: { ba: string; en: string };
  allergens?: string[];
  hasMilkOptions?: boolean;
  hasExtras?: boolean;
  image?: string;
}

const MENU_DATA: MenuItem[] = [
  // COFFEE
  { id: 'c1', name: { ba: 'Espresso', en: 'Espresso' }, price: 3.00, category: 'Coffee', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c2', name: { ba: 'Espresso Doppio', en: 'Double Espresso' }, price: 4.00, category: 'Coffee', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c3', name: { ba: 'Americano', en: 'Americano' }, price: 4.50, category: 'Coffee', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c4', name: { ba: 'Macchiato', en: 'Macchiato' }, price: 3.50, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c5', name: { ba: 'Cortado', en: 'Cortado' }, price: 3.90, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c6', name: { ba: 'Cappuccino', en: 'Cappuccino' }, price: 4.50, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c7', name: { ba: 'Flat White', en: 'Flat White' }, price: 4.90, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c8', name: { ba: 'Caffe Latte', en: 'Caffe Latte' }, price: 4.90, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c9', name: { ba: 'Batch Brew', en: 'Batch Brew' }, price: 3.90, category: 'Coffee', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'c10', name: { ba: 'V60', en: 'V60 Pour Over' }, price: 5.60, category: 'Coffee', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },

  // ICE COFFEE
  { id: 'ic1', name: { ba: 'Ice Americano', en: 'Iced Americano' }, price: 4.80, category: 'Coffee', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'ic2', name: { ba: 'Ice Cappuccino', en: 'Iced Cappuccino' }, price: 5.80, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'ic3', name: { ba: 'Ice Latte', en: 'Iced Latte' }, price: 6.40, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'ic4', name: { ba: 'Ice Chai Latte', en: 'Iced Chai Latte' }, price: 5.40, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 'ic5', name: { ba: 'Ice Dirty Chai', en: 'Iced Dirty Chai' }, price: 6.40, category: 'Coffee', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },

  // SPECIALS
  { id: 's1', name: { ba: 'Werk Latte', en: 'Werk Latte' }, price: 6.50, category: 'Specials', hasMilkOptions: true, description: { ba: 'Specijalitet kuće sa tajnim sastojkom', en: 'Homemade specialty with secret ingredient' }, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 's2', name: { ba: 'Chai Latte', en: 'Chai Latte' }, price: 4.90, category: 'Specials', hasMilkOptions: true },
  { id: 's3', name: { ba: 'Dirty Chai', en: 'Dirty Chai' }, price: 5.90, category: 'Specials', hasMilkOptions: true, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 's4', name: { ba: 'Hot Chocolate', en: 'Hot Chocolate' }, price: 4.90, category: 'Specials', hasMilkOptions: true },
  { id: 's5', name: { ba: 'Espresso Tonic', en: 'Espresso Tonic' }, price: 6.10, category: 'Specials', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 's6', name: { ba: 'Espresso Orange', en: 'Espresso Orange' }, price: 6.10, category: 'Specials', image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 's7', name: { ba: 'Bio Matcha Latte', en: 'Organic Matcha Latte' }, price: 5.50, category: 'Specials', hasMilkOptions: true },
  { id: 's8', name: { ba: 'Iced Matcha Latte', en: 'Iced Matcha Latte' }, price: 5.80, category: 'Specials', hasMilkOptions: true, hasExtras: true },
  { id: 's9', name: { ba: 'Iced Matcha Tonic', en: 'Iced Matcha Tonic' }, price: 6.50, category: 'Specials', hasExtras: true },
  { id: 's10', name: { ba: 'Iced Matcha Orange', en: 'Iced Matcha Orange' }, price: 6.90, category: 'Specials' },
  { id: 's11', name: { ba: 'Pumpkin Spice Latte', en: 'Pumpkin Spice Latte' }, price: 6.20, category: 'Specials', hasMilkOptions: true, description: { ba: 'Sezonski favorit sa začinima', en: 'Seasonal favorite with spices' }, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },
  { id: 's12', name: { ba: 'Lavender Latte', en: 'Lavender Latte' }, price: 6.20, category: 'Specials', hasMilkOptions: true, description: { ba: 'Umirujući sirup od lavande sa espressom', en: 'Soothing lavender syrup with espresso' }, image: 'https://www.coffeewerk.at/wp-content/uploads/2025/03/7.png' },

  // REFRESHMENTS
  { 
    id: 'r1', 
    name: { ba: 'Passion Fruit Lemonade', en: 'Passion Fruit Lemonade' }, 
    price: 4.90, 
    category: 'Drinks',
    description: {
      ba: 'Pire od marakuje, narandža, menta, soda',
      en: 'Passion fruit puree, Orange, Mint, Soda'
    }
  },
  { 
    id: 'r2', 
    name: { ba: 'Ginger Lemonade', en: 'Ginger Lemonade' }, 
    price: 4.90, 
    category: 'Drinks',
    description: {
      ba: 'Sok od limuna, pire od đumbira, sirup od zove, menta',
      en: 'Lemon Juice, Ginger Puree, Edelflower Syrup, Mint'
    }
  },
  { 
    id: 'r3', 
    name: { ba: 'Fruity Iced Tea', en: 'Fruity Iced Tea' }, 
    price: 4.90, 
    category: 'Drinks',
    description: {
      ba: 'Domaći ledeni čaj, pire od jagode, menta',
      en: 'Homemade Iced Tea, Strawberry Puree, Mint'
    }
  },
  { 
    id: 'r4', 
    name: { ba: 'Cucumber Refresher', en: 'Cucumber Refresher' }, 
    price: 4.90, 
    category: 'Drinks',
    description: {
      ba: 'Krastavac, sok od limete, sirup od zove, menta',
      en: 'Cucumber, Lime Juice, Edelflower Syrup, Mint'
    }
  },
  { id: 'r5', name: { ba: 'Fritz-Kola 0.33l', en: 'Fritz-Kola 0.33l' }, price: 3.90, category: 'Drinks' },
  { id: 'r6', name: { ba: 'Charitea 0.33l', en: 'Charitea 0.33l' }, price: 3.90, category: 'Drinks' },
  { id: 'r7', name: { ba: 'Lemonaid 0.33l', en: 'Lemonaid 0.33l' }, price: 3.90, category: 'Drinks' },
  { id: 'r8', name: { ba: 'Thomas Henry Tonic', en: 'Thomas Henry Tonic' }, price: 3.90, category: 'Drinks' },
  { id: 'r9', name: { ba: 'Vöslauer 0.33l', en: 'Vöslauer Water 0.33l' }, price: 3.50, category: 'Drinks' },
  { id: 'r10', name: { ba: 'Lemon Soda 0.5l', en: 'Lemon Soda 0.5l' }, price: 3.90, category: 'Drinks' },
  { id: 'r11', name: { ba: 'Raspberry Soda 0.5l', en: 'Raspberry Soda 0.5l' }, price: 3.90, category: 'Drinks' },
  { id: 'r12', name: { ba: 'Edelflower Soda 0.5l', en: 'Elderflower Soda 0.5l' }, price: 3.90, category: 'Drinks' },
  { id: 'r13', name: { ba: 'Orange Juice 0.25l', en: 'Orange Juice 0.25l' }, price: 4.90, category: 'Drinks' },
  { id: 'r14', name: { ba: 'Apple Juice 0.25l', en: 'Apple Juice 0.25l' }, price: 4.50, category: 'Drinks' },

  // ALCOHOL
  { id: 'a1', name: { ba: 'White Wine Spritz 0.25l', en: 'White Wine Spritz 0.25l' }, price: 3.90, category: 'Alcohol' },
  { id: 'a2', name: { ba: 'Aperol Spritz 0.25l', en: 'Aperol Spritz 0.25l' }, price: 6.90, category: 'Alcohol' },
  { id: 'a3', name: { ba: 'Teranino Spritz 0.25l', en: 'Teranino Spritz 0.25l' }, price: 6.90, category: 'Alcohol' },
  { id: 'a4', name: { ba: 'Hugo 0.25l', en: 'Hugo 0.25l' }, price: 6.50, category: 'Alcohol' },
  { id: 'a5', name: { ba: 'Mionetto Prosecco 0.2l', en: 'Mionetto Prosecco 0.2l' }, price: 8.90, category: 'Alcohol' },
  { id: 'a6', name: { ba: 'Heineken 0.33l', en: 'Heineken 0.33l' }, price: 3.90, category: 'Alcohol' },
  { id: 'a7', name: { ba: 'Corona 0.33l', en: 'Corona 0.33l' }, price: 3.90, category: 'Alcohol' },
  { id: 'a8', name: { ba: 'Gin Tonic', en: 'Gin Tonic' }, price: 9.50, category: 'Alcohol', description: { ba: 'Premium Gin & Thomas Henry Tonic', en: 'Premium Gin & Thomas Henry Tonic' } },

  // FOOD
  { 
    id: 'f1', 
    name: { ba: 'Bečki doručak', en: 'Vienna Breakfast' }, 
    price: 9.90, 
    category: 'Food',
    description: {
      ba: 'Šunka, pureća salama, brie i gauda, bio-jaje, kroasan, bio zemička, puter i džem',
      en: 'Ham, turkey salami, brie & gauda, organic egg, croissant, bio roll, butter & mermalade'
    },
    allergens: ['A', 'C', 'G']
  },
  { 
    id: 'f2', 
    name: { ba: 'Avocado Toast', en: 'Avocado Toast' }, 
    price: 7.90, 
    category: 'Food',
    description: {
      ba: 'Tostirani hljeb sa svježim gvakamoleom, paradajzom i paprikom',
      en: 'Toasted bread with fresh guacamole, tomatoes and paprika'
    },
    allergens: ['A']
  },
  { 
    id: 'f3', 
    name: { ba: 'Hummus Toast', en: 'Hummus Toast' }, 
    price: 7.90, 
    category: 'Food',
    description: {
      ba: 'Tostirani hljeb sa svježim humusom, paradajzom i paprikom',
      en: 'Toasted bread with fresh hummus, tomatoes and paprika'
    },
    allergens: ['A', 'N']
  },
  { 
    id: 'f4', 
    name: { ba: 'Granola', en: 'Granola' }, 
    price: 8.90, 
    category: 'Food',
    description: {
      ba: 'Grčki jogurt, domaća granola, sos od bobičastog voća, javorov sirup i svježe voće',
      en: 'Greek yogurt, homemade granola, berry sauce, maple syrup and fresh fruit'
    },
    allergens: ['A', 'G', 'H']
  },
  { 
    id: 'f5', 
    name: { ba: 'Shakshuka', en: 'Shakshuka' }, 
    price: 11.50, 
    category: 'Food',
    description: {
      ba: 'Dva jaja u pikantnom sosu od paradajza i paprike, servirano sa hljebom',
      en: 'Two eggs in spicy tomato-paprika sauce, served with bread'
    },
    allergens: ['A', 'C']
  },
  { 
    id: 'f6', 
    name: { ba: 'Belgijski vafli', en: 'Belgian Waffles' }, 
    price: 8.50, 
    category: 'Food',
    description: {
      ba: 'Svježi vafli sa javorovim sirupom i bobičastim voćem',
      en: 'Fresh waffles with maple syrup and berries'
    },
    allergens: ['A', 'C', 'G']
  },

  // SANDWICHES
  { 
    id: 'sw1', 
    name: { ba: 'Prosciutto Sandwich', en: 'Prosciutto Sandwich' }, 
    price: 6.90, 
    category: 'Sandwiches',
    description: {
      ba: 'Pršuta, sušeni paradajz, mozzarella, pesto genovese, bosiljak, biber, maslinovo ulje',
      en: 'Prosciutto, sun dried tomatoes, mozzarella, pesto genovese, basil, pepper, olive oil'
    },
    allergens: ['A', 'G', 'H']
  },
  { 
    id: 'sw2', 
    name: { ba: 'Mortadella Sandwich', en: 'Mortadella Sandwich' }, 
    price: 6.90, 
    category: 'Sandwiches',
    description: {
      ba: 'Mortadela, krem sir sa bijelim lukom, pesto genovese, rukola, mozzarella, lješnjaci, maslinovo ulje',
      en: 'Mortadella, garlic cream cheese, pesto genovese, rocket, mozzarella, hazelnuts, olive oil'
    },
    allergens: ['A', 'G', 'H']
  },
  { 
    id: 'sw3', 
    name: { ba: 'Vegetariana Sandwich', en: 'Vegetariana Sandwich' }, 
    price: 6.90, 
    category: 'Sandwiches',
    description: {
      ba: 'Mozzarella, rukola, sušeni paradajz, pesto genovese, krem sir sa bijelim lukom',
      en: 'Mozzarella, rocket, sun dried tomatoes, pesto genovese, garlic cream cheese'
    },
    allergens: ['A', 'G', 'H']
  },
  { 
    id: 'sw4', 
    name: { ba: 'Veggie Avocado', en: 'Veggie Avocado' }, 
    price: 6.90, 
    category: 'Sandwiches',
    description: {
      ba: 'Humus od cvekle, avokado, paprika, krastavac, mrkva, miješana salata',
      en: 'Beet hummus, avocado, bell peppers, cucumbers, carrots, mix salad'
    },
    allergens: ['A', 'G']
  },
  { 
    id: 'sw5', 
    name: { ba: 'Turkey Sandwich', en: 'Turkey Sandwich' }, 
    price: 6.90, 
    category: 'Sandwiches',
    description: {
      ba: 'Pureća prsa, krem sir, mozzarella, krastavac, miješana salata',
      en: 'Turkey breast, creme cheese, mozzarella, cucumbers, mix salad'
    },
    allergens: ['A', 'N']
  },
  { 
    id: 'sw6', 
    name: { ba: 'Turkey Salami', en: 'Turkey Salami' }, 
    price: 6.90, 
    category: 'Sandwiches',
    description: {
      ba: 'Pureća salama, mozzarella, sušeni paradajz, pesto genovese, pesto od paradajza, rukola',
      en: 'Turkey salami, mozzarella, sun dried tomatoes, pesto genovese, tomato pesto, rocket salad'
    },
    allergens: ['A', 'G', 'H']
  },

  // OATS
  { 
    id: 'o1', 
    name: { ba: 'Very Berry', en: 'Very Berry' }, 
    price: 5.50, 
    category: 'Oats',
    description: {
      ba: 'Mousse od šumskog voća, orasi, chia puding',
      en: 'Wild berries mousse, walnuts, chia pudding'
    },
    allergens: ['H']
  },
  { 
    id: 'o2', 
    name: { ba: 'Cinnamon Applesauce', en: 'Cinnamon Applesauce' }, 
    price: 5.50, 
    category: 'Oats',
    description: {
      ba: 'Granola, pire od jabuke, jabuka, kokosove pahuljice, cimet, chia puding',
      en: 'Granola, apple mousse, apple, coconut flakes, cinnamon, chia pudding'
    },
    allergens: ['A', 'H']
  },
  { 
    id: 'o3', 
    name: { ba: 'Blueberry Choco', en: 'Blueberry Choco' }, 
    price: 5.50, 
    category: 'Oats',
    description: {
      ba: 'Borovnice, kakao, čokoladne mrvice, lješnjaci, chia puding',
      en: 'Blueberries, cacao, choco drops, hazelnuts, chia pudding'
    },
    allergens: ['H']
  },
  { 
    id: 'o4', 
    name: { ba: 'Pistachio Raspberry', en: 'Pistachio Raspberry' }, 
    price: 5.50, 
    category: 'Oats',
    description: {
      ba: 'Puter od pistacija, maline, chia puding od banane',
      en: 'Pistachio butter, raspberries, banana chia pudding'
    },
    allergens: ['H']
  },
  { 
    id: 'o5', 
    name: { ba: 'That\'s Bananas', en: 'That\'s Bananas' }, 
    price: 5.50, 
    category: 'Oats',
    description: {
      ba: 'Puter od kikirikija, banana, kokosove pahuljice, chia puding',
      en: 'Peanut butter, banana, coconut flakes, chia pudding'
    },
    allergens: ['E']
  },
];

const CATEGORIES = [
  { id: 'All', name: { ba: 'Sve', en: 'All' } },
  { id: 'Coffee', name: { ba: 'Kafa', en: 'Coffee' } },
  { id: 'Specials', name: { ba: 'Specijaliteti', en: 'Specials' } },
  { id: 'Drinks', name: { ba: 'Pića', en: 'Drinks' } },
  { id: 'Alcohol', name: { ba: 'Alkohol', en: 'Alcohol' } },
  { id: 'Food', name: { ba: 'Hrana', en: 'Food' } },
  { id: 'Sandwiches', name: { ba: 'Sendviči', en: 'Sandwiches' } },
  { id: 'Oats', name: { ba: 'Zob', en: 'Oats' } }
];

// --- TYPES ---
interface CartItem extends MenuItem {
  cartId: string;
  quantity: number;
  selectedMilk?: { id: string; name: { ba: string; en: string } };
  selectedExtras: { id: string; name: { ba: string; en: string }; price: number }[];
  notes?: string;
}

// --- COMPONENTS ---

const MenuItemCard = ({ item, onAdd, isDarkMode, vibe, lang }: { item: MenuItem, onAdd: (item: MenuItem) => void, key?: string, isDarkMode: boolean, vibe: string, lang: 'ba' | 'en' }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`p-0 rounded-3xl shadow-sm border flex flex-col overflow-hidden hover:shadow-md transition-all cursor-pointer group ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}
    onClick={() => onAdd(item)}
  >
    <div className="relative h-32 bg-[#1b3c33] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div className="flex flex-col items-center scale-75">
        <span className="text-white font-display text-2xl tracking-tighter">COFFEEWERK</span>
        <span className="text-white/40 text-[6px] font-bold uppercase tracking-[0.3em] -mt-1">Specialty Coffee</span>
      </div>
    </div>
    <div className="p-4 flex-1 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-1">
          <h3 className={`font-display text-sm uppercase tracking-tight transition-colors ${isDarkMode ? 'text-white' : 'text-gray-900'} ${vibe === 'classic' ? 'group-hover:text-amber-500' : 'group-hover:text-indigo-500'}`}>{item.name[lang]}</h3>
          <span className={`font-mono text-xs font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{CONFIG.currency}{item.price.toFixed(2)}</span>
        </div>
        {item.description && <p className={`text-[10px] leading-tight line-clamp-2 mb-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{item.description[lang]}</p>}
        {item.allergens && (
          <div className="flex gap-1 flex-wrap">
            {item.allergens.map(a => (
              <span key={a} className={`text-[8px] px-1.5 py-0.5 rounded uppercase tracking-wider font-bold ${isDarkMode ? 'bg-gray-800 text-gray-500' : 'bg-gray-100 text-gray-400'}`}>{a}</span>
            ))}
          </div>
        )}
      </div>
      <div className="mt-4 flex justify-end">
        <div className={`text-white p-2 rounded-full transition-colors ${vibe === 'classic' ? 'bg-amber-500 group-hover:bg-amber-600' : 'bg-indigo-600 group-hover:bg-indigo-700'}`}>
          <Plus size={14} />
        </div>
      </div>
    </div>
  </motion.div>
);

// --- LANGUAGES ---
const TRANSLATIONS = {
  ba: {
    welcome: "Dobrodošli u",
    select_table_start: "Bolan, izaberi sto da ti donesemo kafu.",
    select_table: "Izaberi sto",
    find_us: "Gdje smo mi?",
    hero_title: "Najbolja kafa u Sarajevu",
    hero_subtitle: "Naruči bolan, ne čekaj da te Amra ruži.",
    view_order: "Vidi šta si naručio",
    your_order: "Tvoja narudžba",
    cart_empty: "Prazno ti je ovo, ko moj novčanik",
    service_type: "Kako ćeš?",
    total_amount: "Koliko para?",
    send_whatsapp: "Pošalji na WhatsApp",
    choose_milk: "Koje ćeš mlijeko?",
    add_extras: "Hoćeš još šta?",
    special_instructions: "Imaš li kakvih želja?",
    add_to_order: "Ubaci u narudžbu",
    change_later: "Možeš poslije promijeniti, nije fiksno.",
    powered_by: "Sarajevo Style",
    settings: "Postavke",
    dark_mode: "Mrak",
    vibe: "Atmosfera",
    classic: "Klasika",
    modern: "Moderno",
    choose_extras: "Izaberi dodatke",
    notes_placeholder: "Alergije ili da ti ne šećerim?",
    cancel: "Odustani",
    add_to_cart: "Dodaj",
    welcome_title: "Đe si bolan!",
    select_table_msg: "Izaberi sto, nemoj stajati ko kip.",
    table: "Sto",
    order_sent_msg: "Poslano! Sad sjedi i uživaj, stiže kafa.",
    reserve_table: "Rezerviši sto",
    feedback: "Reci šefu šta te muči",
    feedback_title: "Šta kažeš na kafu?",
    reserve_title: "Rezervacija",
    reserve_msg: "Halo, čuvaj mi jedan sto, dolazim sa ekipom.",
    funny_feedback_1: "Kafa je toliko jaka da sam počeo pričati sa zidovima.",
    funny_feedback_2: "Kroasan je toliko prhak da ga skupljam po cijelom Sarajevu.",
    funny_feedback_3: "Amra me pogledala, mislim da je to ljubav.",
    funny_feedback_4: "Došao po kafu, ostao zbog priče, otišao jer nemam više para.",
    staff_title: "Naša ekipa",
    staff_desc: "Amra i Selma - one sve drže pod kontrolom dok se ja zezam.",
    whatsapp_channel: "WhatsApp Kanal",
    whatsapp_desc: "Prati šta Amra i Selma rade, direktno na WhatsApp!",
  },
  en: {
    welcome: "Welcome to",
    select_table_start: "Choose a table, don't be a stranger.",
    select_table: "Select Table",
    find_us: "Find us",
    hero_title: "Best Coffee in Sarajevo",
    hero_subtitle: "Order now, don't wait for Amra to get angry.",
    view_order: "View Order",
    your_order: "Your Order",
    cart_empty: "Empty, just like my wallet.",
    service_type: "Service Type",
    total_amount: "Total Amount",
    send_whatsapp: "Send via WhatsApp",
    choose_milk: "Choose Milk",
    add_extras: "Add Extras",
    special_instructions: "Special Instructions",
    add_to_order: "Add to Order",
    change_later: "You can change it later, no big deal.",
    powered_by: "Sarajevo Style",
    settings: "Settings",
    dark_mode: "Dark Mode",
    vibe: "Vibe",
    classic: "Classic",
    modern: "Modern",
    choose_extras: "Choose Extras",
    notes_placeholder: "Allergies or preferences?",
    cancel: "Cancel",
    add_to_cart: "Add to Cart",
    welcome_title: "Hey you!",
    select_table_msg: "Select a table, don't just stand there.",
    table: "Table",
    order_sent_msg: "Sent! Now sit back and relax, coffee is coming.",
    reserve_table: "Reserve Table",
    feedback: "Tell the Boss",
    feedback_title: "What's on your mind?",
    reserve_title: "Table Reservation",
    reserve_msg: "Hello, save me a table, I'm coming with the crew.",
    funny_feedback_1: "The coffee was so strong, I started talking to the walls.",
    funny_feedback_2: "The croissant was so flaky, I'm finding pieces all over Sarajevo.",
    funny_feedback_3: "Amra looked at me, I think it's true love.",
    funny_feedback_4: "Came for coffee, stayed for the talk, left because I'm broke.",
    staff_title: "Our Crew",
    staff_desc: "Amra and Selma - they run the show while I'm joking around.",
    whatsapp_channel: "WhatsApp Channel",
    whatsapp_desc: "Follow what Amra and Selma are up to, directly on WhatsApp!",
  }
};

export default function App() {
  const [lang, setLang] = useState<'ba' | 'en'>('ba');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [vibe, setVibe] = useState<'classic' | 'modern'>('classic');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'feedback' | 'whatsapp' | 'staff'>('home');
  const [feedbackInput, setFeedbackInput] = useState('');
  
  const t = TRANSLATIONS[lang];

  const themeClasses = useMemo(() => {
    const base = isDarkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-[#fdfbf7] text-gray-900';
    const accent = vibe === 'classic' ? 'amber' : 'indigo';
    return { base, accent };
  }, [isDarkMode, vibe]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  
  // Customization State
  const [tempMilk, setTempMilk] = useState<string>(CONFIG.milkOptions[0].id);
  const [tempExtras, setTempExtras] = useState<string[]>([]);
  const [tempNotes, setTempNotes] = useState('');

  // Load cart and check QR params
  useEffect(() => {
    const savedCart = localStorage.getItem('coffeewerk_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        // Migration check: if old format (extras are strings), clear cart
        if (parsed.length > 0 && parsed[0].selectedExtras && typeof parsed[0].selectedExtras[0] === 'string') {
          localStorage.removeItem('coffeewerk_cart');
        } else {
          setCart(parsed);
        }
      } catch (e) {
        localStorage.removeItem('coffeewerk_cart');
      }
    }
    
    // QR Parameter Support
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get('table');
    if (tableParam) {
      const foundTable = CONFIG.tables.find(t => t.id.toLowerCase().includes(tableParam.toLowerCase()) || t.name.en.toLowerCase().includes(tableParam.toLowerCase()));
      if (foundTable) {
        setSelectedTable(foundTable.id);
      }
    } else {
      const savedTable = localStorage.getItem('coffeewerk_table');
      if (savedTable) setSelectedTable(savedTable);
    }
  }, []);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('coffeewerk_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (selectedTable) localStorage.setItem('coffeewerk_table', selectedTable);
  }, [selectedTable]);

  const selectedTableObj = useMemo(() => CONFIG.tables.find(t => t.id === selectedTable), [selectedTable]);

  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'All') return MENU_DATA;
    return MENU_DATA.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const extrasPrice = item.selectedExtras.reduce((eSum, extra) => eSum + extra.price, 0);
      return sum + (item.price + extrasPrice) * item.quantity;
    }, 0);
  }, [cart]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const handleAddItem = (item: MenuItem) => {
    if (item.hasMilkOptions || item.hasExtras) {
      setCustomizingItem(item);
      setTempMilk(CONFIG.milkOptions[0].id);
      setTempExtras([]);
      setTempNotes('');
    } else {
      addToCart(item, undefined, [], '');
    }
  };

  const addToCart = (item: MenuItem, milkId?: string, extraIds: string[] = [], notes: string = '') => {
    const milk = milkId ? CONFIG.milkOptions.find(m => m.id === milkId) : undefined;
    const extras = extraIds.map(id => CONFIG.extras.find(e => e.id === id)!).filter(Boolean);
    
    const cartId = `${item.id}-${milkId || 'none'}-${extraIds.sort().join(',')}-${notes}`;
    setCart(prev => {
      const existing = prev.find(i => i.cartId === cartId);
      if (existing) {
        return prev.map(i => i.cartId === cartId ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, cartId, quantity: 1, selectedMilk: milk, selectedExtras: extras, notes }];
    });
    setCustomizingItem(null);
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const formatWhatsAppMessage = () => {
    let message = `*New Order from ${CONFIG.businessName}*\n`;
    message += `📍 ${selectedTableObj ? selectedTableObj.name[lang] : 'Not specified'}\n`;
    message += `--------------------------\n`;
    
    cart.forEach(item => {
      message += `• ${item.quantity}x ${item.name[lang]}\n`;
      if (item.selectedMilk) message += `  - ${t.choose_milk}: ${item.selectedMilk.name[lang]}\n`;
      if (item.selectedExtras.length > 0) message += `  - ${t.add_extras}: ${item.selectedExtras.map(e => e.name[lang]).join(', ')}\n`;
      if (item.notes) message += `  - ${t.special_instructions}: ${item.notes}\n`;
    });

    message += `--------------------------\n`;
    message += `*Total: ${CONFIG.currency}${cartTotal.toFixed(2)}*`;
    
    return encodeURIComponent(message);
  };

  const handleSendOrder = () => {
    if (!selectedTable) {
      alert("Please select a table or takeaway first.");
      return;
    }
    const url = `https://wa.me/${CONFIG.baristaPhone}?text=${formatWhatsAppMessage()}`;
    window.open(url, '_blank');
  };

  const handleReserveTable = () => {
    const message = encodeURIComponent(`*${t.reserve_title}*\n${t.reserve_msg}`);
    window.open(`https://wa.me/${CONFIG.bossPhone}?text=${message}`, '_blank');
  };

  const handleSendFeedback = (feedbackText: string) => {
    const message = encodeURIComponent(`*Feedback*\n${feedbackText}`);
    window.open(`https://wa.me/${CONFIG.bossPhone}?text=${message}`, '_blank');
  };

  return (
    <div className={`min-h-screen font-sans pb-24 transition-colors duration-300 ${themeClasses.base}`}>
      {/* --- HEADER --- */}
      <header className={`sticky top-0 z-30 backdrop-blur-md border-b px-4 py-4 ${isDarkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-[#1b3c33]/95 border-emerald-900/20 text-white'}`}>
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex flex-col leading-none">
              <h1 className={`text-2xl font-display uppercase tracking-tight ${isDarkMode ? 'text-white' : 'text-white'}`}>
                COFFEEWERK
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] opacity-60">Specialty Coffee</span>
                <div className="h-px w-8 bg-white/20" />
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3 text-[10px] text-white/60 font-medium uppercase tracking-wider">
              <span className="flex items-center gap-1"><Clock size={10} /> {CONFIG.hours}</span>
              <span className={`flex items-center gap-1 cursor-pointer transition-colors hover:text-amber-400`} onClick={() => window.open(CONFIG.mapsUrl)}>
                <MapPin size={10} /> {t.find_us}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-950 hover:bg-gray-900 text-yellow-400' : 'bg-white/10 hover:bg-white/20 text-white'}`}
              title={t.dark_mode}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className={`flex p-1 rounded-full text-[10px] font-bold mr-2 ${isDarkMode ? 'bg-gray-950' : 'bg-white/10'}`}>
              <button 
                onClick={() => setLang('ba')} 
                className={`px-2 py-0.5 rounded-full transition-colors ${lang === 'ba' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow-sm text-gray-900') : 'text-white/60'}`}
              >
                BA
              </button>
              <button 
                onClick={() => setLang('en')} 
                className={`px-2 py-0.5 rounded-full transition-colors ${lang === 'en' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow-sm text-gray-900') : 'text-white/60'}`}
              >
                EN
              </button>
            </div>
            
            <button 
              onClick={() => setActiveTab(activeTab === 'feedback' ? 'home' : 'feedback')}
              className={`p-2 rounded-full transition-colors ${activeTab === 'feedback' ? 'bg-amber-500 text-white' : (isDarkMode ? 'bg-gray-950 hover:bg-gray-900 text-gray-300' : 'bg-white/10 hover:bg-white/20 text-white')}`}
              title={t.feedback}
            >
              <MessageSquare size={18} />
            </button>

            <button 
              onClick={() => window.open(`https://wa.me/${CONFIG.bossPhone}`, '_blank')}
              className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-950 hover:bg-gray-900 text-green-400' : 'bg-white/10 hover:bg-white/20 text-white'}`}
              title="Boss WhatsApp"
            >
              <User size={18} />
            </button>

            <button 
              onClick={handleReserveTable}
              className={`hidden sm:flex px-3 py-1.5 rounded-full text-xs font-bold items-center gap-2 transition-colors ${isDarkMode ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}
            >
              <Calendar size={14} /> {t.reserve_table}
            </button>

            <button 
              onClick={() => setSelectedTable(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 transition-colors ${isDarkMode ? 'bg-gray-950 hover:bg-gray-900 text-white' : 'bg-white text-[#1b3c33] hover:bg-gray-100'}`}
            >
              {selectedTableObj ? (
                <><Check size={14} className="text-green-500" /> {selectedTableObj.name[lang]}</>
              ) : (
                t.select_table
              )}
            </button>
          </div>
        </div>

        {/* --- SETTINGS DROPDOWN --- */}
        <AnimatePresence>
          {isSettingsOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`absolute top-full right-4 mt-2 w-72 md:w-80 rounded-2xl shadow-2xl border p-6 z-50 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}
            >
              <div className="space-y-6">
                <div>
                  <h3 className={`font-bold mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    <Info size={16} /> {t.settings}
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{t.vibe}</span>
                      <div className={`flex p-1 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                        <button 
                          onClick={() => setVibe('classic')}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${vibe === 'classic' ? 'bg-amber-500 text-white shadow-sm' : 'text-gray-500'}`}
                        >
                          {t.classic}
                        </button>
                        <button 
                          onClick={() => setVibe('modern')}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${vibe === 'modern' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500'}`}
                        >
                          {t.modern}
                        </button>
                      </div>
                    </div>

                    <button 
                      onClick={handleReserveTable}
                      className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${vibe === 'classic' ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'} text-white shadow-lg shadow-amber-500/20`}
                    >
                      <Calendar size={14} /> {t.reserve_table}
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800/10 dark:border-gray-100/10">
                  <h3 className={`font-bold mb-3 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    <Heart size={16} /> {t.feedback_title}
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {[1, 2, 3, 4].map(num => (
                      <button
                        key={num}
                        onClick={() => handleSendFeedback(t[`funny_feedback_${num}` as keyof typeof t] as string)}
                        className={`text-left p-3 rounded-xl text-[11px] leading-tight transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-gray-300' : 'bg-gray-50 hover:bg-gray-100 text-gray-600'}`}
                      >
                        "{t[`funny_feedback_${num}` as keyof typeof t]}"
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-8">
        {/* --- LEFT COLUMN: MENU --- */}
        <div className="flex-1">
          {/* --- HERO --- */}
          <section className="mb-8 rounded-3xl overflow-hidden relative h-48 bg-[#1b3c33]">
            <img 
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80" 
              alt="Café Interior" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-[#1b3c33] to-transparent">
              <h2 className="text-white text-4xl font-display uppercase tracking-tight mb-1">{t.hero_title}</h2>
              <p className="text-emerald-100/80 text-sm font-medium tracking-wide uppercase">{t.hero_subtitle}</p>
            </div>
          </section>

          {/* --- CATEGORIES --- */}
          <div className={`sticky top-[73px] z-20 backdrop-blur-md py-4 -mx-4 px-4 mb-2 ${isDarkMode ? 'bg-gray-950/80' : 'bg-[#fdfbf7]/80'}`}>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2 rounded-full text-xs font-display uppercase tracking-wider whitespace-nowrap transition-all ${
                    selectedCategory === cat.id 
                    ? (vibe === 'classic' ? 'bg-amber-500 text-white shadow-lg scale-105' : 'bg-indigo-600 text-white shadow-lg scale-105')
                    : (isDarkMode ? 'bg-gray-900 text-gray-400 border border-gray-800 hover:border-gray-700' : 'bg-white text-gray-500 border border-gray-100 hover:border-gray-300')
                  }`}
                >
                  {cat.name[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* --- MENU GRID --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredMenu.map(item => (
                <MenuItemCard key={item.id} item={item} onAdd={handleAddItem} isDarkMode={isDarkMode} vibe={vibe} lang={lang} />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* --- RIGHT COLUMN: DESKTOP CART --- */}
        <aside className={`hidden lg:block w-80 sticky top-[97px] h-[calc(100vh-120px)] flex flex-col rounded-3xl border shadow-sm overflow-hidden ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
          <div className={`p-6 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
            <h2 className="text-xl font-black tracking-tight">{t.your_order}</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag size={40} className="mx-auto text-gray-800 mb-4 opacity-20" />
                <p className="text-gray-500 text-sm font-medium">{t.cart_empty}</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.cartId} className="flex justify-between items-start gap-3">
                  <div className="flex-1">
                    <h4 className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item.name[lang]}</h4>
                    {item.selectedMilk && <p className="text-[10px] text-gray-500 italic">{t.choose_milk}: {item.selectedMilk.name[lang]}</p>}
                    {item.selectedExtras.length > 0 && (
                      <p className="text-[10px] text-gray-500 italic">{t.add_extras}: {item.selectedExtras.map(e => e.name[lang]).join(', ')}</p>
                    )}
                  </div>
                  <div className={`flex items-center gap-2 p-1 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <button onClick={() => updateQuantity(item.cartId, -1)} className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-white'}`}>
                      <Minus size={10} />
                    </button>
                    <span className="font-mono font-bold text-xs">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.cartId, 1)} className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-white'}`}>
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className={`p-6 border-t ${isDarkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-500 text-sm font-bold">{t.total_amount}</span>
              <span className="text-xl font-black tracking-tight">{CONFIG.currency}{cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleSendOrder}
              disabled={cart.length === 0 || !selectedTable}
              className={`w-full text-white p-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-colors disabled:opacity-50 ${vibe === 'classic' ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-900/10' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-900/10'}`}
            >
              <MessageCircle size={18} />
              {t.send_whatsapp}
            </button>
          </div>
        </aside>
      </main>

      {/* --- FLOATING CONTACT BUTTON --- */}
      <button 
        onClick={() => window.open(`https://wa.me/${CONFIG.bossPhone}`)}
        className={`fixed bottom-20 lg:bottom-8 right-6 lg:right-8 z-30 p-4 rounded-full shadow-xl border hover:scale-110 transition-all ${isDarkMode ? 'bg-gray-900 border-gray-800 text-white' : 'bg-white border-gray-100 text-gray-900'}`}
        title="Contact Manager"
      >
        <MessageCircle size={24} className={vibe === 'classic' ? 'text-amber-500' : 'text-indigo-500'} />
      </button>

      {/* --- ORDER BAR (Floating) --- */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-20 lg:bottom-6 left-4 right-4 z-40 max-w-lg mx-auto"
          >
            <button 
              onClick={() => setIsCartOpen(true)}
              className={`w-full text-white p-4 rounded-2xl shadow-2xl flex justify-between items-center group overflow-hidden relative ${vibe === 'classic' ? 'bg-amber-500' : 'bg-indigo-600'}`}
            >
              <div className="flex items-center gap-4 z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${vibe === 'classic' ? 'bg-white text-amber-600' : 'bg-white text-indigo-600'}`}>
                  {cartCount}
                </div>
                <span className="font-bold tracking-tight">{t.view_order}</span>
              </div>
              <div className="flex items-center gap-2 z-10">
                <span className="font-mono font-bold text-lg">{CONFIG.currency}{cartTotal.toFixed(2)}</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </div>
              <motion.div 
                className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CART SHEET --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`fixed bottom-0 left-0 right-0 rounded-t-[32px] z-50 max-h-[90vh] overflow-hidden flex flex-col shadow-2xl ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}
            >
              <div className={`p-6 border-b flex justify-between items-center ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
                <h2 className="text-2xl font-black tracking-tight">{t.your_order}</h2>
                <button onClick={() => setIsCartOpen(false)} className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag size={48} className="mx-auto text-gray-800 mb-4 opacity-20" />
                    <p className="text-gray-500 font-medium">{t.cart_empty}</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.cartId} className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h4 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item.name[lang]}</h4>
                          <span className={`font-mono font-bold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{CONFIG.currency}{item.price.toFixed(2)}</span>
                        </div>
                        {item.selectedMilk && <p className="text-xs text-gray-500 mt-1 italic">{t.choose_milk}: {item.selectedMilk.name[lang]}</p>}
                        {item.selectedExtras.length > 0 && (
                          <p className="text-xs text-gray-500 mt-0.5 italic">{t.add_extras}: {item.selectedExtras.map(e => e.name[lang]).join(', ')}</p>
                        )}
                        {item.notes && <p className={`text-xs mt-1 font-medium ${vibe === 'classic' ? 'text-amber-500' : 'text-indigo-500'}`}>{t.special_instructions}: {item.notes}</p>}
                      </div>
                      <div className={`flex items-center gap-3 p-1 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                        <button onClick={() => updateQuantity(item.cartId, -1)} className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-white'}`}>
                          <Minus size={14} />
                        </button>
                        <span className="font-mono font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cartId, 1)} className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-white'}`}>
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}

                {/* Table Selection in Cart */}
                <div className={`pt-6 border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3 block">{t.service_type}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {CONFIG.tables.map(table => (
                      <button
                        key={table.id}
                        onClick={() => setSelectedTable(table.id)}
                        className={`p-3 rounded-xl text-sm font-bold border transition-all ${
                          selectedTable === table.id 
                          ? (vibe === 'classic' ? 'bg-amber-500 text-white border-amber-500' : 'bg-indigo-600 text-white border-indigo-600')
                          : (isDarkMode ? 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600' : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300')
                        }`}
                      >
                        {table.name[lang]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`p-6 pb-10 border-t ${isDarkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-500 font-bold">{t.total_amount}</span>
                  <span className="text-3xl font-black tracking-tight">{CONFIG.currency}{cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleSendOrder}
                  disabled={cart.length === 0 || !selectedTable}
                  className={`w-full text-white p-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95 disabled:opacity-50 disabled:grayscale disabled:shadow-none ${vibe === 'classic' ? 'bg-amber-500 shadow-amber-900/10 hover:bg-amber-600' : 'bg-indigo-600 shadow-indigo-900/10 hover:bg-indigo-700'}`}
                >
                  <MessageCircle size={24} />
                  {t.send_whatsapp}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- CUSTOMIZATION POPUP --- */}
      <AnimatePresence>
        {customizingItem && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCustomizingItem(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`fixed inset-4 m-auto max-w-md h-fit rounded-[32px] z-[70] overflow-hidden shadow-2xl flex flex-col ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}
            >
              <div className={`p-6 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-100'}`}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-black tracking-tight">{customizingItem.name[lang]}</h3>
                  <button onClick={() => setCustomizingItem(null)} className={`p-2 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                    <X size={20} />
                  </button>
                </div>
                {customizingItem.description && <p className="text-gray-500 text-sm">{customizingItem.description[lang]}</p>}
              </div>

              <div className="p-6 space-y-8 overflow-y-auto max-h-[60vh]">
                {customizingItem.hasMilkOptions && (
                  <div>
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 block">{t.choose_milk}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {CONFIG.milkOptions.map(m => (
                        <button
                          key={m.id}
                          onClick={() => setTempMilk(m.id)}
                          className={`p-3 rounded-xl text-sm font-bold border transition-all ${
                            tempMilk === m.id 
                            ? (vibe === 'classic' ? 'bg-amber-500 text-white border-amber-500' : 'bg-indigo-600 text-white border-indigo-600')
                            : (isDarkMode ? 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600' : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300')
                          }`}
                        >
                          {m.name[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {customizingItem.hasExtras && (
                  <div>
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 block">{t.add_extras}</label>
                    <div className="space-y-2">
                      {CONFIG.extras.map(e => (
                        <button
                          key={e.id}
                          onClick={() => {
                            setTempExtras(prev => 
                              prev.includes(e.id) ? prev.filter(x => x !== e.id) : [...prev, e.id]
                            );
                          }}
                          className={`w-full p-4 rounded-xl text-sm font-bold border flex justify-between items-center transition-all ${
                            tempExtras.includes(e.id) 
                            ? (vibe === 'classic' ? 'bg-amber-50 border-amber-500 text-amber-600' : 'bg-indigo-50 border-indigo-600 text-indigo-700')
                            : (isDarkMode ? 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600' : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300')
                          }`}
                        >
                          <span>{e.name[lang]}</span>
                          <span className="font-mono text-xs opacity-60">+{CONFIG.currency}{e.price.toFixed(2)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 block">{t.special_instructions}</label>
                  <textarea
                    value={tempNotes}
                    onChange={(e) => setTempNotes(e.target.value)}
                    placeholder={t.notes_placeholder}
                    className={`w-full p-4 rounded-2xl border-2 text-sm font-medium focus:outline-none transition-all min-h-[100px] resize-none ${
                      isDarkMode 
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-gray-600' 
                      : 'bg-gray-50 border-gray-100 text-gray-900 focus:border-gray-200'
                    }`}
                  />
                </div>
              </div>

              <div className={`p-6 border-t ${isDarkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
                <button 
                  onClick={() => addToCart(customizingItem, customizingItem.hasMilkOptions ? tempMilk : undefined, tempExtras, tempNotes)}
                  className={`w-full text-white p-5 rounded-2xl font-black text-lg shadow-xl transition-colors ${vibe === 'classic' ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-900/10' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-900/10'}`}
                >
                  {t.add_to_order}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- TABLE SELECTION MODAL (Initial) --- */}
      <AnimatePresence>
        {!selectedTable && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center p-8 text-center ${isDarkMode ? 'bg-gray-950' : 'bg-[#1b3c33]'}`}
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-md w-full"
            >
              <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 bg-white/10 text-white`}>
                <Coffee size={48} />
              </div>
              <h2 className="text-4xl font-display uppercase tracking-tight text-white mb-4">{t.welcome} <br/> COFFEEWERK</h2>
              <p className="text-emerald-100/60 mb-12 font-medium uppercase tracking-widest text-xs">{t.select_table_start}</p>
              
              <div className="grid grid-cols-2 gap-3 mb-10">
                {CONFIG.tables.map(table => (
                  <button
                    key={table.id}
                    onClick={() => setSelectedTable(table.id)}
                    className={`p-6 rounded-3xl border transition-all flex flex-col items-center gap-3 text-xs font-display uppercase tracking-widest ${
                      isDarkMode 
                      ? 'bg-gray-900 border-gray-800 text-gray-400 hover:bg-gray-800 hover:border-gray-700' 
                      : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    {table.id === 'takeaway' ? <ShoppingBag size={24} /> : <Utensils size={24} />}
                    {table.name[lang]}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-white/40 font-bold uppercase tracking-widest">
                <Info size={12} />
                <span>{t.change_later}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- BOTTOM NAVIGATION (Mobile) --- */}
      <nav className={`lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-lg px-6 py-3 flex justify-between items-center ${isDarkMode ? 'bg-gray-900/90 border-gray-800' : 'bg-white/90 border-gray-100'}`}>
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? (vibe === 'classic' ? 'text-amber-500' : 'text-indigo-600') : 'text-gray-400'}`}
        >
          <Coffee size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Menu</span>
        </button>
        
        <button 
          onClick={handleReserveTable}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-amber-500 transition-colors"
        >
          <Calendar size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">{t.reserve_table}</span>
        </button>

        <button 
          onClick={() => setActiveTab('feedback')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'feedback' ? (vibe === 'classic' ? 'text-amber-500' : 'text-indigo-600') : 'text-gray-400'}`}
        >
          <Heart size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Feedback</span>
        </button>

        <button 
          onClick={() => window.open(`https://wa.me/${CONFIG.bossPhone}`, '_blank')}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-green-500 transition-colors"
        >
          <MessageCircle size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Boss</span>
        </button>
      </nav>

      {/* --- FEEDBACK MODAL --- */}
      <AnimatePresence>
        {activeTab === 'feedback' && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveTab('home')}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className={`relative w-full max-w-lg rounded-[32px] border shadow-2xl p-8 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-display uppercase tracking-tight">{t.feedback_title}</h2>
                <button onClick={() => setActiveTab('home')} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                  <X size={24} />
                </button>
              </div>
              
              <textarea 
                value={feedbackInput}
                onChange={(e) => setFeedbackInput(e.target.value)}
                placeholder={t.notes_placeholder}
                className={`w-full h-32 p-4 rounded-2xl border mb-8 resize-none focus:ring-2 transition-all font-medium ${isDarkMode ? 'bg-gray-950 border-gray-800 focus:ring-amber-500 text-white' : 'bg-gray-50 border-gray-200 focus:ring-amber-500 text-gray-900'}`}
              />

              <div className="mb-8">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-4">Funny Feedback (Tap to select)</p>
                <div className="grid grid-cols-1 gap-2">
                  {[1, 2, 3, 4].map(num => (
                    <button 
                      key={num}
                      onClick={() => setFeedbackInput(t[`funny_feedback_${num}` as keyof typeof t] as string)}
                      className={`text-left p-4 rounded-2xl text-xs font-medium transition-all border ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-amber-500 text-gray-300' : 'bg-gray-50 border-gray-100 hover:border-amber-500 text-gray-600'}`}
                    >
                      "{t[`funny_feedback_${num}` as keyof typeof t]}"
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => {
                  handleSendFeedback(feedbackInput);
                  setActiveTab('home');
                }}
                disabled={!feedbackInput}
                className="w-full py-5 rounded-2xl bg-[#1b3c33] text-white font-display uppercase tracking-widest disabled:opacity-50 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-emerald-900/20"
              >
                {t.send_whatsapp}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FOOTER --- */}
      <footer className={`max-w-4xl mx-auto px-4 py-12 text-center border-t mt-12 ${isDarkMode ? 'border-gray-800' : 'border-emerald-900/10'}`}>
        <p className="text-[10px] font-display uppercase tracking-[0.2em] text-emerald-900/40 mb-2">{t.powered_by}</p>
        <p className="text-[10px] text-emerald-900/30 font-medium uppercase tracking-widest">© 2026 {CONFIG.businessName}. All rights reserved.</p>
      </footer>
    </div>
  );
}
