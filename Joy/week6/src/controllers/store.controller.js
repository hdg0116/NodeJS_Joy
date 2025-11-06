import { listStoreReviews } from "../services/store.service.js";
import { sendSuccess } from "../utils/responseHandler.js";

export const handleListStoreReviews = async (req, res, next) => {
  try {
    const reviews = await listStoreReviews(
      parseInt(req.params.storeId),
      typeof req.query.cursor === "string" ? parseInt(req.query.cursor) : 0
    );
    sendSuccess(res, reviews);
  } catch (err) {
    next(err);
  }
};