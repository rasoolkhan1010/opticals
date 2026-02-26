import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateMessage } from "@/hooks/use-messages";
import { useToast } from "@/hooks/use-toast";

const messageSchema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().min(10, "Phone required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message required"),
});

type MessageForm = z.infer<typeof messageSchema>;

export default function Contact() {
  const { mutateAsync: sendMessage, isPending } = useCreateMessage();
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<MessageForm>({
    resolver: zodResolver(messageSchema)
  });

  const onSubmit = async (data: MessageForm) => {
    try {
      await sendMessage(data);
      toast({ title: "Message sent!", description: "We will get back to you shortly." });
      reset();
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    }
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/919876543210?text=Hi Optical Care, I have an inquiry.", "_blank");
  };

  return (
    <AppLayout>
      {/* Hero */}
      <div className="bg-primary text-primary-foreground py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Get in Touch</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/80">
            Have questions about prescriptions, frames, or our eye testing services? We're here to help.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-card p-8 rounded-3xl border border-border shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">Visit Store</h3>
              <p className="text-muted-foreground leading-relaxed">
                Shop No 14, Main Road<br/>Malakpet, Hyderabad<br/>Telangana 500036
              </p>
            </div>

            <div className="bg-card p-8 rounded-3xl border border-border shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">Opening Hours</h3>
              <p className="text-muted-foreground leading-relaxed">
                Monday - Saturday<br/>10:00 AM - 9:00 PM<br/>
                <span className="text-primary font-semibold mt-2 block">Sunday Closed</span>
              </p>
            </div>

            <div className="bg-card p-8 rounded-3xl border border-border shadow-lg">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">Contact</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                +91 98765 43210<br/>hello@opticalcare.in
              </p>
              <Button onClick={openWhatsApp} className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white">
                <MessageSquare className="w-4 h-4 mr-2" /> Chat on WhatsApp
              </Button>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-card p-8 md:p-12 rounded-3xl border border-border shadow-lg">
              <h2 className="font-display font-bold text-3xl mb-8">Send a Message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" {...register("name")} className="bg-background h-12" />
                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" {...register("phone")} className="bg-background h-12" />
                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" {...register("email")} className="bg-background h-12" />
                  {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" {...register("message")} className="bg-background min-h-[150px] resize-none" />
                  {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
                </div>

                <Button type="submit" size="lg" disabled={isPending} className="w-full md:w-auto h-14 px-10 text-base">
                  {isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
