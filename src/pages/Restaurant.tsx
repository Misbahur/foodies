import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MenuItemCard from '@/components/MenuItemCard';
import { restaurants, menuItems } from '@/data/mockData';

const Restaurant = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const restaurant = restaurants.find((r) => r.id === id);
  const menu = id ? menuItems[id as keyof typeof menuItems] || [] : [];

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Restoran tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="relative h-48 md:h-64">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <Button
          variant="secondary"
          size="icon"
          className="absolute top-4 left-4 rounded-full"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-card rounded-2xl shadow-card p-6 mb-6">
          <h1 className="text-2xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-muted-foreground mb-3">{restaurant.category}</p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="font-semibold">{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Menu</h2>
          <div className="space-y-3">
            {menu.map((item) => (
              <MenuItemCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;
