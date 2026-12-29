import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/admin/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "danger-ghost" | "gold";
export type ButtonSize = "sm" | "md" | "icon" | "icon-sm";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-admin-purple text-admin-surface hover:bg-admin-purple-strong",
  secondary: "border border-admin-line bg-admin-surface text-admin-ink hover:border-admin-purple/40 hover:bg-admin-subtle",
  ghost: "text-admin-ink hover:bg-admin-subtle",
  danger: "bg-admin-danger text-admin-surface hover:bg-[#94201a]",
  "danger-ghost": "text-admin-danger hover:bg-admin-danger-soft",
  gold: "bg-admin-gold text-admin-ink hover:bg-[#c29a26]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 gap-1.5 px-3 text-[13px]",
  md: "h-10 gap-2 px-4 text-sm",
  icon: "size-9",
  "icon-sm": "size-8",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex shrink-0 items-center justify-center rounded-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: "default" | "danger";
}

export function IconButton({ label, tone = "default", className, type = "button", children, ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-lg text-admin-muted transition-colors disabled:cursor-not-allowed disabled:opacity-35",
        tone === "danger" ? "hover:bg-admin-danger-soft hover:text-admin-danger" : "hover:bg-admin-subtle hover:text-admin-ink",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
