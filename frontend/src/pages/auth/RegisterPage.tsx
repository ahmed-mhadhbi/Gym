import React from "react";
import { motion } from "framer-motion";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "CLIENT"
  });
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await register(form);
      navigate("/");
    } catch (err: any) {
      setError(err.message ?? "Registration failed");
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
            <p className="text-xs uppercase tracking-[0.3em] text-white/55">Get started</p>
            <h1 className="mt-2 text-3xl font-semibold">Create your GymPro account</h1>
          </div>
          <form className="space-y-4 p-6 sm:p-8" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs font-semibold text-mutedForeground">Full name</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" required />
            </div>
            <div>
              <label className="text-xs font-semibold text-mutedForeground">Email</label>
              <Input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                type="email"
                placeholder="you@gym.com"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-mutedForeground">Password</label>
              <Input
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                type="password"
                placeholder="At least 8 characters"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-mutedForeground">Phone</label>
              <Input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 555 123 4567"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-mutedForeground">Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
              >
                <option value="CLIENT">Client</option>
                <option value="TRAINER">Trainer</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Creating..." : "Create Account"}</Button>
          <p className="pt-2 text-sm text-mutedForeground">
            Already have an account? <Link to="/login" className="text-primary">Sign in</Link>
          </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
