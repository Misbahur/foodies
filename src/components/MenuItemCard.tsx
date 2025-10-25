import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';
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
  const { addItem, items, updateQuantity } = useCart();

  const cartItem = items.find((item) => item.id === id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addItem({ id, name, price, image, restaurantName });
    toast.success(`${name} ditambahkan ke keranjang`);
  };

  const handleIncrease = () => {
    if (quantity === 0) {
      handleAddToCart();
    } else {
      updateQuantity(id, quantity + 1);
    }
  };

  const handleDecrease = () => {
    updateQuantity(id, quantity - 1);
    if (quantity === 1) {
      toast.info(`${name} dihapus dari keranjang`);
    }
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
          {quantity === 0 ? (
            <Button
              size="sm"
              className="rounded-full w-8 h-8 p-0"
              onClick={handleIncrease}
            >
              <Plus className="h-4 w-4" />
            </Button>
          ) : (
            <div className="flex items-center gap-2 bg-background border border-border rounded-full px-2 py-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-full hover:bg-accent"
                onClick={handleDecrease}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="text-sm font-semibold min-w-[1.5rem] text-center">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-full hover:bg-accent"
                onClick={handleIncrease}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default MenuItemCard;
