import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";
import { Category } from "@/types/shared.types";

export const categoryApi = createApi({
  reducerPath: "categoryApi",
  baseQuery: axiosBaseQuery(),
  endpoints: (builder) => ({
    getIncomeCategories: builder.query<
      { success: boolean; data: Category[] },
      void
    >({
      query: () => ({ url: "/categories/income" }),
    }),
    getExpenseCategories: builder.query<
      { success: boolean; data: Category[] },
      void
    >({
      query: () => ({ url: "/categories/expense" }),
    }),
  }),
});

export const { useGetIncomeCategoriesQuery, useGetExpenseCategoriesQuery } =
  categoryApi;
