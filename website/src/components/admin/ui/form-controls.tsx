import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/admin/cn";

const baseField =
  "w-full rounded-lg border border-admin-line bg-admin-surface text-sm text-admin-ink transition-colors placeholder:text-admin-muted/70 focus:border-admin-purple focus:outline-none focus:ring-2 focus:ring-admin-purple/20 disabled:cursor-not-allowed disabled:bg-admin-subtle";

export const inputClassName = cn(baseField, "h-10 px-3");
export const textareaClassName = cn(baseField, "min-h-24 px-3 py-2.5 leading-relaxed");
export const selectClassName = cn(baseField, "h-10 appearance-none truncate pl-3 pr-9");

export function Field({
  id,
  label,
  required = false,
  optional = false,
  hint,
  error,
  children,
  className,
  labelAside,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: ReactNode;
  error?: string | null;
  children: ReactNode;
  className?: string;
  labelAside?: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13px] font-semibold text-admin-ink">
          {label}
          {required ? (
            <span aria-hidden="true" className="ml-0.5 text-admin-orange">
              *
            </span>
          ) : null}
          {optional ? <span className="ml-1 text-xs font-normal text-admin-muted">(optional)</span> : null}
        </label>
        {labelAside}
      </div>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium leading-5 text-admin-danger">
          {error}
        </p>
      ) : hint ? (
        <div className="text-xs leading-5 text-admin-muted">{hint}</div>
      ) : null}
    </div>
  );
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClassName, className)} {...props} />;
}

export function TextArea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(textareaClassName, className)} {...props} />;
}

export function SelectInput({
  className,
  wrapperClassName,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { wrapperClassName?: string }) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <select className={cn(selectClassName, className)} {...props}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-admin-muted"
      />
    </div>
  );
}

export function Toggle({
  id,
  checked,
  onChange,
  label,
  description,
  className,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <label htmlFor={id} className="block cursor-pointer text-[13px] font-semibold text-admin-ink">
          {label}
        </label>
        {description ? <p className="mt-0.5 text-xs leading-5 text-admin-muted">{description}</p> : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors",
          checked ? "border-admin-purple bg-admin-purple" : "border-admin-line bg-[#d8d5de]",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-4 rounded-full bg-admin-surface shadow-sm transition-transform",
            checked ? "translate-x-[23px]" : "translate-x-[3px]",
          )}
        />
      </button>
    </div>
  );
}

export function CharacterCount({ value, limit }: { value: number; limit: number }) {
  const over = value > limit;
  return (
    <span className={cn("text-xs font-medium tabular-nums", over ? "text-admin-orange-deep" : "text-admin-muted")}>
      {value}/{limit}
    </span>
  );
}
