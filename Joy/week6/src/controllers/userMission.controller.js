import { startUserMission } from "../services/userMission.service.js";
import { bodyToUserMission, responseFromUserMission } from "../dtos/userMission.dto.js";
import { sendSuccess } from "../utils/responseHandler.js";

export const handleStartUserMission = async (req, res, next) => {
  const { missionId } = req.params;
  try {
    const { userId } = bodyToUserMission(req.body);
    const result = await startUserMission(userId, missionId);

    if (result instanceof Error) return next(result);

    sendSuccess(res, responseFromUserMission(result), "미션 도전 성공");
  } catch (err) {
    next(err);
  }
};