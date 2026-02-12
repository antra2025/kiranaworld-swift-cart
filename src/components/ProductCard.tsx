import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  unit: string;
  discount?: number;
}

const ProductCard = ({ name, price, originalPrice, image, unit, discount }: ProductCardProps) => {
  const [quantity, setQuantity] = useState(0);
  const { addToCart, removeFromCart } = useCart();

  const handleAdd = () => {
    setQuantity(1);
    addToCart();
  };
  
  const handleIncrement = () => {
    setQuantity(q => q + 1);
    addToCart();
  };
  
  const handleDecrement = () => {
    if (quantity > 0) {
      setQuantity(q => q - 1);
      removeFromCart();
    }
  };

  return (
    <div className="kirana-card p-3 flex flex-col h-full animate-fade-in">
      {/* Image Container */}
      <div className="relative aspect-square mb-3 rounded-xl overflow-hidden bg-muted/30">
        {discount && (
          <span className="deal-badge">{discount}% OFF</span>
        )}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col">
        <h3 className="font-medium text-foreground text-sm md:text-base line-clamp-2 mb-1">
          {name}
        </h3>
        <p className="text-xs text-muted-foreground mb-2">{unit}</p>
        
        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-foreground">₹{price}</span>
            {originalPrice && (
              <span className="text-xs text-muted-foreground line-through">₹{originalPrice}</span>
            )}
          </div>

          {quantity === 0 ? (
            <button
              onClick={handleAdd}
              className="flex items-center gap-1 px-3 py-1.5 border-2 border-primary text-primary rounded-lg font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <Plus className="w-4 h-4" />
              ADD
            </button>
          ) : (
            <div className="flex items-center gap-1 bg-primary rounded-lg overflow-hidden">
              <button
                onClick={handleDecrement}
                className="p-1.5 text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-2 text-sm font-bold text-primary-foreground min-w-[24px] text-center">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="p-1.5 text-primary-foreground hover:bg-primary/80 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
