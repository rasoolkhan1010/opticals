import { AppLayout } from "@/components/layout/AppLayout";
import { useCart } from "@/store/use-cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Minus, Plus, ArrowRight, CheckCircle2, ShoppingCart, MessageSquare } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { useSettings } from "@/hooks/use-settings";

const checkoutSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone number required"),
  address: z.string().min(10, "Complete delivery address required"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function Cart() {
  const { items, updateQuantity, removeItem, cartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [success, setSuccess] = useState(false);

  const { data: settings } = useSettings();

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema)
  });

  const onSubmit = async (data: CheckoutForm) => {
    if (items.length === 0) return;

    try {
      // Prepare WhatsApp message
      let message = `*Order Request from ${data.name}*\n\n`;
      message += `📦 *Products:*\n`;
      
      items.forEach((item) => {
        message += `• ${item.name}\n`;
        message += `  Qty: ${item.quantity} × ₹${item.price} = ₹${item.price * item.quantity}\n`;
      });

      message += `\n💰 *Total Amount:* ₹${cartTotal()}\n`;
      message += `\n👤 *Customer Details:*\n`;
      message += `Name: ${data.name}\n`;
      message += `Phone: ${data.phone}\n`;
      message += `Email: ${data.email}\n`;
      message += `Address: ${data.address}\n`;
      message += `\n📍 *Store Name:* ${settings?.storeName || 'Optical Care'}\n`;

      const whatsappNumber = settings?.whatsappNumber || "919876543210";
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // Open WhatsApp
      window.open(whatsappUrl, "_blank");

      // Clear cart and show success
      clearCart();
      setSuccess(true);
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: err.message || "Failed to process order",
      });
    }
  };

  if (success) {
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-display font-bold mb-4">Order Request Sent!</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Your order has been sent to our WhatsApp. We'll confirm the order details and delivery within a few minutes.
          </p>
          <Link href="/shop">
            <Button size="lg" className="h-14 px-8 text-base">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="bg-muted/20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold">Shopping Cart</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-3xl border border-border shadow-sm">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold font-display mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">Looks like you haven't added any products yet.</p>
            <Link href="/shop">
              <Button size="lg" className="h-12 px-8">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-6 bg-card p-4 sm:p-6 rounded-2xl border border-border shadow-sm">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-xl p-2 border border-border/50 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">{item.category}</div>
                        <Link href={`/product/${item.id}`} className="font-display font-bold text-lg hover:text-primary transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mt-2 -mr-2"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                    
                    <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
                      <div className="flex items-center border border-border rounded-lg bg-background">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 rounded-l-lg rounded-r-none"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <div className="w-10 text-center font-semibold text-sm">{item.quantity}</div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 1))}
                          className="h-8 w-8 rounded-r-lg rounded-l-none"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="font-bold text-xl">₹{item.price * item.quantity}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout Form */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="bg-card rounded-3xl border border-border p-6 sm:p-8 shadow-lg sticky top-28">
                <h3 className="font-display font-bold text-2xl mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-8 pb-8 border-b border-border">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="font-semibold text-foreground">₹{cartTotal()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-border">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-display font-extrabold text-3xl text-primary">₹{cartTotal()}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <h4 className="font-semibold text-lg mb-4">Your Details</h4>
                  
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" {...register("name")} className="bg-background" />
                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" {...register("email")} className="bg-background" />
                    {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" {...register("phone")} className="bg-background" />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="address">Complete Address</Label>
                    <Input id="address" {...register("address")} className="bg-background" />
                    {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full h-14 mt-4 text-lg bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg shadow-green-500/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Order on WhatsApp
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
