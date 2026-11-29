import { findStoreById } from "../repositories/store.repository.js";
import { createMission, getStoreMissions, getUserMissions, updateUserMissionToCompleted } from "../repositories/mission.repository.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";
import { responseFromStoreMissions, responseFromUserMissions } from "../dtos/mission.dto.js";

export const addMission = async (storeId, missionData) => {
  if (!missionData.title || !missionData.point) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "미션 생성에 필요한 필드가 누락되었습니다. (title, point)"
    );
  }

  const store = await findStoreById(storeId);
  if (!store) {
    throw new AppError(StatusCodes.NOT_FOUND, "존재하지 않는 가게입니다.");
  }

  const missionId = await createMission(storeId, missionData);
  return { missionId, ...missionData };
};

export const listStoreMissions = async (storeId) => {
  const missions = await getStoreMissions(storeId);
  return responseFromStoreMissions(missions);
};

export const listUserMissions = async (userId, status = "IN_PROGRESS") => {
  const missions = await getUserMissions(userId, status);
  return responseFromUserMissions(missions);
};

export const completeUserMission = async (userMissionId) => {
  const mission = await updateUserMissionToCompleted(userMissionId);
  return { userMissionId: mission.id, status: mission.status };
};