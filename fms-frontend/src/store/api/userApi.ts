import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";

interface Profile {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
  roles: string[];
}

interface ChangePasswordArgs {
  currentPassword: string;
  newPassword: string;
}

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getProfile: builder.query<{ success: boolean; data: Profile }, void>({
      query: () => ({ url: "/users/me" }),
    }),
    changePassword: builder.mutation<
      { success: boolean; data: { message: string } },
      ChangePasswordArgs
    >({
      query: (data) => ({ url: "/users/me/password", method: "PATCH", data }),
    }),
  }),
});

export const { useGetProfileQuery, useChangePasswordMutation } = userApi;
