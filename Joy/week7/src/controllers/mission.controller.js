import { addMission, completeUserMission, listStoreMissions, listUserMissions } from "../services/mission.service.js";
import { bodyToMission, responseFromMission } from "../dtos/mission.dto.js";

export const handleAddMission = async (req, res, next) => {
  const storeId = Number(req.params.storeId);

  try {
    const missionData = bodyToMission(req.body);
    const result = await addMission(storeId, missionData);
    res.success({
      message: "미션 등록 성공",
      data: responseFromMission(result)
    });
  } catch (err) {
    next(err);
  }
};

export const handleListStoreMissions = async (req, res, next) => {
  try {
    const { storeId } = req.params;
    const missions = await listStoreMissions(Number(storeId));
    res.success({
      message: "가게 미션 목록 조회 성공",
      data: missions,
    });
  } catch (err) {
    next(err);
  }
};

export const handleListUserMissions = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { status } = req.query;
    const missions = await listUserMissions(Number(userId), status);
    res.success({
      message: "내 미션 목록 조회 성공",
      data: missions,
    });
  } catch (err) {
    next(err);
  }
};

export const handleCompleteUserMission = async (req, res, next) => {
  try {
    const { userMissionId } = req.params;
    const mission = await completeUserMission(Number(userMissionId));
    res.success({
      message: "미션이 진행 완료로 변경되었습니다.",
      data: mission,
    });
  } catch (err) {
    next(err);
  }
};