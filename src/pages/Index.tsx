import { useState } from 'react';
import RestaurantCard from '@/components/RestaurantCard';
import CategoryChips from '@/components/CategoryChips';
import { restaurants, categories } from '@/data/mockData';

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredRestaurants = restaurants.filter((restaurant) => {
    if (selectedCategory === 'Semua') return true;
    return restaurant.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            Pesan Makanan <span className="text-primary">Favoritmu</span>
          </h1>
          <p className="text-muted-foreground">
            Dari restoran terdekat, langsung ke tempatmu
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Kategori</h2>
          <CategoryChips
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Restoran</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} {...restaurant} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
