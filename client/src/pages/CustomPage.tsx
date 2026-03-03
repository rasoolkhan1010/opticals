import { useState, useEffect } from "react";
import { useAdminCheck } from "@/hooks/use-admin";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { Settings, Palette, Store, Save, Loader2 } from "lucide-react";

export default function CustomPage() {
  const { data: auth, isLoading: authLoading } = useAdminCheck();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: settings, isLoading: settingsLoading } = useQuery({
    queryKey: [api.settings.get.path],
    queryFn: async () => {
      const res = await fetch(api.settings.get.path);
      return res.json();
    }
  });

  const updateSettings = useMutation({
    mutationFn: async (newSettings: any) => {
      const res = await fetch(api.settings.update.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSettings),
      });
      if (!res.ok) throw new Error("Failed to update settings");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.settings.get.path] });
      toast({ title: "Success", description: "Settings updated successfully" });
      // Update CSS variables globally
      if (settings) {
        document.documentElement.style.setProperty('--primary', settings.primaryColor);
        document.documentElement.style.setProperty('--secondary', settings.secondaryColor);
        document.documentElement.style.setProperty('--accent', settings.accentColor);
      }
    }
  });

  const [formData, setFormData] = useState({
    storeName: "",
    primaryColor: "",
    secondaryColor: "",
    accentColor: ""
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        storeName: settings.storeName,
        primaryColor: settings.primaryColor,
        secondaryColor: settings.secondaryColor,
        accentColor: settings.accentColor
      });
    }
  }, [settings]);

  useEffect(() => {
    if (!authLoading) {
      if (!auth?.authenticated || auth?.role !== 'master') {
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
    updateSettings.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-3">
          <Settings className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">White-Label Customization</h1>
            <p className="text-muted-foreground">Transform the branding and theme of your store</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" /> Store Information
              </CardTitle>
              <CardDescription>Change how your store appears to customers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="storeName">Store Name</Label>
                <Input 
                  id="storeName" 
                  value={formData.storeName}
                  onChange={(e) => setFormData(prev => ({ ...prev, storeName: e.target.value }))}
                  placeholder="e.g. Premium Vision"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" /> Theme Colors (HSL)
              </CardTitle>
              <CardDescription>Customize the primary, secondary, and accent colors. Use H S% L% format (e.g., 180 80% 25%)</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex gap-2">
                  <Input 
                    id="primaryColor" 
                    value={formData.primaryColor}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData(prev => ({ ...prev, primaryColor: val }));
                      document.documentElement.style.setProperty('--primary', val);
                    }}
                  />
                  <div 
                    className="w-10 h-10 rounded border shrink-0" 
                    style={{ backgroundColor: `hsl(${formData.primaryColor})` }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="secondaryColor">Secondary Color</Label>
                <div className="flex gap-2">
                  <Input 
                    id="secondaryColor" 
                    value={formData.secondaryColor}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData(prev => ({ ...prev, secondaryColor: val }));
                      document.documentElement.style.setProperty('--secondary', val);
                    }}
                  />
                  <div 
                    className="w-10 h-10 rounded border shrink-0" 
                    style={{ backgroundColor: `hsl(${formData.secondaryColor})` }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="accentColor">Accent Color</Label>
                <div className="flex gap-2">
                  <Input 
                    id="accentColor" 
                    value={formData.accentColor}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData(prev => ({ ...prev, accentColor: val }));
                      document.documentElement.style.setProperty('--accent', val);
                    }}
                  />
                  <div 
                    className="w-10 h-10 rounded border shrink-0" 
                    style={{ backgroundColor: `hsl(${formData.accentColor})` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" size="lg" className="w-full" disabled={updateSettings.isPending}>
            {updateSettings.isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-2" />
            )}
            Save Customizations
          </Button>
        </form>
      </div>
    </div>
  );
}
