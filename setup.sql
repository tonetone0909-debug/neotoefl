-- ══════════════════════════════════════════
-- NEO TOEFL Quiz — Supabase 테이블 생성 SQL
-- ══════════════════════════════════════════
-- 사용법:
-- 1. Supabase Dashboard → SQL Editor 열기
-- 2. 이 SQL 전체를 복사해서 붙여넣기
-- 3. Run 클릭
-- ══════════════════════════════════════════

-- 1. students 테이블 (학생 정보)
CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  class_name TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. quizzes 테이블 (퀴즈 목록)
CREATE TABLE IF NOT EXISTS quizzes (
  id TEXT PRIMARY KEY,
  series TEXT NOT NULL,
  title TEXT NOT NULL,
  quiz_type TEXT DEFAULT '',
  question_count INT DEFAULT 0,
  total_points INT DEFAULT 0
);

-- 3. scores 테이블 (학생 점수)
CREATE TABLE IF NOT EXISTS scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  quiz_id TEXT REFERENCES quizzes(id) ON DELETE CASCADE,
  score INT NOT NULL,
  total INT NOT NULL,
  percentage INT NOT NULL,
  answers_json JSONB,
  submitted_at TIMESTAMPTZ DEFAULT now()
);

-- 인덱스 (조회 성능 향상)
CREATE INDEX IF NOT EXISTS idx_scores_student ON scores(student_id);
CREATE INDEX IF NOT EXISTS idx_scores_quiz ON scores(quiz_id);
CREATE INDEX IF NOT EXISTS idx_scores_submitted ON scores(submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_students_code ON students(code);

-- ══════════════════════════════════════════
-- Row Level Security (RLS) 설정
-- 누구나 읽기 가능, 삽입 가능 (코드 인증 기반이므로)
-- ══════════════════════════════════════════

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;

-- students: 누구나 자기 코드로 조회 가능, 삽입은 불가 (admin만)
CREATE POLICY "students_select" ON students FOR SELECT USING (true);

-- quizzes: 누구나 조회 가능
CREATE POLICY "quizzes_select" ON quizzes FOR SELECT USING (true);

-- scores: 누구나 조회/삽입 가능
CREATE POLICY "scores_select" ON scores FOR SELECT USING (true);
CREATE POLICY "scores_insert" ON scores FOR INSERT WITH CHECK (true);

-- ══════════════════════════════════════════
-- 초기 데이터: 퀴즈 등록
-- ══════════════════════════════════════════

INSERT INTO quizzes (id, series, title, quiz_type, question_count, total_points) VALUES
  ('iv-set1', '불규칙동사', '3형태 빈칸 채우기 Set 1', 'conjugation-fill', 20, 40)
ON CONFLICT (id) DO NOTHING;

-- ══════════════════════════════════════════
-- 테스트용 학생 데이터 (나중에 삭제 가능)
-- ══════════════════════════════════════════

INSERT INTO students (name, code, class_name) VALUES
  ('테스트학생', 'TEST-001', '테스트반'),
  ('홍길동', 'NEO-홍길동-01', '토요반'),
  ('김철수', 'NEO-김철수-01', '토요반')
ON CONFLICT (code) DO NOTHING;
