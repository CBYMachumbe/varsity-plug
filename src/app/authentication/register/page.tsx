"use client";

import { z } from "zod";
import RegistrationForm from "./registration-form";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";

const Register = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof RegistrationSchema>>({
    resolver: zodResolver(RegistrationSchema),
    mode: "all",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <div>
      <RegistrationForm form={form} />
    </div>
  );
};

export const RegistrationSchema = z
  .object({
    firstName: z.string(),
    lastName: z.string(),
    email: z
      .string()
      .email({ message: "Please provide a valid email address" }),
    password: z.string().min(6, {
      message: "Password needs to be at least 6 characters long.",
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "passwords don't match",
    path: ["confirmPassword"],
  });

export default Register;
