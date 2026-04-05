import { useState, useMemo } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { Search, SlidersHorizontal, ShoppingCart } from "lucide-react";
import { useProducts } from "@/hooks/use-products";
import { useCart } from "@/store/use-cart";
import { useToast } from "@/hooks/use-toast";

export default function Shop() {
  const { data: products = [], isLoading } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");
  const addItem = useCart(state => state.addItem);
  const { toast } = useToast();

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "all" || p.category.toLowerCase() === category;
      return matchSearch && matchCategory;
    });
  }, [products, search, category]);

  const categories = ["all", ...Array.from(new Set(products.map(p => p.category.toLowerCase())))];

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault(); // Prevent navigating to product detail
    addItem(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <AppLayout>
      <div className="bg-muted/30 border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">Our Collection</h1>
          
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Categories */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={category === cat ? "default" : "outline"}
                  onClick={() => setCategory(cat)}
                  className="capitalize rounded-full"
                >
                  {cat}
                </Button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search frames, lenses..." 
                className="pl-9 rounded-full bg-background border-border focus-visible:ring-primary/20"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="bg-card rounded-3xl h-[380px] animate-pulse border border-border" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold font-display mb-2">No products found</h2>
            <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
            <Button onClick={() => { setSearch(""); setCategory("all"); }} className="mt-6" variant="outline">
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group flex flex-col h-full bg-card rounded-3xl border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 overflow-hidden">
                <div className="relative bg-white p-6 flex items-center justify-center border-b border-border/50" style={{ aspectRatio: '1/1', minHeight: '300px' }}>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="max-w-[90%] max-h-[90%] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.stock < 5 && (
                    <div className="absolute top-3 left-3 bg-destructive/10 text-destructive px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      Low Stock
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-xs text-primary font-bold uppercase tracking-wider mb-2">{product.category}</p>
                  <h3 className="font-display font-bold text-lg mb-2 text-foreground line-clamp-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">{product.description}</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <span className="font-display font-extrabold text-2xl text-foreground">₹{product.price}</span>
                    <Button 
                      size="icon" 
                      onClick={(e) => handleAddToCart(e, product)}
                      className="rounded-full w-10 h-10 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
