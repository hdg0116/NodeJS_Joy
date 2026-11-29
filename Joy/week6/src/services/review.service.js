import { findStoreById } from "../repositories/store.repository.js";
import { createReview, getUserReviews } from "../repositories/review.repository.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";
import { responseFromUserReviews } from "../dtos/review.dto.js";

export const addReview = async (storeId, reviewData) => {
  if (!reviewData.userId || !reviewData.title || !reviewData.detail || !reviewData.rating) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "리뷰 작성에 필요한 필드가 누락되었습니다. (userId, title, detail, rating)"
    );
  }

  const store = await findStoreById(storeId);
  if (!store)
    throw new AppError(StatusCodes.NOT_FOUND, "존재하지 않는 가게입니다.");

  const review = await createReview(storeId, reviewData);
  return review;
};

export const listUserReviews = async (userId) => {
  const reviews = await getUserReviews(userId);
  return responseFromUserReviews(reviews);
};