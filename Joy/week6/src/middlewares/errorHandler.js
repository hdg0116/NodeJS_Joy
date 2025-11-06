import { StatusCodes } from "http-status-codes";

export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  const status = err.status || StatusCodes.INTERNAL_SERVER_ERROR;
  const message = err.message || "서버 내부 오류가 발생했습니다.";

  res.status(status).json({
    code: status,
    message, 
  });
};