import React from "react";
import { Link } from "react-router-dom";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { AuthLayout } from "../../components/layout/AuthLayout";
import { useAuth } from "../../hooks/useAuth";
import { getErrorMessage } from "../../services/api";

const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const [form, setForm] = React.useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await register({ ...form, email: form.email.trim() });
    } catch (caughtError: unknown) {
      setError(getErrorMessage(caughtError, "Registration failed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Member sign-up"
      title="Start your strongest chapter."
      description="Create your secure member account. Coach and owner access is assigned by your gym administrator."
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="register-name" className="text-sm font-bold">Full name</label>
          <Input
            id="register-name"
            className="mt-2"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            autoComplete="name"
            placeholder="Your full name"
            minLength={2}
            required
          />
        </div>
        <div>
          <label htmlFor="register-email" className="text-sm font-bold">Email address</label>
          <Input
            id="register-email"
            className="mt-2"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            type="email"
            autoComplete="email"
            placeholder="you@gym.com"
            required
          />
        </div>
        <div>
          <label htmlFor="register-password" className="text-sm font-bold">Password</label>
          <Input
            id="register-password"
            className="mt-2"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            minLength={8}
            required
          />
        </div>
        <div>
          <label htmlFor="register-phone" className="text-sm font-bold">Phone <span className="font-medium text-mutedForeground">(optional)</span></label>
          <Input
            id="register-phone"
            className="mt-2"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            type="tel"
            autoComplete="tel"
            placeholder="+216 00 000 000"
          />
        </div>
        {error ? (
          <p role="alert" className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2.5 text-sm font-semibold text-rose-700 dark:text-rose-300">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account…" : "Create member account"}
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-mutedForeground">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-foreground underline decoration-primary decoration-2 underline-offset-4">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
