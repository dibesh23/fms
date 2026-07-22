"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  useGetProfileQuery,
  useChangePasswordMutation,
} from "@/store/api/userApi";
import { formatDate } from "@/utils/formatDate";

const schema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

export default function ProfilePage() {
  const { data, isLoading } = useGetProfileQuery();
  const [changePassword, { isLoading: isSaving }] = useChangePasswordMutation();
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: FormValues) => {
    setMessage(null);
    try {
      await changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      }).unwrap();
      setMessage({ type: "success", text: "Password updated successfully." });
      reset();
    } catch (err: any) {
      setMessage({
        type: "error",
        text: err?.data?.error?.message || "Failed to update password.",
      });
    }
  };

  if (isLoading) return <p className="text-sm text-gray-400">Loading...</p>;

  const profile = data?.data;
  const inputClass =
    "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F5132]";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Profile</h1>

      <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-4">
          Account Information
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Full Name</span>
            <span className="font-medium text-gray-800">
              {profile?.fullName}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Email</span>
            <span className="font-medium text-gray-800">{profile?.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Role</span>
            <span className="font-medium text-gray-800 capitalize">
              {profile?.roles.join(", ")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Member Since</span>
            <span className="font-medium text-gray-800">
              {profile?.createdAt && formatDate(profile.createdAt)}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-4">
          Change Password
        </h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className={labelClass}>Current Password</label>
            <input
              type="password"
              {...register("currentPassword")}
              className={inputClass}
            />
            {errors.currentPassword && (
              <p className="text-xs text-red-600 mt-1">
                {errors.currentPassword.message}
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>New Password</label>
            <input
              type="password"
              {...register("newPassword")}
              className={inputClass}
            />
            {errors.newPassword && (
              <p className="text-xs text-red-600 mt-1">
                {errors.newPassword.message}
              </p>
            )}
          </div>
          <div>
            <label className={labelClass}>Confirm New Password</label>
            <input
              type="password"
              {...register("confirmPassword")}
              className={inputClass}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-600 mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {message && (
            <p
              className={`text-sm ${message.type === "success" ? "text-green-600" : "text-red-600"}`}
            >
              {message.text}
            </p>
          )}

          <button
            type="submit"
            disabled={isSaving}
            className="bg-[#0F5132] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#0c3f27] disabled:opacity-50"
          >
            {isSaving ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
