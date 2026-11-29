import { prisma } from "../db.config.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";

export const addUser = async (data) => {
  try {
    return await prisma.$transaction(async (tx) => {
      // 이메일 중복 검사
      const existingUser = await tx.user.findUnique({
        where: { email: data.email },
      });
      if (existingUser) {
        throw new AppError(StatusCodes.CONFLICT, "이미 존재하는 이메일입니다.");
      }

      // 유저 생성
      const createdUser = await tx.user.create({
        data: {
          email: data.email,
          name: data.name,
          nickname: data.nickname,
          gender: data.gender,
          birth: data.birth,
          address: data.address,
          detailAddress: data.detailAddress,
          phoneNumber: data.phoneNumber,
          password: data.password,
          status: "active",
        },
        select: { id: true },
      });

      if (data.preferences?.length > 0) {
        await tx.userPreference.createMany({
          data: data.preferences.map((foodId) => ({
            userId: createdUser.id,
            foodId,
          })),
        });
      }

      return createdUser.id;
    });
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `회원가입 오류: ${err.message}`
    );
  }
};

export const getUser = async (userId) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(userId) },
    });

    if (!user) {
      throw new AppError(StatusCodes.NOT_FOUND, "존재하지 않는 사용자입니다.");
    }

    return user;
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `getUser 오류: ${err.message}`
    );
  }
};

export const setPreferences = async (userId, preferences) => {
  try {
    await prisma.userFavorCategory.deleteMany({
      where: { userId: Number(userId) },
    });

    if (preferences.length > 0) {
      await prisma.userFavorCategory.createMany({
        data: preferences.map((foodCategoryId) => ({
          userId: Number(userId),
          foodCategoryId,
        })),
      });
    }
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `setPreferences 오류: ${err.message}`
    );
  }
};

export const getUserPreferencesByUserId = async (userId) => {
  try {
    const preferences = await prisma.userPreference.findMany({
      where: { userId: Number(userId) },
      include: {
        food: { select: { name: true } },
      },
      orderBy: { foodId: "asc" },
    });

    return preferences.map((p) => ({
      id: p.id,
      user_id: p.userId,
      food_id: p.foodId,
      food_name: p.food?.name,
    }));
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `getUserPreferencesByUserId 오류: ${err.message}`
    );
  }
};