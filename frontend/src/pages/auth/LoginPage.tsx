import React from "react";
import { Link } from "react-router-dom";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { AuthLayout } from "../../components/layout/AuthLayout";
import { useAuth } from "../../hooks/useAuth";
import { getErrorMessage } from "../../services/api";

const demoAccounts = [
  { label: "Owner", email: "admin@gympro.com" },
  { label: "Trainer", email: "trainer@gympro.com" },
  { label: "Member", email: "client@gympro.com" }
];

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(email.trim(), password);
    } catch (caughtError: unknown) {
      setError(getErrorMessage(caughtError, "Sign in failed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const useDemoAccount = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword("Password123!");
    setError(null);
  };

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Ready to move?"
      description="Sign in to your GymPro workspace and pick up exactly where you left off."
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email" className="text-sm font-bold">Email address</label>
          <Input
            id="login-email"
            className="mt-2"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            autoComplete="email"
            placeholder="you@gym.com"
            required
          />
        </div>
        <div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="login-password" className="text-sm font-bold">Password</label>
            <span className="text-xs font-semibold text-mutedForeground">8+ characters</span>
          </div>
          <Input
            id="login-password"
            className="mt-2"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            required
          />
        </div>
        {error ? (
          <p role="alert" className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2.5 text-sm font-semibold text-rose-700 dark:text-rose-300">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Enter GymPro"}
        </Button>
      </form>

      <div className="mt-7 border-t border-border pt-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-mutedForeground">Try a demo workspace</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {demoAccounts.map((account) => (
            <button
              type="button"
              key={account.email}
              onClick={() => useDemoAccount(account.email)}
              className="min-h-11 rounded-xl border border-border bg-muted/35 px-2 text-xs font-bold transition hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {account.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-7 text-center text-sm text-mutedForeground">
        New to GymPro?{" "}
        <Link to="/register" className="font-bold text-foreground underline decoration-primary decoration-2 underline-offset-4">
          Create a member account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
