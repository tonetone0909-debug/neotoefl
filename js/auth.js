/* ══════════════════════════════════════════
   Auth Module — 학생 코드 인증
   ══════════════════════════════════════════ */

/* ── Get current student from localStorage ── */
function getCurrentStudent() {
  var data = localStorage.getItem('neotoefl_student');
  if (!data) return null;
  try { return JSON.parse(data); } catch (e) { return null; }
}

/* ── Save student to localStorage ── */
function saveStudent(student) {
  localStorage.setItem('neotoefl_student', JSON.stringify(student));
}

/* ── Logout ── */
function logout() {
  localStorage.removeItem('neotoefl_student');
  window.location.href = 'index.html';
}

/* ── Login with code ── */
async function loginWithCode(code) {
  if (!supabase) throw new Error('Supabase가 설정되지 않았습니다.');

  var trimmed = code.trim();
  if (!trimmed) throw new Error('코드를 입력해주세요.');

  var result = await supabase
    .from('students')
    .select('id, name, code, class_name')
    .eq('code', trimmed)
    .single();

  if (result.error || !result.data) {
    throw new Error('코드가 올바르지 않습니다. 다시 확인해주세요.');
  }

  saveStudent(result.data);
  return result.data;
}

/* ── Require login (redirect if not logged in) ── */
function requireLogin() {
  var student = getCurrentStudent();
  if (!student) {
    window.location.href = 'index.html';
    return null;
  }
  return student;
}

/* ── Render student info in header ── */
function renderStudentHeader(student) {
  var badge = document.getElementById('studentBadge');
  if (badge && student) {
    badge.innerHTML = '<span class="icon">&#128100;</span> ' + student.name;
    badge.style.display = 'inline-flex';
  }
  var logoutBtn = document.getElementById('btnLogout');
  if (logoutBtn) {
    logoutBtn.style.display = student ? 'inline-block' : 'none';
    logoutBtn.addEventListener('click', logout);
  }
}
