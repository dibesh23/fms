import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { authRouter } from "./modules/auth/auth.routes";
import { errorHandler } from "./middleware/errorHandler";
import incomeRoutes from "./modules/income/income.routes";
import expenseRoutes from "./modules/expense/expense.routes";
import noteRoutes from "./modules/note/note.routes";
import reminderRoutes from "./modules/reminder/reminder.routes";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";
import attachmentRoutes from "./modules/attachment/attachment.routes";
import categoryRoutes from "./modules/category/category.routes";
import reportRoutes from "./modules/report/report.routes";
import { apiLimiter } from "./middleware/rateLimiter";
import userRoutes from "./modules/user/user.routes";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use("/api/v1", apiLimiter);

app.get("/health", (req, res) => {
  res.json({ success: true, message: "FMS backend is running" });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/income", incomeRoutes);
app.use("/api/v1/expense", expenseRoutes);
app.use("/api/v1/notes", noteRoutes);
app.use("/api/v1/reminders", reminderRoutes);
app.use("/api/v1/attachments", attachmentRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/reports", reportRoutes);
app.use("/api/v1/users", userRoutes);
app.use(errorHandler);

export default app;
