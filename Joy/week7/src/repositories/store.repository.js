import { prisma } from "../db.config.js";

export const findStoreById = async (storeId) => {
  return prisma.store.findUnique({
    where: { id: Number(storeId) },
  });
};

export const getAllStoreReviews = async (storeId, cursor = 0) => {
  return prisma.review.findMany({
    select: { id: true, detail: true, rating: true, store: true },
    where: {
      store_id: Number(storeId),
      id: { gt: cursor },
    },
    orderBy: { id: "asc" },
    take: 5,
  });
};