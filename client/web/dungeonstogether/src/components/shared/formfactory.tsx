import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input"

// TODO: This is a fully custom solution. Document the hell out of it.

interface FormFactoryProps {
  /* The form config */
  config: {
    /* Input validation schema */
    schema: any;
    /* Form input fields */
    fields: any[];
    /* Text displayed on the form submit button */
    submitText?: string;
  },
  /* Form callback function */
  onSubmit: (data: any) => void;
}

/**
 * Build a form from a form config
 * @param {FormFactoryProps} props - Form properties
 *
 * FormFactory maps fields in a config to individual inputs and
 * acts as centralized management for input validation using Zod and styling
 * of forms using Class Variance Authority with Tailwind. A new form can be
 * created by making a config and a schema in @/forms, then passing the config
 * to the FormFactory in the component containing the form along with a
 * callback function.
 *
 * FormFactory will not execute the callback function if input is invalid,
 * and will instead display an error next to the corresponding invalid
 * field and return.
 */
export default function FormFactory({ config, onSubmit }: FormFactoryProps) {
  const {
    register,
    /** 
     * handleSubmit wraps the onSubmit in Zod validation, 
     * throwing an error if input is invalid
     */
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    /* Input validation schema to Zod resolver */
    resolver: zodResolver(config.schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="text-white space-y-5">

      { /* Render all fields in config */}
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
        className="w-full bg-(--theme-hl1) hover:bg-(--theme-hl3) text-white font-bold"
      >
        {isSubmitting ? "Loading..." : config.submitText || "Submit"}
      </button>
    </form>
  )
}
