import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";
import { Income, IncomeFormValues } from "@/types/income.types";
import { ApiResponse } from "@/types/shared.types";

export const incomeApi = createApi({
  reducerPath: "incomeApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Income"],
  refetchOnMountOrArgChange: true,
  endpoints: (builder) => ({
    listIncome: builder.query<
      ApiResponse<Income[]>,
      Record<string, string | number | undefined>
    >({
      query: (params) => ({ url: "/income", params }),
      providesTags: ["Income"],
    }),
    getIncome: builder.query<ApiResponse<Income>, string>({
      query: (id) => ({ url: `/income/${id}` }),
      providesTags: ["Income"],
    }),
    createIncome: builder.mutation<ApiResponse<Income>, IncomeFormValues>({
      query: (data) => ({ url: "/income", method: "POST", data }),
      invalidatesTags: ["Income"],
    }),
    updateIncome: builder.mutation<
      ApiResponse<Income>,
      { id: string; data: Partial<IncomeFormValues> }
    >({
      query: ({ id, data }) => ({
        url: `/income/${id}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["Income"],
    }),
    deleteIncome: builder.mutation<void, string>({
      query: (id) => ({ url: `/income/${id}`, method: "DELETE" }),
      invalidatesTags: ["Income"],
    }),
  }),
});

export const {
  useListIncomeQuery,
  useGetIncomeQuery,
  useCreateIncomeMutation,
  useUpdateIncomeMutation,
  useDeleteIncomeMutation,
} = incomeApi;
