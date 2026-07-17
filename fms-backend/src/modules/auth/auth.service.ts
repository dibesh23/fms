import { writeAuditLog } from "../../services/audit.service";
import bcrypt from "bcrypt";
import { prisma } from "../../config/database";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt";

export async function loginUser(
  email: string,
  password: string,
  ipAddress?: string,
) {
  const user = await prisma.user.findFirst({
    where: { email, deletedAt: null },
  });

  if (!user) {
    await writeAuditLog({ action: "USER_LOGIN_FAILED", ipAddress });
    throw {
      statusCode: 401,
      code: "UNAUTHORIZED",
      message: "Invalid email or password",
    };
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    await writeAuditLog({
      userId: user.id,
      action: "USER_LOGIN_FAILED",
      ipAddress,
    });
    throw {
      statusCode: 401,
      code: "UNAUTHORIZED",
      message: "Invalid email or password",
    };
  }

  const payload = { userId: user.id, email: user.email };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  await writeAuditLog({ userId: user.id, action: "USER_LOGIN", ipAddress });

  return {
    accessToken,
    refreshToken,
    user: { id: user.id, fullName: user.fullName, email: user.email },
  };
}

export async function refreshAccessToken(refreshToken: string) {
  try {
    const payload = verifyRefreshToken(refreshToken);
    const user = await prisma.user.findFirst({
      where: { id: payload.userId, deletedAt: null },
    });
    if (!user) {
      throw {
        statusCode: 401,
        code: "UNAUTHORIZED",
        message: "User not found",
      };
    }
    const newAccessToken = signAccessToken({
      userId: user.id,
      email: user.email,
    });
    return {
      accessToken: newAccessToken,
      user: { id: user.id, fullName: user.fullName, email: user.email },
    };
  } catch (err) {
    throw {
      statusCode: 401,
      code: "UNAUTHORIZED",
      message: "Invalid or expired refresh token",
    };
  }
}
