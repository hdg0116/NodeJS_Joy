import { addReview, listUserReviews } from "../services/review.service.js";
import { bodyToReview, responseFromReview, responseFromUserReviews } from "../dtos/review.dto.js";

export const handleAddReview = async (req, res, next) => {
  try {
    const { storeId } = req.params;
    const reviewData = bodyToReview(req.body);
    const review = await addReview(storeId, reviewData);
    res.success({
      message: "리뷰 등록 성공",
      data: responseFromReview(review),
    });
  } catch (err) {
    next(err);
  }
};

export const handleListUserReviews = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const reviews = await listUserReviews(Number(userId));
    res.success({
      message: "내가 작성한 리뷰 목록 조회 성공",
      data: responseFromUserReviews(reviews),
    });
  } catch (err) {
    next(err);
  }
};