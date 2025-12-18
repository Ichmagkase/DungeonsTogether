import { useForm, type FieldValue, type SubmitHandler } from "react-hook-form"

export default function FormFactory(formId: string, onSubmit) {
  const { register, handleSubmit } = useForm();
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
    </form>
  )
}
