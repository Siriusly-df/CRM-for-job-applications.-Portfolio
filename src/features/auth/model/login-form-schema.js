import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.string().email("Введіть коректну пошту"),
  password: z
    .string()
    .min(1, "Введіть пароль")
    .min(6, "Пароль повинен містити щонайменше 6 символів"),
});

