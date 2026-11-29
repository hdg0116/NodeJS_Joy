import { addReview, listUserReviews } from "../services/review.service.js";
import { bodyToReview, responseFromReview } from "../dtos/review.dto.js";
import { sendSuccess } from "../utils/responseHandler.js";

export const handleAddReview = async (req, res, next) => {
  try {
    const { storeId } = req.params;
    const reviewData = bodyToReview(req.body);
    const review = await addReview(storeId, reviewData);
    sendSuccess(res, responseFromReview(review), "리뷰 등록 성공");
  } catch (err) {
    next(err);
  }
};

export const handleListUserReviews = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const reviews = await listUserReviews(Number(userId));
    sendSuccess(res, reviews, "내가 작성한 리뷰 목록 조회 성공");
  } catch (err) {
    next(err);
  }
};