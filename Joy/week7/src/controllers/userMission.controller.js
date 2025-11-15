import { startUserMission } from "../services/userMission.service.js";
import { bodyToUserMission, responseFromUserMission } from "../dtos/userMission.dto.js";

export const handleStartUserMission = async (req, res, next) => {
  try {
    const { missionId } = req.params;
    const { userId } = bodyToUserMission(req.body);

    const result = await startUserMission(userId, missionId);

    res.success({
      message: "미션 도전 성공",
      data: responseFromUserMission(result),
    });

  } catch (err) {
    next(err);
  }
};