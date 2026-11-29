import { addMission, completeUserMission, listStoreMissions, listUserMissions } from "../services/mission.service.js";
import { bodyToMission, responseFromMission } from "../dtos/mission.dto.js";
import { sendSuccess } from "../utils/responseHandler.js";

export const handleAddMission = async (req, res, next) => {
  const { storeId } = req.params;

  try {
    const missionData = bodyToMission(req.body);
    const result = await addMission(storeId, missionData);
    sendSuccess(res, responseFromMission(result), "미션 등록 성공");
  } catch (err) {
    next(err);
  }
};

export const handleListStoreMissions = async (req, res, next) => {
  try {
    const { storeId } = req.params;
    const missions = await listStoreMissions(Number(storeId));
    sendSuccess(res, missions, "가게 미션 목록 조회 성공");
  } catch (err) {
    next(err);
  }
};

export const handleListUserMissions = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { status } = req.query;
    const missions = await listUserMissions(Number(userId), status);
    sendSuccess(res, missions, "내 미션 목록 조회 성공");
  } catch (err) {
    next(err);
  }
};

export const handleCompleteUserMission = async (req, res, next) => {
  try {
    const { userMissionId } = req.params;
    const mission = await completeUserMission(Number(userMissionId));
    sendSuccess(res, mission, "미션이 진행 완료로 변경되었습니다.");
  } catch (err) {
    next(err);
  }
};