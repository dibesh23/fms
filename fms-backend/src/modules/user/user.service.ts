import bcrypt from "bcrypt";
import { prisma } from "../../config/database";
import { writeAuditLog } from "../../services/audit.service";

export async function getUserProfile(userId: string) {
  const user = await prisma.user.findFirst({
    where: { id: userId, deletedAt: null },
    include: { userRoles: { include: { role: true } } },
  });
  if (!user)
    throw { statusCode: 404, code: "NOT_FOUND", message: "User not found" };

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    createdAt: user.createdAt,
    roles: user.userRoles.map((ur) => ur.role.name),
  };
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
) {
  const user = await prisma.user.findFirst({
    where: { id: userId, deletedAt: null },
  });
  if (!user)
    throw { statusCode: 404, code: "NOT_FOUND", message: "User not found" };

  const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!isValid) {
    throw {
      statusCode: 400,
      code: "INVALID_PASSWORD",
      message: "Current password is incorrect",
    };
  }

  const newHash = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: newHash },
  });

  await writeAuditLog({
    userId,
    action: "USER_PASSWORD_CHANGED",
    entityType: "user",
    entityId: userId,
  });
}
