 import { useState, useEffect } from "react";
import { useAdminCheck } from "@/hooks/use-admin";
import { useSettings, useUpdateSettings } from "@/hooks/use-settings";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Settings, Palette, Store, Save, Loader2, Clock, MapPin, Phone, Share2 } from "lucide-react";

export default function CustomPage() {
  const { data: auth, isLoading: authLoading } = useAdminCheck();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: settings, isLoading: settingsLoading } = useSettings();
  const { mutate: updateSettings, isPending } = useUpdateSettings();

  const [formData, setFormData] = useState({
    storeName: "",
    storeDescription: "",
    primaryColor: "",
    secondaryColor: "",
    accentColor: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
    email: "",
    whatsappNumber: "",
    openingHours: "",
    closingHours: "",
    closedDays: "",
    footerText: "",
    facebookUrl: "",
    instagramUrl: "",
    twitterUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        storeName: settings.storeName || "",
        storeDescription: settings.storeDescription || "",
        primaryColor: settings.primaryColor || "",
        secondaryColor: settings.secondaryColor || "",
        accentColor: settings.accentColor || "",
        address: settings.address || "",
        city: settings.city || "",
        state: settings.state || "",
        zipCode: settings.zipCode || "",
        phone: settings.phone || "",
        email: settings.email || "",
        whatsappNumber: settings.whatsappNumber || "",
        openingHours: settings.openingHours || "10:00 AM",
        closingHours: settings.closingHours || "9:00 PM",
        closedDays: settings.closedDays || "Sunday",
        footerText: settings.footerText || "",
        facebookUrl: settings.facebookUrl || "",
        instagramUrl: settings.instagramUrl || "",
        twitterUrl: settings.twitterUrl || "",
        linkedinUrl: settings.linkedinUrl || "",
        youtubeUrl: settings.youtubeUrl || "",
      });
    }
  }, [settings]);

  useEffect(() => {
    if (!authLoading) {
      if (!auth?.authenticated || auth?.role !== "master") {
        setLocation("/admin/login");
      }
    }
  }, [authLoading, auth, setLocation]);

  if (authLoading || settingsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData, {
      onSuccess: (data) => {
        toast({ title: "Success", description: "Settings updated successfully" });
        // Update CSS variables globally
        if (data) {
          document.documentElement.style.setProperty(
            "--primary",
            data.primaryColor,
          );
          document.documentElement.style.setProperty(
            "--secondary",
            data.secondaryColor,
          );
          document.documentElement.style.setProperty(
            "--accent",
            data.accentColor,
          );
        }
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to update settings",
        });
      },
    });
  };

  const handleColorChange = (key: string, val: string) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
    if (key.includes("Color")) {
      const cssVar = key.replace("Color", "").toLowerCase();
      document.documentElement.style.setProperty(`--${cssVar}`, val);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center gap-3 mb-8">
          <Settings className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">
              Website Customizer
            </h1>
            <p className="text-muted-foreground">
              No-code website builder: Customize every aspect of your optical store
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <Tabs defaultValue="brand" className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-5">
              <TabsTrigger value="brand">Brand</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="hours">Hours</TabsTrigger>
              <TabsTrigger value="social">Social</TabsTrigger>
              <TabsTrigger value="theme">Theme</TabsTrigger>
            </TabsList>

            {/* Brand Tab */}
            <TabsContent value="brand" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Store className="w-5 h-5" /> Store Information
                  </CardTitle>
                  <CardDescription>
                    Customize your store's basic information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="storeName">Store Name</Label>
                    <Input
                      id="storeName"
                      value={formData.storeName}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          storeName: e.target.value,
                        }))
                      }
                      placeholder="e.g. Optical Care"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storeDescription">Store Description</Label>
                    <Textarea
                      id="storeDescription"
                      value={formData.storeDescription}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          storeDescription: e.target.value,
                        }))
                      }
                      placeholder="Describe your store, your specialties, what makes you unique..."
                      className="min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="footerText">Footer Text</Label>
                    <Textarea
                      id="footerText"
                      value={formData.footerText}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          footerText: e.target.value,
                        }))
                      }
                      placeholder="Copyright and footer information..."
                      className="min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contact Tab */}
            <TabsContent value="contact" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" /> Location & Address
                  </CardTitle>
                  <CardDescription>
                    Update your store's location details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Street Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          address: e.target.value,
                        }))
                      }
                      placeholder="e.g. Shop No 14, Main Road"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        placeholder="e.g. Hyderabad"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={formData.state}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            state: e.target.value,
                          }))
                        }
                        placeholder="e.g. Telangana"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          zipCode: e.target.value,
                        }))
                      }
                      placeholder="e.g. 500036"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" /> Communication
                  </CardTitle>
                  <CardDescription>
                    How customers can reach you
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="e.g. +91 98765 43210"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                    <Input
                      id="whatsappNumber"
                      value={formData.whatsappNumber}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value,
                        }))
                      }
                      placeholder="e.g. 919876543210 (without + or spaces)"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="e.g. info@opticalcare.com"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Hours Tab */}
            <TabsContent value="hours" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" /> Business Hours
                  </CardTitle>
                  <CardDescription>
                    Set your store's opening and closing times
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="openingHours">Opening Time</Label>
                      <Input
                        id="openingHours"
                        value={formData.openingHours}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            openingHours: e.target.value,
                          }))
                        }
                        placeholder="e.g. 10:00 AM"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="closingHours">Closing Time</Label>
                      <Input
                        id="closingHours"
                        value={formData.closingHours}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            closingHours: e.target.value,
                          }))
                        }
                        placeholder="e.g. 9:00 PM"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="closedDays">Closed Days</Label>
                    <Input
                      id="closedDays"
                      value={formData.closedDays}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          closedDays: e.target.value,
                        }))
                      }
                      placeholder="e.g. Sunday, Monday (comma-separated)"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Social Tab */}
            <TabsContent value="social" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Share2 className="w-5 h-5" /> Social Media Links
                  </CardTitle>
                  <CardDescription>
                    Connect your social media profiles
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="facebookUrl">Facebook URL</Label>
                    <Input
                      id="facebookUrl"
                      value={formData.facebookUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          facebookUrl: e.target.value,
                        }))
                      }
                      placeholder="https://facebook.com/yourpage"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagramUrl">Instagram URL</Label>
                    <Input
                      id="instagramUrl"
                      value={formData.instagramUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          instagramUrl: e.target.value,
                        }))
                      }
                      placeholder="https://instagram.com/yourprofile"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitterUrl">Twitter/X URL</Label>
                    <Input
                      id="twitterUrl"
                      value={formData.twitterUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          twitterUrl: e.target.value,
                        }))
                      }
                      placeholder="https://twitter.com/yourhandle"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                    <Input
                      id="linkedinUrl"
                      value={formData.linkedinUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          linkedinUrl: e.target.value,
                        }))
                      }
                      placeholder="https://linkedin.com/company/yourcompany"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="youtubeUrl">YouTube URL</Label>
                    <Input
                      id="youtubeUrl"
                      value={formData.youtubeUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          youtubeUrl: e.target.value,
                        }))
                      }
                      placeholder="https://youtube.com/yourchannel"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Theme Tab */}
            <TabsContent value="theme" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5" /> Theme Colors
                  </CardTitle>
                  <CardDescription>
                    Customize colors. Use HSL format (e.g., 180 80% 25%)
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="primaryColor">Primary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="primaryColor"
                        value={formData.primaryColor}
                        onChange={(e) =>
                          handleColorChange("primaryColor", e.target.value)
                        }
                      />
                      <div
                        className="w-10 h-10 rounded border shrink-0"
                        style={{
                          backgroundColor: `hsl(${formData.primaryColor})`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondaryColor">Secondary Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="secondaryColor"
                        value={formData.secondaryColor}
                        onChange={(e) =>
                          handleColorChange("secondaryColor", e.target.value)
                        }
                      />
                      <div
                        className="w-10 h-10 rounded border shrink-0"
                        style={{
                          backgroundColor: `hsl(${formData.secondaryColor})`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accentColor">Accent Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="accentColor"
                        value={formData.accentColor}
                        onChange={(e) =>
                          handleColorChange("accentColor", e.target.value)
                        }
                      />
                      <div
                        className="w-10 h-10 rounded border shrink-0"
                        style={{
                          backgroundColor: `hsl(${formData.accentColor})`,
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isPending}
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save All Changes
          </Button>
        </form>
      </div>
    </div>
  );
}
