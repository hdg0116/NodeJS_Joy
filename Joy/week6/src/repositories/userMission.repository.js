import { prisma } from "../db.config.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";

export const findUserMissionByUserAndMission = async (userId, missionId) => {
  try {
    return await prisma.user_mission.findFirst({
      where: {
        user_id: BigInt(userId),
        mission_id: BigInt(missionId),
      },
    });
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `findUserMissionByUserAndMission 오류: ${err.message}`
    );
  }
};

export const createUserMission = async (userId, missionId) => {
  try {
    const newMission = await prisma.user_mission.create({
      data: {
        user_id: BigInt(userId),
        mission_id: BigInt(missionId),
        status: "IN_PROGRESS",
        started_at: new Date(),
      },
    });
    return newMission.id;
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `createUserMission 오류: ${err.message}`
    );
  }
};