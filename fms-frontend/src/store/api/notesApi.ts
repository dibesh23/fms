import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";
import { Note, NoteFormValues } from "@/types/notes.types";
import { ApiResponse } from "@/types/shared.types";

export const noteApi = createApi({
  reducerPath: "noteApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Note"],
  refetchOnMountOrArgChange: true,
  endpoints: (builder) => ({
    listNotes: builder.query<
      ApiResponse<Note[]>,
      Record<string, string | number | undefined>
    >({
      query: (params) => ({ url: "/notes", params }),
      providesTags: ["Note"],
    }),
    createNote: builder.mutation<ApiResponse<Note>, NoteFormValues>({
      query: (data) => ({ url: "/notes", method: "POST", data }),
      invalidatesTags: ["Note"],
    }),
    updateNote: builder.mutation<
      ApiResponse<Note>,
      { id: string; data: Partial<NoteFormValues> }
    >({
      query: ({ id, data }) => ({ url: `/notes/${id}`, method: "PATCH", data }),
      invalidatesTags: ["Note"],
    }),
    deleteNote: builder.mutation<void, string>({
      query: (id) => ({ url: `/notes/${id}`, method: "DELETE" }),
      invalidatesTags: ["Note"],
    }),
    togglePin: builder.mutation<
      ApiResponse<Note>,
      { id: string; isPinned: boolean }
    >({
      query: ({ id, isPinned }) => ({
        url: `/notes/${id}/pin`,
        method: "PATCH",
        data: { isPinned },
      }),
      invalidatesTags: ["Note"],
    }),
    toggleArchive: builder.mutation<
      ApiResponse<Note>,
      { id: string; isArchived: boolean }
    >({
      query: ({ id, isArchived }) => ({
        url: `/notes/${id}/archive`,
        method: "PATCH",
        data: { isArchived },
      }),
      invalidatesTags: ["Note"],
    }),
  }),
});

export const {
  useListNotesQuery,
  useCreateNoteMutation,
  useUpdateNoteMutation,
  useDeleteNoteMutation,
  useTogglePinMutation,
  useToggleArchiveMutation,
} = noteApi;
