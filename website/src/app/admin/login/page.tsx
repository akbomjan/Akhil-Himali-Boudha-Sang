import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to the All Nepal Himalayan Buddhist Association Administration Portal.",
};

export default function AdminLoginPage() {
  return <LoginForm />;
}
