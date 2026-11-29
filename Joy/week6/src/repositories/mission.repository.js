import { StatusCodes } from "../../node_modules/http-status-codes/build/cjs/status-codes.js";
import { prisma } from "../db.config.js";
import { AppError } from "../utils/AppError.js";

export const createMission = async (storeId, data) => {
  try {
    const createdMission = await prisma.mission.create({
      data: {
        store_id: storeId,
        title: data.title,
        point: data.point,
        description: data.description,
        status: "active",
      },
      select: { id: true },
    });

    return createdMission.id;
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `createMission 오류: ${err.message}`
    );
  }
};

export const getStoreMissions = async (storeId) => {
  try {
    return await prisma.mission.findMany({
      where: { store_id: storeId, status: "active" },
      orderBy: { created_at: "desc" },
    });
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `getStoreMissions 오류: ${err.message}`
    );
  }
};

export const getUserMissions = async (userId, status) => {
  try {
    return await prisma.user_mission.findMany({
      where: { user_id: userId, status },
      select: {
        id: true,
        status: true,
        started_at: true,
        completed_at: true,
        mission: {
          select: {
            title: true,
            description: true,
            point: true,
            store: { select: { store: true } },
          },
        },
      },
      orderBy: { started_at: "desc" },
    });
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `getUserMissions Prisma 오류: ${err.message}`
    );
  }
};

export const updateUserMissionToCompleted = async (userMissionId) => {
  try {
    return await prisma.user_mission.update({
      where: { id: userMissionId },
      data: {
        status: "COMPLETED",
        completed_at: new Date(),
      },
    });
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `updateUserMissionToCompleted Prisma 오류: ${err.message}`
    );
  }
};