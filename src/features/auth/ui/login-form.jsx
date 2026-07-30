import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { demoCredentials } from "../../../shared/api/auth-api";
import { Button } from "../../../shared/ui/button";
import { Input } from "../../../shared/ui/field";
import { useAuth } from "../../../app/providers/auth-provider";
import { loginFormSchema } from "../model/login-form-schema";

export function LoginForm() {
  const { login, isInitializing } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }, 
  } = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: demoCredentials.email,
      password: demoCredentials.password,
    },
  });

  async function onSubmit(values) {
    try {
      await login(values);
    } catch (loginError) {
      setError("root", {
        message: loginError?.message || "Сталася помилка під час входу",
      });
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Пошта"
        hint="Використовуй демо-пошту з блоку вище"
        error={errors.email?.message} 
        {...register("email")}
      />
      <Input
        label="Пароль"
        type="password"
        error={errors.password?.message} 
        {...register("password")}
      />
      {errors.root?.message ? (
        <p className="form-error">{errors.root.message}</p>
      ) : null}
      <Button type="submit" disabled={isInitializing}>
        {isInitializing ? "Входимо..." : "Увійти в систему"}
      </Button>
    </form>
  );
}