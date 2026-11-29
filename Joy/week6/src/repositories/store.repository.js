import { prisma } from "../db.config.js";
import { AppError } from "../utils/AppError.js";
import { StatusCodes } from "http-status-codes";

export const findStoreById = async (storeId) => {
  try {
    const store = await prisma.store.findUnique({
      where: { id: Number(storeId) },
    });

    if (!store) {
      throw new AppError(StatusCodes.NOT_FOUND, "존재하지 않는 가게입니다.");
    }

    return store;
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `findStoreById 오류: ${err.message}`
    );
  }
};

export const getAllStoreReviews = async (storeId, cursor = 0) => {
  try {
    const reviews = await prisma.review.findMany({
      select: { id: true, detail: true, rating: true, store: true },
      where: { store_id: Number(storeId), id: { gt: cursor } },
      orderBy: { id: "asc" },
      take: 5,
    });

    return reviews;
  } catch (err) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      `getAllStoreReviews 오류: ${err.message}`
    );
  }
};