import { z } from "zod";

// Login Form input validation
export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password too short"),
});

// Login Form fields
export const LOGIN_FORM_CONFIG = {
  id: "login-form",
  schema: loginSchema,
  fields: [
    {
      name: "email",
      label: "Email",
      type: "email",
      variant: "fantasy",
      placeholder: "example@example.com",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      variant: "fantasy",
      placeholder: "********",
    },
  ],
  submitText: "Sign In"
};


// Sign up Form input validation
export const signUpSchema = z.object({
  email: z.email("Invalid email address")
});


// Sing up Form fields
export const SIGN_UP_FORM_CONFIG = {
  id: "sign-up-form",
  schema: signUpSchema,
  fields: [
    {
      name: "email",
      label: "Enter Email",
      type: "email",
      variant: "fantasy",
      placeholder: "me@example.com"
    }
  ],
  submitText: "Verify email"
};

// Finish sign up form input validation
export const finishSignupSchema = z.object({
  displayName: z.string(),
  password: z.string(),
  confirmPassword: z.string()
})
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"]
  });

// Sign up form fields
export const FINISH_SIGN_UP_FORM_CONFIG = {
  id: "finish-sign-up-form",
  schema: finishSignupSchema,
  fields: [
    {
      name: "displayName",
      label: "Display name",
      type: "text",
      variant: "fantasy",
      placeholder: "TheSpoonKnight",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      variant: "fantasy",
      placeholder: "********"
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      type: "password",
      variant: "fantasy",
      placeholder: "********"
    },
  ],
  submitText: "Create Account"
};

// Forgot password form validation schema
export const forgotPasswordSchema = z.object({
  email: z.email("invalid email address"),
})

// Forgot password form fields
export const FORGOT_PASSWORD_FORM_CONFIG = {
  id: "forgot-password-form",
  schema: forgotPasswordSchema,
  fields: [
    {
      name: "email",
      label: "Email",
      type: "email",
      variant: "fantasy",
      placeholder: "me@example.com"
    }
  ],
  submitText: "Send Password Reset"
}

// Reset password form validation schema
export const resetPasswordSchema = z.object({
  password: z.string(),
  confirmPassword: z.string()
})

// Reset password form fields
export const RESET_PASSWORD_FORM_CONFIG = {
  id: "reset-password-form",
  schema: resetPasswordSchema,
  fields: [
    {
      name: "password",
      label: "New password",
      type: "password",
      variant: "fantasy",
      placeholder: "********"
    },
    {
      name: "confirmPassword",
      label: "Confirm new password",
      type: "password",
      variant: "fantasy",
      placeholder: "********"
    }
  ]
}
