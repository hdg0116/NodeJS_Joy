import { prisma } from "../db.config.js";

export const findUserByEmail = (email) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const createUserWithPreferences = async (data) => {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        email: data.email,
        password: data.password,
        name: data.name,
        nickname: data.nickname,
        gender: data.gender,
        birth: data.birth,
        address: data.address,
        detailAddress: data.detailAddress,
        phoneNumber: data.phoneNumber,
        status: "active",
      },
    });

    if (data.preferences?.length > 0) {
      await tx.user_preference.createMany({
        data: data.preferences.map((foodId) => ({
          user_id: user.id,
          food_id: foodId,
          status: "active",
          created_at: new Date(),
          updated_at: new Date(),
        })),
      });
    }

    return user.id;
  });
};

export const updateUserWithPreferences = async (userId, data) => {
  return prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: userId },
      data: {
        name: data.name,
        nickname: data.nickname,
        gender: data.gender,
        birth: data.birth,
        address: data.address,
        detailAddress: data.detailAddress,
        phoneNumber: data.phoneNumber,
        updatedAt: new Date(),
      },
    });

    if (data.preferences) {
      await tx.user_preference.deleteMany({
        where: { user_id: userId },
      });

      if (data.preferences.length > 0) {
        await tx.user_preference.createMany({
          data: data.preferences.map((foodId) => ({
            user_id: userId,
            food_id: foodId,
            status: "active",
            created_at: new Date(),
            updated_at: new Date(),
          })),
        });
      }
    }

    return userId;
  });
};

export const getUser = async (userId) => {
  return prisma.user.findUnique({
    where: { id: Number(userId) },
  });
};

export const getUserPreferencesByUserId = async (userId) => {
  const preferences = await prisma.user_preference.findMany({
    where: { user_id: Number(userId) },
    include: {
      food: { select: { name: true } },
    },
  });

  return preferences.map((p) => ({
    food_name: p.food?.name,
  }));
};

export const updateUser = async (userId, data) => {
  return prisma.user.update({
    where: { id: Number(userId) },
    data: {
      name: data.name,
      nickname: data.nickname,
      gender: data.gender,
      birth: data.birth,
      address: data.address,
      detailAddress: data.detailAddress,
      phoneNumber: data.phoneNumber,
      updatedAt: new Date(),
    },
  });
};