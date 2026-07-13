"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { fakeLogin } from "@/mocks/api";
import { loginFailure, loginStart, loginSuccess } from "@/store/authSlice";
import { RootState } from "@/store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

const loginSchema = z.object({
  email: z.email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const status = useSelector((state: RootState) => state.auth.status);
  const [credentialError, setCredentialError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setCredentialError("");
    dispatch(loginStart());

    try {
      const result = await fakeLogin(data.email, data.password);
      dispatch(loginSuccess(result));
      router.push("/");
    } catch {
      dispatch(loginFailure());
      setCredentialError("Invalid credentials");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-primary">
          Digital Pathshala
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            id="email"
            label="Email"
            type="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            id="password"
            label="Password"
            type="password"
            error={errors.password?.message}
            {...register("password")}
          />
          {credentialError && (
            <p className="text-sm text-danger">{credentialError}</p>
          )}
          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
