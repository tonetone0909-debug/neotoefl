/* ══════════════════════════════════════════
   Quiz Engine — 채점 + 점수 저장
   ══════════════════════════════════════════ */

/* ── Save score to Supabase ── */
async function saveScore(quizId, score, total, answersJson) {
  var student = getCurrentStudent();
  if (!student) throw new Error('로그인이 필요합니다.');
  if (!supabase) throw new Error('Supabase가 설정되지 않았습니다.');

  var percentage = Math.round((score / total) * 100);

  var result = await supabase
    .from('scores')
    .insert({
      student_id: student.id,
      quiz_id: quizId,
      score: score,
      total: total,
      percentage: percentage,
      answers_json: answersJson || null
    });

  if (result.error) {
    console.error('점수 저장 실패:', result.error);
    throw new Error('점수 저장에 실패했습니다.');
  }

  return { score: score, total: total, percentage: percentage };
}

/* ── Get student's scores for a quiz ── */
async function getMyScores(quizId) {
  var student = getCurrentStudent();
  if (!student || !supabase) return [];

  var result = await supabase
    .from('scores')
    .select('*')
    .eq('student_id', student.id)
    .eq('quiz_id', quizId)
    .order('submitted_at', { ascending: false });

  return result.data || [];
}

/* ── Get all student's scores ── */
async function getAllMyScores() {
  var student = getCurrentStudent();
  if (!student || !supabase) return [];

  var result = await supabase
    .from('scores')
    .select('*')
    .eq('student_id', student.id)
    .order('submitted_at', { ascending: false });

  return result.data || [];
}

/* ── Show toast notification ── */
function showToast(message, type) {
  var existing = document.querySelector('.toast');
  if (existing) existing.remove();

  var toast = document.createElement('div');
  toast.className = 'toast toast-' + (type || 'success');
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(function() { toast.classList.add('show'); }, 50);
  setTimeout(function() {
    toast.classList.remove('show');
    setTimeout(function() { toast.remove(); }, 300);
  }, 2500);
}

/* ── Score level helper ── */
function getScoreLevel(percentage) {
  if (percentage >= 90) return { cls: 'excellent', msg: 'Excellent! 거의 완벽합니다!' };
  if (percentage >= 70) return { cls: 'good', msg: 'Good! 조금만 더 연습하면 완벽해요.' };
  if (percentage >= 50) return { cls: 'average', msg: '틀린 부분 위주로 복습이 필요합니다.' };
  return { cls: 'poor', msg: 'Master 자료를 다시 학습해보세요!' };
}
