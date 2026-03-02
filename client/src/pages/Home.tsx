import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Eye, Sparkles, MapPin } from "lucide-react";
import { useProducts } from "@/hooks/use-products";
import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const featuredProducts = products?.slice(0, 4) || [];

  const { data: settings } = useQuery({
    queryKey: [api.settings.get.path],
    queryFn: async () => {
      const res = await fetch(api.settings.get.path);
      return res.json();
    }
  });

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative bg-muted overflow-hidden">
        {/* Unsplash beautiful model wearing glasses */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1577803645773-f96470509666?w=1920&h=1080&fit=crop" 
            alt="Person wearing stylish glasses" 
            className="w-full h-full object-cover object-[70%_30%] opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-24 pb-32 md:pt-32 md:pb-48">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
              <Sparkles className="w-4 h-4" />
              <span>New Summer Collection 2024</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-foreground leading-[1.1] mb-6">
              {settings?.storeName ? `Welcome to ${settings.storeName}` : "See the world in"} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-500">
                perfect clarity.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              Premium eyewear at affordable prices. {settings?.storeName || "Malakpet's"} most trusted optical store for prescription glasses, sunglasses, and contact lenses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base shadow-lg shadow-primary/25 hover:shadow-xl transition-all">
                  Shop Collection <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/locate">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-white/50 backdrop-blur-sm hover:bg-white/80 border-border/50">
                  <MapPin className="ml-2 w-5 h-5 text-primary" /> Visit Store
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: ShieldCheck, title: "100% Authentic Brands", desc: "We only sell genuine products from top global eyewear brands." },
              { icon: Eye, title: "Free Eye Testing", desc: "Visit our Malakpet store for a complimentary computerized eye test." },
              { icon: Sparkles, title: "Premium Quality", desc: "High-quality lenses with anti-glare and blue-cut technology." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-muted/30 border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Trending Now</h2>
              <p className="text-muted-foreground max-w-2xl">Discover our handpicked selection of this season's most popular frames.</p>
            </div>
            <Link href="/shop">
              <Button variant="ghost" className="hidden md:flex text-primary hover:bg-primary/10">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-card rounded-3xl h-[400px] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`} className="group">
                  <div className="bg-card rounded-3xl p-4 border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                    <div className="relative aspect-square mb-4 rounded-2xl overflow-hidden bg-muted flex items-center justify-center p-6">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-foreground">
                        {product.category}
                      </div>
                    </div>
                    <div className="px-2 pb-2">
                      <h3 className="font-display font-bold text-lg mb-1 truncate">{product.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1 mb-4">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xl text-primary">₹{product.price}</span>
                        <div className="w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/shop">
              <Button variant="outline" className="w-full">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
