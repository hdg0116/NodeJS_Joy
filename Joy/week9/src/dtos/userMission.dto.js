import { formatDateToKST } from "../utils/date.util.js";

export const bodyToUserMission = (body) => ({
  userId: body.userId ?? body.user_id,
});

export const responseFromUserMission = (userMission) => {
  if (!userMission) return null;

  return {
    userMissionId: userMission.id,
    userId: userMission.user_id || userMission.userId,
    missionId: userMission.mission_id || userMission.missionId,
    status: userMission.status,
    startedAt: formatDateToKST(userMission.started_at),
  };
};