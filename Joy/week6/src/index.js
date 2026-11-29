import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import { handleUserSignUp } from "./controllers/user.controller.js";
import { handleAddReview, handleListUserReviews } from "./controllers/review.controller.js";
import { handleAddMission, handleCompleteUserMission, handleListStoreMissions, handleListUserMissions } from "./controllers/mission.controller.js";
import { handleStartUserMission } from "./controllers/userMission.controller.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { handleListStoreReviews } from "./controllers/store.controller.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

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

app.all("/stores/:storeId/missions", (req, res, next) => {
  next({ status: 405, message: "허용되지 않은 메서드입니다." });
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});