import { listStoreReviews } from "../services/store.service.js";

export const handleListStoreReviews = async (req, res, next) => {
  try {
    const reviews = await listStoreReviews(
      parseInt(req.params.storeId),
      typeof req.query.cursor === "string" ? parseInt(req.query.cursor) : 0
    );
    res.success({
      message: "스토어 리뷰 조회 성공",
      data: reviews,
    });
  } catch (err) {
    next(err);
  }
};