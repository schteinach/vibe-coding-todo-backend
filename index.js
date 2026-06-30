require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const todoRouter = require("./routers/todos");

const app = express();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/todo";

// 미들웨어
app.use(cors());
app.use(express.json());

// 라우트
app.get("/", (req, res) => res.send("OK"));

// TODO 라우터 사용
app.use("/todos", todoRouter);

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("몽고DB 연결 성공");
    const server = app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`),
    );
    server.on("error", (err) => {
      if (err && err.code === "EADDRINUSE") {
        console.error(
          `포트 ${PORT} 이미 사용 중입니다. 기존 프로세스를 종료하거나 다른 포트를 사용하세요.`,
        );
        process.exit(1);
      } else {
        console.error("서버 에러:", err);
      }
    });
  })
  .catch((err) => {
    console.error("MongoDB 연결 실패:", err.message);
    process.exit(1);
  });
