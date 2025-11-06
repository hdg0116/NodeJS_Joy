import { prisma } from "../db.config.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";

export const createReview = async (storeId, data) => {
  try {
    const createdReview = await prisma.review.create({
      data: {
        store_id: storeId,
        user_id: data.userId,
        title: data.title,
        detail: data.detail,
        rating: data.rating,
        status: "active",
      },
    });

    return createdReview;
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `createdReview 오류: ${err.message}`
    );
  }
};

export const getUserReviews = async (userId) => {
  try {
    return await prisma.review.findMany({
      where: { user_id: userId, status: "active" },
      select: {
        id: true,
        title: true,
        detail: true,
        rating: true,
        created_at: true,
        store: { select: { store: true } },
      },
      orderBy: { created_at: "desc" },
    });
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `getUserReviews 오류: ${err.message}`
    );
  }
};