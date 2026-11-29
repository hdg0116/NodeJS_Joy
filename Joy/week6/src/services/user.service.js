import { StatusCodes } from "http-status-codes";
import { AppError } from "../utils/AppError.js";
import {
  addUser,
  getUser,
  setPreferences,
  getUserPreferencesByUserId,
} from "../repositories/user.repository.js";
import { responseFromUser } from "../dtos/user.dto.js";

export const userSignUp = async (data) => {
  if (!data.email || !data.password || !data.name) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "회원가입에 필요한 필드가 누락되었습니다. (email, password, name)"
    );
  }

  try {
    const joinUserId = await addUser(data);

    const user = await getUser(joinUserId);
    const preferences = await getUserPreferencesByUserId(joinUserId);

    return responseFromUser(user, preferences);
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `회원가입 처리 중 오류가 발생했습니다. (${err.message})`
    );
  }
};

export const updateUserPreferences = async (userId, preferences) => {
  if (!userId) {
    throw new AppError(StatusCodes.BAD_REQUEST, "userId가 필요합니다.");
  }

  try {
    await setPreferences(userId, preferences);
    const updatedPreferences = await getUserPreferencesByUserId(userId);
    return updatedPreferences;
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `선호 카테고리 수정 중 오류가 발생했습니다. (${err.message})`
    );
  }
};