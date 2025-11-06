import { bodyToUser } from "../dtos/user.dto.js";
import { userSignUp, updateUserPreferences } from "../services/user.service.js";
import { sendSuccess } from "../utils/responseHandler.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";

export const handleUserSignUp = async (req, res, next) => {
  try {
    const userData = bodyToUser(req.body);

    const user = await userSignUp(userData);

    sendSuccess(res, user, "회원가입이 완료되었습니다.");
  } catch (err) {
    next(err instanceof AppError ? err : new AppError(StatusCodes.INTERNAL_SERVER_ERROR, err.message));
  }
};

export const handleUpdateUserPreferences = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { preferences } = req.body;

    if (!preferences || !Array.isArray(preferences)) {
      throw new AppError(StatusCodes.BAD_REQUEST, "preferences는 배열 형태여야 합니다.");
    }

    const updatedPreferences = await updateUserPreferences(userId, preferences);

    sendSuccess(res, updatedPreferences, "선호 카테고리가 수정되었습니다.");
  } catch (err) {
    next(err instanceof AppError ? err : new AppError(StatusCodes.INTERNAL_SERVER_ERROR, err.message));
  }
};