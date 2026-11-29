import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import { handleUserSignUp } from "./controllers/user.controller.js";
import { handleAddReview, handleListUserReviews } from "./controllers/review.controller.js";
import { handleAddMission, handleCompleteUserMission, handleListStoreMissions, handleListUserMissions } from "./controllers/mission.controller.js";
import { handleStartUserMission } from "./controllers/userMission.controller.js";
import { handleListStoreReviews } from "./controllers/store.controller.js";
import morgan from "morgan";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use((req, res, next) => {
  res.success = (success) => {
    return res.json({ resultType: "SUCCESS", error: null, success });
  };

  res.error = ({ errorCode = "unknown", reason = null, data = null }) => {
    return res.json({
      resultType: "FAIL",
      error: { errorCode, reason, data },
      success: null,
    });
  };

  next();
});

app.use(morgan('dev'));  // 로그 포맷: dev
app.use(cookieParser());

app.use(cors());                            // cors 방식 허용
app.use(express.static('public'));          // 정적 파일 접근
app.use(express.json());                    // request의 본문을 json으로 해석할 수 있도록 함 (JSON 형태의 요청 body를 파싱하기 위함)
app.use(express.urlencoded({ extended: false })); // 단순 객체 문자열 형태로 본문 데이터 해석

app.get("/", (req, res) => {
  res.send("Hello World!");
});

BigInt.prototype.toJSON = function () {
  return this.toString();
};

app.post("/users/signup", handleUserSignUp);
app.post("/stores/:storeId/reviews", handleAddReview);
app.post("/stores/:storeId/missions", handleAddMission);
app.post("/missions/:missionId/start", handleStartUserMission);

app.get("/stores/:storeId/reviews", handleListStoreReviews);
app.get("/users/:userId/reviews", handleListUserReviews);
app.get("/stores/:storeId/missions", handleListStoreMissions);
app.get("/users/:userId/missions", handleListUserMissions);
app.patch("/missions/:userMissionId/complete", handleCompleteUserMission);

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  res.status(err.statusCode || 500).error({
    errorCode: err.errorCode || "unknown",
    reason: err.reason || err.message || null,
    data: err.data || null,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});