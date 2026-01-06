import { formatDateToKST } from "../utils/date.util.js";

export const bodyToReview = (body) => ({
  userId: body.userId ?? null,
  title: body.title?.trim() || "",
  detail: body.detail?.trim() || "",
  rating: body.rating ? Number(body.rating) : null,
});

export const responseFromReview = (review) => ({
  reviewId: review.id,
  storeId: review.store_id,
  userId: review.user_id,
  title: review.title,
  detail: review.detail,
  rating: review.rating,
  createdAt: formatDateToKST(r.created_at)
});

export const responseFromReviewsList = (reviews) => {
  return reviews.map((r) => ({
    reviewId: r.id,
    title: r.title,
    detail: r.detail,
    rating: r.rating,
    createdAt: formatDateToKST(r.created_at),
    storeName: r.store?.store,
  }));
};