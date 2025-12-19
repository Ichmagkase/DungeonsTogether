import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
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
        fantasy: "border-amber-700",
        error: "border-red-500"
      },
      inputSize: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg"
      }
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export const Input = ({ label, error, variant, inputSize, className, ref, ...props }: InputProps) => {
  return (
    <div className="flex flex-col w-full gap-1.5">
      {label && (
        <label className="text-sm font-medium text-slate-300 px-1">
          {label}
        </label>
      )}

      <input
        ref={ref}
        className={cn(inputVariants({ variant: error ? "error" : variant, inputSize }), className)}
        {...props}
      />

      {error && (
        <span className="text-xs text-red-400 mt-1 px-1">
          {error.message}
        </span>
      )}
    </div>
  );
}

