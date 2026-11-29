export const bodyToUserMission = (body) => ({
  userId: body.userId ?? body.user_id,
});

export const responseFromUserMission = (userMission) => {

  const formatDate = (date) => {
    const d = new Date(date);
    d.setHours(d.getHours() + 9); 
    return d.toISOString().split("T")[0]; 
  };

  return {
    user_mission_id: userMission.id || userMission.userMissionId,
    userId: userMission.userId,
    missionId: userMission.missionId,
    status: userMission.status || "IN_PROGRESS",
    started_at: formatDate(userMission.started_at || new Date()),
  };
};