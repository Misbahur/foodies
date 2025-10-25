import ayamGoreng from '@/assets/ayam-goreng.jpg';
import nasiGoreng from '@/assets/nasi-goreng.jpg';
import mieGoreng from '@/assets/mie-goreng.jpg';
import minuman from '@/assets/minuman.jpg';
import cemilan from '@/assets/cemilan.jpg';
import burger from '@/assets/burger.jpg';
import restaurant1 from '@/assets/restaurant-1.jpg';
import restaurant2 from '@/assets/restaurant-2.jpg';

export const restaurants = [
  {
    id: '1',
    name: 'Warung Bu Siti',
    image: restaurant1,
    rating: 4.8,
    deliveryTime: '20-30 min',
    category: 'Masakan Indonesia',
  },
  {
    id: '2',
    name: 'Burger Station',
    image: restaurant2,
    rating: 4.6,
    deliveryTime: '15-25 min',
    category: 'Makanan Cepat Saji',
  },
];

export const menuItems = {
  '1': [
    {
      id: '1-1',
      name: 'Ayam Goreng Kremes',
      description: 'Ayam goreng renyah dengan kremesan gurih dan sambal terasi',
      price: 25000,
      image: ayamGoreng,
      restaurantName: 'Warung Bu Siti',
    },
    {
      id: '1-2',
      name: 'Nasi Goreng Spesial',
      description: 'Nasi goreng dengan telur, ayam, dan udang segar',
      price: 20000,
      image: nasiGoreng,
      restaurantName: 'Warung Bu Siti',
    },
    {
      id: '1-3',
      name: 'Mie Goreng Jawa',
      description: 'Mie goreng dengan sayuran dan ayam, bumbu khas Jawa',
      price: 18000,
      image: mieGoreng,
      restaurantName: 'Warung Bu Siti',
    },
    {
      id: '1-4',
      name: 'Es Jeruk Segar',
      description: 'Jus jeruk segar tanpa gula tambahan',
      price: 8000,
      image: minuman,
      restaurantName: 'Warung Bu Siti',
    },
    {
      id: '1-5',
      name: 'Pisang Goreng',
      description: 'Pisang goreng renyah dengan taburan keju',
      price: 12000,
      image: cemilan,
      restaurantName: 'Warung Bu Siti',
    },
  ],
  '2': [
    {
      id: '2-1',
      name: 'Burger Beef Deluxe',
      description: 'Burger dengan daging sapi premium, keju, dan saus spesial',
      price: 35000,
      image: burger,
      restaurantName: 'Burger Station',
    },
    {
      id: '2-2',
      name: 'French Fries Large',
      description: 'Kentang goreng renyah dengan ukuran besar',
      price: 15000,
      image: cemilan,
      restaurantName: 'Burger Station',
    },
    {
      id: '2-3',
      name: 'Ice Tea',
      description: 'Es teh manis segar ukuran large',
      price: 8000,
      image: minuman,
      restaurantName: 'Burger Station',
    },
  ],
};

export const categories = [
  'Semua',
  'Ayam & Bebek',
  'Minuman',
  'Makanan Cepat Saji',
  'Cemilan',
  'Masakan Indonesia',
];
