import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import teamRocketLogo from "@/assets/team-rocket-logo.png"; // Import your logo

export default function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (username === "admin" && password === "admin") {
      onLogin();
    } else {
      setError("Invalid username or password.");
      setTimeout(() => setError(""), 3000); // Clear error after 3 seconds
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 animate-fade-in">
      <Card className="w-full max-w-lg card-glow animate-slide-up">
        <CardHeader className="text-center">
          
          <CardTitle className="text-3xl font-bold tracking-wider text-primary">
            RawkEye
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your credentials to access the monitoring dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Input
                id="username"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="py-6 text-base"
                autoComplete="username"
              />
            </div>
            <div className="space-y-2">
              <Input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="py-6 text-base"
                autoComplete="current-password"
              />
            </div>
            {error && (
              <p className="text-sm text-center text-destructive animate-fade-in">
                {error}
              </p>
            )}
            <Button
              type="submit"
              className="w-full py-6 text-lg font-semibold tracking-wider transition-all animate-pulse-glow hover:shadow-lg hover:shadow-primary/50"
            >
              Secure Login
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col items-center justify-center pt-6 border-t border-border/20">
          <p className="mb-2 text-sm text-muted-foreground">Made By</p>
          <img
            src={teamRocketLogo}
            alt="Team Rocket Logo"
            className="h-10 w-auto"
          />
        </CardFooter>
      </Card>
    </div>
  );
}