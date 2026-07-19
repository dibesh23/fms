import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "./axiosBaseQuery";
import { ApiResponse } from "@/types/shared.types";

export interface Attachment {
  id: string;
  entityType: string;
  entityId: string;
  fileName: string;
  fileSize: string;
  mimeType: string;
  storageKey: string;
  storageUrl: string | null;
  provider: string;
  uploadedBy: string;
  createdAt: string;
}

export const attachmentApi = createApi({
  reducerPath: "attachmentApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Attachment"],
  endpoints: (builder) => ({
    // Upload a file — uses FormData, so we mark data as any
    uploadAttachment: builder.mutation<ApiResponse<Attachment>, FormData>({
      query: (formData) => ({
        url: "/attachments",
        method: "POST",
        data: formData,
      }),
      invalidatesTags: ["Attachment"],
    }),
    deleteAttachment: builder.mutation<void, string>({
      query: (id) => ({ url: `/attachments/${id}`, method: "DELETE" }),
      invalidatesTags: ["Attachment"],
    }),
  }),
});

export const { useUploadAttachmentMutation, useDeleteAttachmentMutation } =
  attachmentApi;
