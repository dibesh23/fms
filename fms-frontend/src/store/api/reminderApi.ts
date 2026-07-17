import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";
import { Reminder, ReminderFormValues } from "@/types/reminder.types";
import { ApiResponse } from "@/types/shared.types";

export const reminderApi = createApi({
  reducerPath: "reminderApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Reminder"],
  refetchOnMountOrArgChange: true,
  endpoints: (builder) => ({
    listReminders: builder.query<
      ApiResponse<Reminder[]>,
      Record<string, string | number | undefined>
    >({
      query: (params) => ({ url: "/reminders", params }),
      providesTags: ["Reminder"],
    }),
    createReminder: builder.mutation<ApiResponse<Reminder>, ReminderFormValues>(
      {
        query: (data) => ({ url: "/reminders", method: "POST", data }),
        invalidatesTags: ["Reminder"],
      },
    ),
    updateReminder: builder.mutation<
      ApiResponse<Reminder>,
      { id: string; data: Partial<ReminderFormValues> }
    >({
      query: ({ id, data }) => ({
        url: `/reminders/${id}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["Reminder"],
    }),
    deleteReminder: builder.mutation<void, string>({
      query: (id) => ({ url: `/reminders/${id}`, method: "DELETE" }),
      invalidatesTags: ["Reminder"],
    }),
    completeReminder: builder.mutation<ApiResponse<Reminder>, string>({
      query: (id) => ({ url: `/reminders/${id}/complete`, method: "PATCH" }),
      invalidatesTags: ["Reminder"],
    }),
  }),
});

export const {
  useListRemindersQuery,
  useCreateReminderMutation,
  useUpdateReminderMutation,
  useDeleteReminderMutation,
  useCompleteReminderMutation,
} = reminderApi;
