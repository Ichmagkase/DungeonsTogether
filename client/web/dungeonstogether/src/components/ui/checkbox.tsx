import { cva } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Check } from "lucide-react";
import React from "react";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: { message?: string };
  variant?: "default" | "fantasy" | "error";
  inputSize?: "sm" | "md" | "lg" | null;
  // React 19 / Modern React: ref is a standard prop now
  ref?: React.Ref<HTMLInputElement>;
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const checkboxVariants = cva(
  "peer flex items-center justify-center border rounded-md transition-all shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 [&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100 [&_svg]:transition-opacity [&_svg]:duration-100",
  {
    variants: {
      variant: {
        default: "border-slate-600 bg-slate-900 text-slate-100 peer-checked:bg-slate-800",
        fantasy: "border-(--theme-hl1) bg-slate-900 text-(--theme-hl1) peer-checked:bg-(--theme-hl1)/10 peer-checked:shadow-[0_0_10px_rgba(var(--theme-hl1),0.3)]",
        error: "border-red-500",
      },
      inputSize: {
        sm: "h-4 w-4",
        md: "h-5 w-5",
        lg: "h-6 w-6",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "md",
    },
  }
);

export const Checkbox = ({
  label,
  error,
  variant,
  inputSize,
  className,
  defaultValue,
  type,
  ref,
  ...props
}: CheckboxProps) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-3 cursor-pointer group select-none">
        <div className="relative flex items-center">
          {/* Input is the 'peer' */}
          <input
            type="checkbox"
            className="peer sr-only"
            defaultValue={defaultValue}
            ref={ref}
            {...props}
          />

          {/* Box is the 'peer-checked' target */}
          <div
            className={cn(
              checkboxVariants({ variant: error ? "error" : variant, inputSize }),
              className
            )}
          >
            {/* 2. REMOVED: No special logic needed on the icon itself anymore */}
            <Check
              strokeWidth={3}
              className="w-3/4 h-3/4"
            />
          </div>
        </div>

        {label && (
          <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
            {label}
          </span>
        )}
      </label>

      {error && (
        <span className="text-xs text-red-400 px-1">
          {error.message}
        </span>
      )}
    </div>
  );
};

export default Checkbox
