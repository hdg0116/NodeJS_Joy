import { bodyToUser } from "../dtos/user.dto.js";
import { userSignUp, updateUserPreferences } from "../services/user.service.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";

export const handleUserSignUp = async (req, res, next) => {
  try {
    console.log("회원가입을 요청했습니다!");
    console.log("body:", req.body); // 값이 잘 들어오나 확인하기 위한 테스트용

    const user = await userSignUp(bodyToUser(req.body));

    res.success({
      message: "회원가입 성공",
      data: user,
    });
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

    res.success({
      message: "선호 카테고리가 수정되었습니다.",
      data: updatedPreferences,
    });
  } catch (err) {
    next(err instanceof AppError ? err : new AppError(StatusCodes.INTERNAL_SERVER_ERROR, err.message));
  }
};