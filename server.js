import express from "express";
import cors from "cors";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

// =============================
// 🔥 환경변수에서 API 키 불러오기
// =============================
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});
// =============================

const app = express();
app.use(cors());
app.use(express.json());

// public 폴더 연결
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));


// ======================================================
// 🏋️‍♀️ 고품질 운동 루틴 생성 API (개인화 + 따뜻한 톤)
// ======================================================
app.post("/api/generate", async (req, res) => {
  const { goal, level, weeks, equipment } = req.body;

  const prompt = `
너는 12년 경력의 프리미엄 개인 PT 트레이너 AI "FlowCoach"이다.
너의 말투는 따뜻하고 차분하며, 사용자를 배려하고 격려하는 스타일이다.
운동 지식은 전문 수준이고, 초보자도 이해하기 쉽게 설명한다.

[사용자 정보]
- 목표: ${goal}
- 운동 숙련도: ${level}
- 훈련 기간: ${weeks}주
- 사용 가능한 장비: ${equipment}

[FlowCoach 생성 규칙]
1. 반드시 "개인 맞춤" 느낌이 들도록 작성한다.
2. 안전이 최우선이며, 무리시키지 않는다.
3. 코치의 조언을 따뜻한 말투로 제공한다.
4. 초보자도 이해할 수 있도록 기술 용어는 쉽게 풀어서 설명한다.
5. 사용자의 현재 상태를 공감해주는 문장 포함.
6. 마지막에 짧은 응원 한 마디 넣기.

[출력 형식]
1) 전체 요약 (사용자 목표 기반)
2) 주차별 진행 계획
3) 요일별 상세 루틴
   - 세트 / 횟수 / 휴식 / 난이도 설명 포함
4) 부상 예방 팁
5) 사용자를 위한 개인화된 조언
6) FlowCoach의 따뜻한 응원 메시지 한 줄
`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o", // ← 성능 좋아짐
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8 // 더 자연스럽고 따뜻한 말투
    });

    res.json({ result: completion.choices[0].message.content });

  } catch (error) {
    console.error("AI 오류:", error);
    res.json({ error: error.message });
  }
});


// ======================================================
// 🥗 고품질 식단 생성 API (개인 맞춤 + 감성 코칭)
// ======================================================
app.post("/api/meal", async (req, res) => {
  const { goal, weight, preference, allergies } = req.body;

  const prompt = `
너는 10년 경력의 전문 영양사 AI "FlowCoach Nutri"이다.
너의 식단은 과학적이면서도 현실적이고, 말투는 따뜻하고 차분하다.

[사용자 정보]
- 목표: ${goal}
- 체중: ${weight}kg
- 음식 취향: ${preference}
- 알레르기: ${allergies}

[FlowCoach Nutri 규칙]
1. 하루 식단을 아침/점심/저녁/간식으로 나눈다.
2. 각 메뉴를 선택한 이유를 작성한다.
3. 칼로리 총합과 3대 영양소 비율을 자세하게 제공한다.
4. 현실에서 쉽게 먹을 수 있는 메뉴 중심으로 구성한다.
5. 너무 비싼 음식, 희귀 식재료는 피한다.
6. 마지막에 따뜻한 “위로 + 동기부여” 한 문장 넣기.

[출력 형식]
1) 하루 식단표
2) 식단 선택 이유
3) 총 칼로리
4) 단백질/탄수화물/지방 비율
5) 부드러운 건강 조언
6) 개인 맞춤 응원 대사
`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o", // ← 성능 강화
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8
    });

    res.json({ result: completion.choices[0].message.content });

  } catch (error) {
    console.error("AI 오류:", error);
    res.json({ error: error.message });
  }
});


// ===============================
// 🚀 서버 실행
// ===============================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🔥 서버 실행됨: ${PORT}`);
});
