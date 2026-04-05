import { Link } from "wouter";
import { Glasses, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { useSettings } from "@/hooks/use-settings";

export function Footer() {
  const { data: settings } = useSettings();
  return (
    <footer className="bg-foreground text-background/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Glasses className="w-8 h-8 text-primary" />
              <span className="font-display font-bold text-2xl text-white tracking-tight">
                {settings?.storeName || "Optical Care"}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {settings?.storeDescription || "Premium eyewear at affordable prices. Your most trusted optical store. Your vision is our mission."}
            </p>
            <div className="flex gap-4 pt-2">
              {settings?.facebookUrl && <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-colors"><Facebook className="w-4 h-4" /></a>}
              {settings?.instagramUrl && <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-colors"><Instagram className="w-4 h-4" /></a>}
              {settings?.twitterUrl && <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-primary hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-primary transition-colors">Shop All</Link></li>
              <li><Link href="/locate" className="hover:text-primary transition-colors">Locate Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-white mb-6">Categories</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/shop?category=sunglasses" className="hover:text-primary transition-colors">Sunglasses</Link></li>
              <li><Link href="/shop?category=eyeglasses" className="hover:text-primary transition-colors">Eyeglasses</Link></li>
              <li><Link href="/shop?category=lenses" className="hover:text-primary transition-colors">Contact Lenses</Link></li>
              <li><Link href="/shop?category=accessories" className="hover:text-primary transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              {settings?.address && (
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>{settings.address}{settings.city ? `, ${settings.city}` : ""}{settings.state ? `, ${settings.state}` : ""}{settings.zipCode ? ` ${settings.zipCode}` : ""}</span>
                </li>
              )}
              {settings?.phone && (
                <li className="flex gap-3 items-center">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>{settings.phone}</span>
                </li>
              )}
              {settings?.email && (
                <li className="flex gap-3 items-center">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <span>{settings.email}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>{settings?.footerText || `© ${new Date().getFullYear()} ${settings?.storeName || "Optical Care"}. All rights reserved.`}</p>
          <div className="flex gap-6">
            <Link href="/admin" className="hover:text-white transition-colors">Admin Login</Link>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
