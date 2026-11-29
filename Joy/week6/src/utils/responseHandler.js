export const sendSuccess = (res, data, message = "요청이 성공적으로 처리되었습니다.") => {
  res.status(200).json({
    code: 200,
    message,
    data,
  });
};