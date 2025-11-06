export const bodyToUser = (body) => {
  const birth = body.birth ? new Date(body.birth) : null;

  return {
    email: body.email,
    password: body.password, 
    name: body.name,
    nickname: body.nickname || "",
    gender: body.gender,
    birth,
    address: body.address || "",
    detailAddress: body.detailAddress || "",
    phoneNumber: body.phoneNumber || "",
    preferences: Array.isArray(body.preferences)
      ? body.preferences
      : JSON.parse(body.preferences || "[]"),
  };
};

export const responseFromUser = (user, preferences = []) => {
  if (!user) return null;

  const phone = !user.phone_num || user.phone_num.trim() === "" ? "미인증" : user.phone_num;

  const preferenceList = Array.isArray(preferences)
    ? preferences.map((p) => p.food_name || p.name)
    : [];

  const formatDate = (date) => {
    const d = new Date(date);
    d.setHours(d.getHours() + 9);
    return d.toISOString().split("T")[0];
  };

  return {
    user_id: user.id,
    name: user.name,
    nickname: user.nickname,
    email: user.email,
    gender: user.gender,
    birth: formatDate(user.birth),
    address: user.address,
    detail_address: user.detail_address || "",
    phone_num: user.phone_num || "",
    point: user.current_point || 0,
    preferences: preferenceList,
    created_at: formatDate(user.created_at || new Date()),
  };
};