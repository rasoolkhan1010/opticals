import { AppLayout } from "@/components/layout/AppLayout";
import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LocateUs() {
  const openDirections = () => {
    window.open("https://www.google.com/maps/dir/?api=1&destination=17.3773,78.5085", "_blank"); // Rough coords for Malakpet
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
            <MapPin className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Locate Our Store</h1>
          <p className="text-lg text-muted-foreground">
            Conveniently located in the heart of Malakpet. Drop by for a free eye test and explore our vast collection of premium eyewear.
          </p>
        </div>

        <div className="bg-card rounded-3xl overflow-hidden border border-border shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            
            {/* Details Panel */}
            <div className="p-8 md:p-12 lg:border-r border-border bg-muted/30 flex flex-col justify-center">
              <h2 className="font-display font-bold text-3xl mb-6">Optical Care</h2>
              
              <div className="space-y-6 mb-10">
                <div>
                  <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Address</h4>
                  <p className="text-foreground text-lg">Shop No 14, Main Road<br/>Malakpet, Hyderabad<br/>Telangana 500036</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Hours</h4>
                  <p className="text-foreground text-lg">Mon-Sat: 10AM - 9PM<br/>Sun: Closed</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Landmark</h4>
                  <p className="text-foreground text-lg">Opposite Malakpet Metro Station</p>
                </div>
              </div>

              <Button onClick={openDirections} size="lg" className="w-full h-14 text-base shadow-lg shadow-primary/25 hover:shadow-xl transition-all">
                <Navigation className="w-5 h-5 mr-2" /> Get Directions
              </Button>
            </div>

            {/* Map */}
            <div className="lg:col-span-2 h-[400px] lg:h-auto min-h-[500px] relative">
              {/* Google Maps Embed iframe with Malakpet coords */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15230.136894080136!2d78.49755490000001!3d17.3773177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb984d6b3ec61b%3A0xc34a02c3cd37db38!2sMalakpet%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0" 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>
        </div>
      </div>
    </AppLayout>
  );
}
