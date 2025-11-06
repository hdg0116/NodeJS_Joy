import { findUserMissionByUserAndMission, createUserMission } from "../repositories/userMission.repository.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";

export const startUserMission = async (userId, missionId) => {
  if (!userId) {
    return new AppError(StatusCodes.BAD_REQUEST, "userId가 필요합니다."); 
  }

  const existing = await findUserMissionByUserAndMission(userId, missionId);
  if (existing) {
    return new AppError(StatusCodes.BAD_REQUEST, "이미 도전 중인 미션입니다."); 
  }

  const userMissionId = await createUserMission(userId, missionId);
  return { userMissionId, userId, missionId };
};