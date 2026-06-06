// MAMS — Shared data store (plain JS, no modules, loads via script tag)

var MAMS_USERS = [
  { id: 'pm_rana',      name: 'Rana',  role: 'pm',      label: 'Program Manager' },
  { id: 'officer_nia',  name: 'Nia',   role: 'officer', label: 'Petugas Lapangan' },
  { id: 'officer_maris',name: 'Maris', role: 'officer', label: 'Petugas Lapangan' },
];

var MAMS_SCHOOLS = [
  'SMKN 1 Waingapu',
  'SMKN 5 Waingapu',
  'SMP Kristen Payeti',
  'SMP Satap Padadita',
];

var MAMS_SEED_DATA = [
  {
    id: 'c001',
    name: 'Yuliana Wali Ina',
    school: 'SMKN 1 Waingapu',
    type: 'new',
    status: 'round3_teacher_done',
    submittedAt: '2026-07-01',
    essays: {
      motivation: {
        content: 'Saya ingin melanjutkan sekolah karena saya ingin menjadi perawat. Di kampung kami, tidak ada puskesmas yang dekat dan banyak ibu-ibu yang meninggal saat melahirkan karena tidak ada tenaga kesehatan. Saya ingin bisa membantu mereka suatu hari nanti.',
        ai_score: 3,
        ai_reason: 'Siswa memiliki motivasi yang kuat dan sangat personal — ingin menjadi perawat karena melihat langsung masalah kesehatan di kampungnya. Jawaban spesifik dan meyakinkan.',
        ai_quotes: ['ingin menjadi perawat', 'banyak ibu-ibu yang meninggal saat melahirkan', 'bisa membantu mereka suatu hari nanti'],
        nia_score: 3, maris_score: 3, final_score: 3,
      },
      need: {
        content: 'Ayah saya meninggal 2 tahun lalu. Ibu saya bekerja sebagai buruh cuci dengan penghasilan yang tidak tentu. Kami ada 4 bersaudara dan saya yang paling tua. Jika tidak mendapat beasiswa, ibu bilang saya mungkin harus berhenti sekolah untuk membantu keluarga di rumah.',
        ai_score: 3,
        ai_reason: 'Situasi keuangan yang sangat konkret dan mendesak — ayah meninggal, ibu buruh cuci dengan 4 anak, ancaman putus sekolah yang nyata dan spesifik.',
        ai_quotes: ['ayah saya meninggal 2 tahun lalu', 'ibu bekerja sebagai buruh cuci', 'harus berhenti sekolah untuk membantu keluarga'],
        nia_score: 3, maris_score: 3, final_score: 3,
      },
    },
    report_card: { average: 87.5, trend: 'improving', bonus: 1, verified: true, verified_by: 'Nia' },
    round1_score: 7,
    interview: {
      uploaded: true, transcript_ready: true,
      scores: {
        q1: { nia: 3, maris: 3 }, q2: { nia: 3, maris: 2 },
        q3: { nia: 3, maris: 3 }, q4: { nia: 2, maris: 3 }, q5: { nia: 2, maris: 2 },
      },
    },
    round2_raw: 13,
    teacher_review: {
      submitted: true, submitted_by: 'Guru SMKN 1 Waingapu',
      q1: { score: 3, comment: 'Sangat rajin hadir, hampir tidak pernah absen.' },
      q2: { score: 3, comment: 'Sopan dan baik kepada semua warga sekolah.' },
      q3: { score: 3, comment: 'Selalu berusaha meski pelajarannya sulit.' },
      q4: { score: 3, comment: 'Sangat direkomendasikan. Siswa yang penuh semangat dan pantas mendapat beasiswa ini.' },
    },
    round3_raw: 12,
    need_tier: 1,
    support_type: 'Biaya sekolah + lunasi tunggakan + paket sembako bulanan',
    final_status: null,
  },
  {
    id: 'c002',
    name: 'Rosalinda Tamu Ina',
    school: 'SMKN 1 Waingapu',
    type: 'new',
    status: 'round3_pending_teacher',
    submittedAt: '2026-07-01',
    essays: {
      motivation: {
        content: 'Saya ingin jadi bidan. Kakak perempuan saya meninggal saat melahirkan karena bidan terdekat ada di Waingapu yang jauh dari kampung kami. Sejak saat itu saya bertekad untuk sekolah tinggi supaya bisa pulang ke kampung sebagai bidan dan menolong orang-orang di sana.',
        ai_score: 3,
        ai_reason: 'Motivasi sangat kuat dan personal — kehilangan kakak saat melahirkan menjadi pendorong nyata. Jawaban sangat meyakinkan dan spesifik.',
        ai_quotes: ['kakak perempuan saya meninggal saat melahirkan', 'bertekad untuk sekolah tinggi', 'pulang ke kampung sebagai bidan'],
        nia_score: 3, maris_score: 3, final_score: 3,
      },
      need: {
        content: 'Keluarga saya dari Lewa, jauh dari Waingapu. Bapak bertani dan hasil panen tidak selalu cukup. Saya kos di Waingapu dan biaya kos sering membuat keluarga kesulitan. Bapak pernah jual kambing untuk bayar uang kos saya.',
        ai_score: 3,
        ai_reason: 'Situasi sangat konkret — tinggal kos jauh dari rumah, keluarga petani, sampai harus menjual ternak untuk biaya kos.',
        ai_quotes: ['bapak bertani dan hasil panen tidak selalu cukup', 'biaya kos sering membuat keluarga kesulitan', 'bapak pernah jual kambing'],
        nia_score: 3, maris_score: 3, final_score: 3,
      },
    },
    report_card: { average: 89, trend: 'improving', bonus: 1, verified: true, verified_by: 'Maris' },
    round1_score: 7,
    interview: {
      uploaded: true, transcript_ready: true,
      scores: {
        q1: { nia: 3, maris: 3 }, q2: { nia: 3, maris: 3 },
        q3: { nia: 3, maris: 3 }, q4: { nia: 3, maris: 3 }, q5: { nia: 2, maris: 2 },
      },
    },
    round2_raw: 14,
    teacher_review: null,
    round3_raw: null,
    need_tier: null,
    support_type: null,
    final_status: null,
  },
  {
    id: 'c003',
    name: 'Ana Rambu Kareri',
    school: 'SMP Kristen Payeti',
    type: 'new',
    status: 'round2_scoring',
    submittedAt: '2026-07-02',
    essays: {
      motivation: {
        content: 'Cita-cita saya adalah menjadi guru SD di desa saya. Saya lihat banyak anak kecil di sana yang belum bisa membaca dengan baik karena gurunya sering tidak masuk. Kalau saya jadi guru, saya akan selalu hadir dan mengajar dengan serius.',
        ai_score: 3,
        ai_reason: 'Motivasi sangat spesifik dan personal — ingin jadi guru karena melihat masalah nyata di desanya. Jawaban meyakinkan.',
        ai_quotes: ['menjadi guru SD di desa saya', 'gurunya sering tidak masuk', 'akan selalu hadir dan mengajar dengan serius'],
        nia_score: 3, maris_score: 3, final_score: 3,
      },
      need: {
        content: 'Bapak saya tidak bisa bekerja karena sakit. Ibu saya jualan sayur di pasar tapi penghasilannya kecil. Kemarin ibu bilang mungkin tidak bisa bayar uang sekolah semester depan. Adik saya ada 3 orang masih kecil semua.',
        ai_score: 3,
        ai_reason: 'Situasi sangat konkret dan mendesak — ayah sakit, ibu pedagang kecil, masalah uang sekolah sudah nyata, 3 adik yang masih kecil.',
        ai_quotes: ['bapak tidak bisa bekerja karena sakit', 'tidak bisa bayar uang sekolah semester depan', 'adik saya ada 3 orang'],
        nia_score: 3, maris_score: 3, final_score: 3,
      },
    },
    report_card: { average: 82, trend: 'improving', bonus: 1, verified: true, verified_by: 'Nia' },
    round1_score: 7,
    interview: {
      uploaded: true, transcript_ready: true,
      scores: {
        q1: { nia: 3, maris: 3 }, q2: { nia: 2, maris: 2 },
        q3: { nia: 3, maris: 3 }, q4: { nia: 3, maris: null }, q5: { nia: 2, maris: null },
      },
    },
    round2_raw: null,
    teacher_review: null,
    round3_raw: null,
    need_tier: null,
    support_type: null,
    final_status: null,
  },
  {
    id: 'c004',
    name: 'Margaretha Lede Bora',
    school: 'SMKN 5 Waingapu',
    type: 'existing',
    status: 'round1_conflict',
    submittedAt: '2026-07-02',
    essays: {
      motivation: {
        content: 'Saya ingin pintar dan membanggakan orang tua saya. Sekolah itu penting untuk masa depan dan saya ingin bisa kerja yang baik setelah lulus.',
        ai_score: 2,
        ai_reason: 'Motivasi ada tapi terlalu umum — tidak ada cerita pribadi atau tujuan spesifik. Terasa generik.',
        ai_quotes: ['ingin pintar', 'membanggakan orang tua'],
        nia_score: 3, maris_score: 1, final_score: null,
      },
      need: {
        content: 'Keluarga saya kurang mampu. Orang tua saya petani. Kami butuh bantuan biaya sekolah.',
        ai_score: 2,
        ai_reason: 'Kesulitan keuangan disebutkan tapi tidak diuraikan — tidak ada detail spesifik tentang situasi keluarga.',
        ai_quotes: ['keluarga saya kurang mampu', 'orang tua saya petani'],
        nia_score: 2, maris_score: 2, final_score: 2,
      },
    },
    report_card: { average: 76, trend: 'stable', bonus: 0, verified: true, verified_by: 'Maris' },
    round1_score: null,
    interview: null,
    round2_raw: null,
    teacher_review: null,
    round3_raw: null,
    need_tier: null,
    support_type: null,
    final_status: null,
    flag: 'Konflik skor esai 1 — Nia: 3, Maris: 1 (selisih 2 poin). Perlu keputusan PM.',
  },
  {
    id: 'c005',
    name: 'Kristina Dede Hamu',
    school: 'SMP Satap Padadita',
    type: 'existing',
    status: 'submitted',
    submittedAt: '2026-07-03',
    essays: {
      motivation: {
        content: 'Saya mau sekolah biar pintar.',
        ai_score: 1,
        ai_reason: 'Jawaban sangat pendek — hanya satu kalimat tanpa alasan atau cerita personal sama sekali.',
        ai_quotes: ['mau sekolah biar pintar'],
        nia_score: null, maris_score: null, final_score: null,
      },
      need: {
        content: 'Saya butuh beasiswa karena tidak punya uang untuk sekolah.',
        ai_score: 1,
        ai_reason: 'Tidak ada konteks keluarga yang dijelaskan. Hanya menyatakan butuh bantuan tanpa penjelasan situasi.',
        ai_quotes: ['tidak punya uang untuk sekolah'],
        nia_score: null, maris_score: null, final_score: null,
      },
    },
    report_card: { average: 71, trend: 'improving', bonus: 1, verified: false, verified_by: null },
    round1_score: null,
    interview: null,
    round2_raw: null,
    teacher_review: null,
    round3_raw: null,
    need_tier: null,
    support_type: null,
    final_status: null,
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────

function mamsGetCandidates() {
  var raw = localStorage.getItem('mams_candidates');
  if (!raw) { mamsResetData(); return JSON.parse(JSON.stringify(MAMS_SEED_DATA)); }
  return JSON.parse(raw);
}
function mamsSave(candidates) {
  localStorage.setItem('mams_candidates', JSON.stringify(candidates));
}
function mamsGetUser() {
  var raw = localStorage.getItem('mams_user');
  return raw ? JSON.parse(raw) : null;
}
function mamsSetUser(user) {
  localStorage.setItem('mams_user', JSON.stringify(user));
}
function mamsResetData() {
  localStorage.setItem('mams_candidates', JSON.stringify(JSON.parse(JSON.stringify(MAMS_SEED_DATA))));
  localStorage.removeItem('mams_round1_signed');
  localStorage.removeItem('mams_round2_signed');
  localStorage.removeItem('mams_round3_signed');
}
function mamsR1Signed()  { return !!localStorage.getItem('mams_round1_signed'); }
function mamsR2Signed()  { return !!localStorage.getItem('mams_round2_signed'); }
function mamsR3Signed()  { return !!localStorage.getItem('mams_round3_signed'); }
function mamsSignR1()    { localStorage.setItem('mams_round1_signed', '1'); }
function mamsSignR2()    { localStorage.setItem('mams_round2_signed', '1'); }
function mamsSignR3()    { localStorage.setItem('mams_round3_signed', '1'); }

function mamsCalcWeighted(c) {
  var r1 = c.round1_score != null ? (c.round1_score / 7) * 100 * 0.20 : 0;
  var r2 = c.round2_raw  != null ? (c.round2_raw  / 15) * 100 * 0.50 : 0;
  var r3 = c.round3_raw  != null ? (c.round3_raw  / 12) * 100 * 0.30 : 0;
  return Math.round((r1 + r2 + r3) * 10) / 10;
}

function mamsInterviewAvg(scores) {
  if (!scores) return null;
  var total = 0; var count = 0;
  ['q1','q2','q3','q4','q5'].forEach(function(q) {
    var n = scores[q].nia; var m = scores[q].maris;
    if (n != null && m != null) { total += (n + m) / 2; count++; }
  });
  return count === 5 ? Math.round(total * 10) / 10 : null;
}

function mamsScoreClass(score) {
  if (score === 3) return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
  if (score === 2) return 'bg-amber-100 text-amber-800 border border-amber-200';
  if (score === 1) return 'bg-red-100 text-red-800 border border-red-200';
  return 'bg-gray-100 text-gray-400';
}

function mamsStatusInfo(status) {
  var map = {
    'submitted':            { label: 'Baru Masuk',             cls: 'bg-blue-100 text-blue-700' },
    'round1_conflict':      { label: '⚠ Konflik Round 1',      cls: 'bg-red-100 text-red-700' },
    'round1_done':          { label: 'Round 1 ✓',              cls: 'bg-emerald-100 text-emerald-700' },
    'round2_scoring':       { label: 'Round 2 — Wawancara',    cls: 'bg-purple-100 text-purple-700' },
    'round2_done':          { label: 'Round 2 ✓',              cls: 'bg-emerald-100 text-emerald-700' },
    'round3_pending_teacher':{ label: 'Round 3 — Menunggu Guru', cls: 'bg-orange-100 text-orange-700' },
    'round3_teacher_done':  { label: 'Round 3 ✓',              cls: 'bg-emerald-100 text-emerald-700' },
    'selected':             { label: '★ Terpilih',             cls: 'bg-emerald-700 text-white' },
    'not_selected':         { label: 'Tidak Terpilih',         cls: 'bg-gray-200 text-gray-500' },
  };
  return map[status] || { label: status, cls: 'bg-gray-100 text-gray-600' };
}
