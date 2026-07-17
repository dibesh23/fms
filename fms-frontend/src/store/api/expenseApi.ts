import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";
import { Expense, ExpenseFormValues } from "@/types/expense.types";
import { ApiResponse } from "@/types/shared.types";

export const expenseApi = createApi({
  reducerPath: "expenseApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Expense"],
  refetchOnMountOrArgChange: true,
  endpoints: (builder) => ({
    listExpense: builder.query<
      ApiResponse<Expense[]>,
      Record<string, string | number | undefined>
    >({
      query: (params) => ({ url: "/expense", params }),
      providesTags: ["Expense"],
    }),
    getExpense: builder.query<ApiResponse<Expense>, string>({
      query: (id) => ({ url: `/expense/${id}` }),
      providesTags: ["Expense"],
    }),
    createExpense: builder.mutation<ApiResponse<Expense>, ExpenseFormValues>({
      query: (data) => ({ url: "/expense", method: "POST", data }),
      invalidatesTags: ["Expense"],
    }),
    updateExpense: builder.mutation<
      ApiResponse<Expense>,
      { id: string; data: Partial<ExpenseFormValues> }
    >({
      query: ({ id, data }) => ({
        url: `/expense/${id}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["Expense"],
    }),
    deleteExpense: builder.mutation<void, string>({
      query: (id) => ({ url: `/expense/${id}`, method: "DELETE" }),
      invalidatesTags: ["Expense"],
    }),
  }),
});

export const {
  useListExpenseQuery,
  useGetExpenseQuery,
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
} = expenseApi;
