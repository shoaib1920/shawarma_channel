import { MenuItem, Deal, Review } from './types';

export const WHATSAPP_NUMBER = "923004809745";
export const PHONE_NUMBER = "+92 300 4809745";
export const ADDRESS = "Main Mohlanwal Road, near Rainbow Cash & Carry, Pasco Society, Lahore, Pakistan";
export const OPENING_HOURS = "Opens Daily at 3 PM";

export const DEALS: Deal[] = [
  {
    id: 'deal-1',
    title: 'Zinger Party Pack',
    includes: ['1 Zinger Burger', '1 Zinger Paratha Roll', '1 Zinger Shawarma', 'Garlic Mayo Dip', 'Fries'],
    price: 1200,
    badge: 'POPULAR'
  },
  {
    id: 'deal-2',
    title: 'Quesadilla Combo',
    includes: ['2 Chicken Quesadillas', 'Masala Fries (Large)', 'Garlic Mayo Dip', 'Cold Drink'],
    price: 1350
  },
  {
    id: 'deal-3',
    title: 'Shawarma Bundle',
    includes: ['1 Zinger Shawarma', '1 Zinger Paratha Roll', 'Plain Fries', 'Ketchup Dip'],
    price: 800
  },
  {
    id: 'deal-4',
    title: 'Mighty Zinger Deal',
    includes: ['1 Mighty Zinger Burger', 'Masala Fries (Large)', 'Garlic Mayo Dip', '2 Cold Drinks'],
    price: 1100
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'q1',
    name: 'Chicken Quesadilla',
    description: 'Grilled chicken, cheese & warm spices in a crisp tortilla.',
    price: 550,
    category: 'Quesadillas',
    image: 'https://www.dontgobaconmyheart.co.uk/wp-content/uploads/2019/07/ground-beef-quesadillas-2.jpg'
  },
  {
    id: 'z1',
    name: 'Zinger Burger',
    description: 'Crispy zinger fillet, lettuce, and creamy sauce.',
    price: 350,
    category: 'Zinger',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'z2',
    name: 'Zinger Paratha Roll',
    description: 'Best-selling paratha roll with zinger, onions, and mayo.',
    price: 250,
    category: 'Zinger',
    isBestseller: true,
    image: 'https://digidukaan.s3.ap-south-1.amazonaws.com/947418504301329945.jpg'
  },
  {
    id: 'z3',
    name: 'Zinger Shawarma',
    description: 'Soft wrap filled with tender zinger, salad, and garlic sauce.',
    price: 250,
    category: 'Zinger',
    image: 'https://i.ytimg.com/vi/x4DZVIZI2I8/maxresdefault.jpg'
  },
  {
    id: 'z4',
    name: 'Mighty Zinger Burger',
    description: 'Extra-large zinger burger stacked with cheese and sauce.',
    price: 550,
    category: 'Zinger',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'f1',
    name: 'Plain Fries',
    description: 'Crispy golden fries served hot.',
    price: 200,
    category: 'Fries',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi0KO8uz6QJvyzsjQl608QpSjzNRdbNSGr3g&s'
  },
  {
    id: 'f2',
    name: 'Masala Fries',
    description: 'Fries tossed in zesty house masala.',
    price: 250,
    category: 'Fries',
    image: 'https://limethyme.com/wp-content/uploads/2021/10/Masala-fries-2.jpg'
  },
  {
    id: 'd1',
    name: 'Mayo Dip',
    description: 'Creamy mayo dip for fries and rolls.',
    price: 50,
    category: 'Add Dips',
    image: 'https://www.egginfo.co.uk/sites/default/files/styles/amp_1200x1200_1_1/public/2023/03/3-Mayo-Dips-eggs-LOGO.jpg?h=8e4b2ec6&itok=S7RFdqmg'
  },
  {
    id: 'd2',
    name: 'Ketchup',
    description: 'Classic ketchup dip to pair with fries.',
    price: 50,
    category: 'Add Dips',
    image: 'https://hamariweb.com/recipes/images/recipeimages/836.jpg'
  },
  {
    id: 'e1',
    name: 'Bread',
    description: 'Fresh bread to accompany your shawarma.',
    price: 40,
    category: 'Extras',
    image: 'https://cdn.loveandlemons.com/wp-content/uploads/2020/05/pita.jpg'
  },
  {
    id: 'e2',
    name: 'Paratha',
    description: 'Soft, flaky paratha served hot.',
    price: 40,
    category: 'Extras',
    image: 'https://i.ytimg.com/vi/nMuvAuMI7bk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCUwWvnHkbb_ISBPzf3-vAp8NhOUg'
  },
];

export const REVIEWS: Review[] = [
  { id: 'rev1', name: 'Ayesha R.', area: 'Model Town', rating: 5, text: 'The Zinger Paratha Roll is unbelievable. Fresh, hot, and packed with flavor. Best shawarma spot in Lahore!' },
  { id: 'rev2', name: 'Hamza K.', area: 'DHA Phase 1', rating: 5, text: 'Quick service, great taste. I ordered a Zinger Shawarma and fries and it arrived perfectly on time.' },
  { id: 'rev3', name: 'Sana B.', area: 'Johar Town', rating: 5, text: 'Perfect for a fast dinner. The quesadilla is crispy and the garlic mayo dip is addictive.' },
];
