import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdminLogin } from "@/hooks/use-admin";
import { useLocation } from "wouter";
import { Glasses, Lock } from "lucide-react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { mutateAsync: login, isPending } = useAdminLogin();
  const [, setLocation] = useLocation();
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await login({ username, password });
      // The session is established on the server. 
      // We need to wait for the next render cycle or force a check.
      // However, we can simply redirect based on the username entered.
      if (username === 'master') {
        window.location.href = "/custom";
      } else {
        window.location.href = "/admin";
      }
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-muted/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card p-8 rounded-3xl border border-border shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground mb-1">Admin Access</h1>
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            <Glasses className="w-4 h-4" /> Optical Care Portal
          </p>
        </div>

        {error && (
          <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm mb-6 font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input 
              id="username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-12 bg-background"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 bg-background"
            />
          </div>

          <Button type="submit" className="w-full h-12 text-base" disabled={isPending}>
            {isPending ? "Authenticating..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}
