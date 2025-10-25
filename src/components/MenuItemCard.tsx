import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface MenuItemCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  restaurantName: string;
}

const MenuItemCard = ({
  id,
  name,
  description,
  price,
  image,
  restaurantName,
}: MenuItemCardProps) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({ id, name, price, image, restaurantName });
    toast.success(`${name} ditambahkan ke keranjang`);
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-card-hover">
      <div className="flex gap-4 p-4">
        <div className="flex-1">
          <h3 className="font-semibold text-base mb-1">{name}</h3>
          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
            {description}
          </p>
          <p className="text-primary font-bold">
            Rp {price.toLocaleString('id-ID')}
          </p>
        </div>
        <div className="relative flex flex-col items-center">
          <div className="w-24 h-24 rounded-lg overflow-hidden mb-2">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
          <Button
            size="sm"
            className="rounded-full w-8 h-8 p-0"
            onClick={handleAddToCart}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MenuItemCard;
