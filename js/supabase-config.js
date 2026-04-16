/* ══════════════════════════════════════════
   Supabase Configuration
   ══════════════════════════════════════════
   Setup 가이드:
   1. https://supabase.com 가입
   2. New Project 생성
   3. Settings → API 에서 아래 값 복사
   ══════════════════════════════════════════ */

var SUPABASE_URL = 'YOUR_SUPABASE_URL';       // 예: https://abcdefgh.supabase.co
var SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // 예: eyJhbGciOiJIUzI1NiIs...

/* Admin password (선생님 대시보드 접근용) */
var ADMIN_PASSWORD = 'neotoefl2026';

/* ── Initialize Supabase Client ── */
var supabase = null;

function initSupabase() {
  if (SUPABASE_URL === 'YOUR_SUPABASE_URL') {
    console.warn('[NEO TOEFL] Supabase 설정이 필요합니다. js/supabase-config.js를 수정하세요.');
    return false;
  }
  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return true;
}
