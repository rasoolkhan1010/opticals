import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { useRoute, useLocation } from "wouter";
import { useProduct, useProducts } from "@/hooks/use-products";
import { useCart } from "@/store/use-cart";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Truck, RotateCcw, Minus, Plus, ShoppingCart, CreditCard, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id ? parseInt(params.id) : null;
  const { data: product, isLoading } = useProduct(productId);
  const { data: allProducts } = useProducts();
  
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart(state => state.addItem);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
          <div className="h-8 w-32 bg-muted rounded mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-square bg-muted rounded-3xl"></div>
            <div className="space-y-6">
              <div className="h-10 bg-muted rounded w-3/4"></div>
              <div className="h-8 bg-muted rounded w-1/4"></div>
              <div className="h-32 bg-muted rounded w-full"></div>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (!product) {
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Link href="/shop">
            <Button>Return to Shop</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  const relatedProducts = allProducts
    ?.filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4) || [];

  const handleAdd = () => {
    addItem(product, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added.`,
    });
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    setLocation("/cart");
  };

  return (
    <AppLayout>
      <div className="bg-muted/20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/shop" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="bg-white rounded-3xl p-8 border border-border flex items-center justify-center relative aspect-square shadow-sm">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-contain mix-blend-multiply"
            />
            <div className="absolute top-6 left-6 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              {product.category}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-4xl md:text-5xl font-display font-extrabold text-foreground mb-4 leading-tight">
              {product.name}
            </h1>
            <div className="text-4xl font-bold text-primary mb-6">₹{product.price}</div>
            
            <div className="prose prose-sm text-muted-foreground mb-8">
              <p className="text-base leading-relaxed">{product.description}</p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <span className="font-semibold text-foreground">Quantity</span>
                <div className="flex items-center border border-border rounded-xl bg-background">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 rounded-l-xl rounded-r-none hover:bg-muted"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <div className="w-12 text-center font-bold">{quantity}</div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="h-10 w-10 rounded-r-xl rounded-l-none hover:bg-muted"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-14 text-base border-primary/20 hover:bg-primary/5 hover:border-primary"
                  onClick={handleAdd}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart
                </Button>
                <Button 
                  size="lg" 
                  className="h-14 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                  onClick={handleBuyNow}
                >
                  <CreditCard className="w-5 h-5 mr-2" /> Buy it Now
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div className="text-sm font-semibold">1 Year Warranty</div>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <RotateCcw className="w-6 h-6 text-primary" />
                </div>
                <div className="text-sm font-semibold">7 Days Return</div>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <div className="text-sm font-semibold">Fast Delivery</div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-border">
            <h2 className="text-3xl font-display font-bold mb-8">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <Link key={p.id} href={`/product/${p.id}`} className="group">
                  <div className="bg-card rounded-2xl p-4 border border-border hover:shadow-lg transition-all">
                    <div className="aspect-square bg-white rounded-xl p-4 mb-4 flex items-center justify-center">
                      <img src={p.image} alt={p.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="font-bold text-foreground line-clamp-1 mb-1">{p.name}</h3>
                    <div className="text-primary font-bold">₹{p.price}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
