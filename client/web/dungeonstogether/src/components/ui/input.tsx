import { cva } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Eye, EyeOff } from "lucide-react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  size?: number;
  error?: { message?: string };
  variant?: "default" | "fantasy" | "error";
  inputSize?: "sm" | "md" | "lg" | null;
  ref?: React.Ref<HTMLInputElement>;
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const inputVariants = cva(
  "border",
  {
    variants: {
      variant: {
        default: "bg-slate-900",
        fantasy: "border-(--theme-hl1) text-white w-full",
        error: "border-red-500"
      },
      inputSize: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg"
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export const Input = ({ label, type, error, variant, inputSize, value, size, className, ref, ...props }: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === "password";
  const inputType = isPasswordType && showPassword ? "text" : type;

  return (
    <div className="flex flex-col w-full gap-1.5">
      {label && (
        <label className="text-sm font-medium text-slate-300 px-1">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          className={cn(inputVariants({ variant: error ? "error" : variant, inputSize }), className)}
          defaultValue={value}
          size={size}
          ref={ref}
          {...props} />
        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        )}
      </div>

      {error && (
        <span className="text-xs text-red-400 mt-1 px-1">
          {error.message}
        </span>
      )}
    </div>
  );
}

