import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import { authApi } from "./api/authApi";
import { dashboardApi } from "./api/dashboardApi";
import { categoryApi } from "./api/categoryApi";
import { incomeApi } from "./api/incomeApi";
import { expenseApi } from "./api/expenseApi";
import { noteApi } from "./api/notesApi";
import { reminderApi } from "./api/reminderApi";
import { attachmentApi } from "./api/attachmentApi";
import { userApi } from "./api/userApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [incomeApi.reducerPath]: incomeApi.reducer,
    [expenseApi.reducerPath]: expenseApi.reducer,
    [noteApi.reducerPath]: noteApi.reducer,
    [reminderApi.reducerPath]: reminderApi.reducer,
    [attachmentApi.reducerPath]: attachmentApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      dashboardApi.middleware,
      categoryApi.middleware,
      incomeApi.middleware,
      expenseApi.middleware,
      noteApi.middleware,
      reminderApi.middleware,
      attachmentApi.middleware,
      userApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
