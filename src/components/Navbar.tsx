import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-card shadow-card border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="text-2xl font-bold text-primary hover:opacity-80 transition-opacity"
        >
          FoodHub
        </button>
        
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingBag className="h-6 w-6" />
          {totalItems > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent"
            >
              {totalItems}
            </Badge>
          )}
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
