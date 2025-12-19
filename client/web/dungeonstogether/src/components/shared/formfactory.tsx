import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input"

interface FormFactoryProps {
  config: {
    schema: any;
    fields: any[];
    submitText?: string;
  },
  onSubmit: (data: any) => void;
}

export default function FormFactory({ config, onSubmit }: FormFactoryProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(config.schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 w-full">

      { /* Loop through fields in config */}
      {config.fields.map((field) => (
        <Input
          key={field.name}
          label={field.label}
          type={field.type || "text"}
          placeholder={field.placeholder}
          variant={field.variant}
          error={errors[field.name]}
          {...register(field.name)}
        />
      ))}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold"
      >
        {isSubmitting ? "Loading..." : config.submitText || "Submit"}
      </button>
    </form>
  )
}
