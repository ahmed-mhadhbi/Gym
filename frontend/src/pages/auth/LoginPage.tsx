import React from "react";
import { motion } from "framer-motion";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("admin@gympro.com");
  const [password, setPassword] = React.useState("Password123!");
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err: any) {
      setError(err.message ?? "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card/90 shadow-soft">
          <div className="bg-slate-950 p-6 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-white/55">Premium gym app</p>
            <h1 className="mt-2 text-3xl font-semibold">Sign in to GymPro</h1>
            <p className="mt-2 text-sm text-white/65">Live crowd insight, planning, memberships, and owner decisions.</p>
          </div>
          <div className="p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-mutedForeground">Welcome back</p>
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs font-semibold text-mutedForeground">Email</label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@gym.com" required />
            </div>
            <div>
              <label className="text-xs font-semibold text-mutedForeground">Password</label>
              <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Your password" required />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Signing in..." : "Sign In"}</Button>
          </form>
          <p className="mt-6 text-sm text-mutedForeground">
            New here? <Link to="/register" className="text-primary">Create an account</Link>
          </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
