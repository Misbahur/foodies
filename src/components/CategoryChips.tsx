import { Button } from '@/components/ui/button';

interface CategoryChipsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryChips = ({ categories, selectedCategory, onSelectCategory }: CategoryChipsProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelectCategory(category)}
          className="whitespace-nowrap rounded-full"
        >
          {category}
        </Button>
      ))}
    </div>
  );
};

export default CategoryChips;
