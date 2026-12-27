(function (root) {
  'use strict';

  const PASS_CRITERIA = Object.freeze({
    minCompleted: 7,
    minAvgScore: 7.0,
    totalLessons: 7,
    scoreScale: 10
  });

  const TRACKS = Object.freeze([
    {
      id: 'cert-1',
      trackNumber: 1,
      courseId: 1,
      title: 'Cơ khí Ứng dụng',
      certName: 'Chứng chỉ Nền tảng Cơ khí Ứng dụng',
      codePrefix: 'MDR-CK',
      description: 'Chuẩn năng lực nền tảng về bản vẽ kỹ thuật, dung sai, sức bền vật liệu, CAD và lập trình gia công CNC.',
      lessons: [
        {
          index: 0,
          code: 'CK-01',
          title: 'Bài 1: Vẽ kỹ thuật cơ khí & Hình học họa hình',
          duration: '45 phút',
          topics: ['Phép chiếu vuông góc', 'Hình cắt & mặt cắt', 'Quy ước ren và mối ghép TCVN/ISO'],
          objective: 'Đọc hiểu và lập bản vẽ chi tiết cơ khí đúng tiêu chuẩn kỹ thuật.'
        },
        {
          index: 1,
          code: 'CK-02',
          title: 'Bài 2: Dung sai, Lắp ghép & Đo lường kỹ thuật',
          duration: '45 phút',
          topics: ['Hệ thống dung sai ISO', 'Lắp ghép H7/g6, H7/k6', 'Nhám bề mặt Ra/Rz & dụng cụ đo'],
          objective: 'Chọn kiểu lắp ghép hợp lý và kiểm tra kích thước bằng thước cặp, panme.'
        },
        {
          index: 2,
          code: 'CK-03',
          title: 'Bài 3: Sức bền vật liệu & Cơ học kết cấu',
          duration: '60 phút',
          topics: ['Kéo/nén đúng tâm', 'Xoắn thuần túy & uốn phẳng', 'Ứng suất cho phép & điều kiện bền'],
          objective: 'Tính toán nội lực, kiểm tra bền và chọn tiết diện thanh chịu lực.'
        },
        {
          index: 3,
          code: 'CK-04',
          title: 'Bài 4: Thiết kế & Mô hình hóa AutoCAD 2D/3D',
          duration: '60 phút',
          topics: ['Quản lý Layer & Block', 'Ghi kích thước & dung sai', 'Xuất bản vẽ lắp kỹ thuật'],
          objective: 'Thành thạo quy trình dựng hình và trình bày bản vẽ chế tạo trên AutoCAD.'
        },
        {
          index: 4,
          code: 'CK-05',
          title: 'Bài 5: Chi tiết máy & Truyền động cơ khí',
          duration: '60 phút',
          topics: ['Truyền động đai & xích', 'Bánh răng trụ răng thẳng/nghiêng', 'Trục, ổ lăn và mối ghép then'],
          objective: 'Phân tích tỷ số truyền, lực tác dụng và lựa chọn chi tiết máy tiêu chuẩn.'
        },
        {
          index: 5,
          code: 'CK-06',
          title: 'Bài 6: Lập trình gia công Tiện CNC (Hệ Fanuc)',
          duration: '60 phút',
          topics: ['Hệ tọa độ G90/G91', 'Chu trình G71/G70/G76', 'Bù bán kính mũi dao G41/G42'],
          objective: 'Viết và kiểm tra chương trình tiện CNC cho chi tiết trục bậc, côn và ren.'
        },
        {
          index: 6,
          code: 'CK-07',
          title: 'Bài 7: Lập trình gia công Phay CNC (MCT) & Tổng hợp',
          duration: '75 phút',
          topics: ['Chu trình khoan G81/G83', 'Phay hốc & biên dạng 2.5D', 'Tối ưu chế độ cắt Vc, f, ap'],
          objective: 'Hoàn thiện quy trình công nghệ phay CNC và nghiệm thu sản phẩm gia công.'
        }
      ]
    },
    {
      id: 'cert-2',
      trackNumber: 2,
      courseId: 2,
      title: 'Điện - Tự động & Thiết kế',
      certName: 'Chứng chỉ Thực hành Điện - Tự động & Thiết kế',
      codePrefix: 'MDR-TD',
      description: 'Chuẩn năng lực thực hành mạch điện, điện tử công suất, cảm biến, PLC và tích hợp hệ thống tự động.',
      lessons: [
        {
          index: 0,
          code: 'TD-01',
          title: 'Bài 1: Cơ sở Mạch điện & Đo lường Điện - Điện tử',
          duration: '45 phút',
          topics: ['Định luật Kirchhoff', 'Mạch xoay chiều 1 pha & 3 pha', 'Sử dụng VOM & Oscilloscope'],
          objective: 'Phân tích mạch điện cơ bản và đo kiểm thông số điện áp, dòng điện an toàn.'
        },
        {
          index: 1,
          code: 'TD-02',
          title: 'Bài 2: Điện tử Tương tự & Khuếch đại thuật toán',
          duration: '45 phút',
          topics: ['Diode, BJT & MOSFET', 'Mạch Op-Amp đảo/không đảo', 'Mạch lọc & ổn áp tuyến tính'],
          objective: 'Thiết kế và tính toán mạch khuếch đại tín hiệu cảm biến dùng Op-Amp.'
        },
        {
          index: 2,
          code: 'TD-03',
          title: 'Bài 3: Kỹ thuật Xung - Số & Logic tổ hợp',
          duration: '60 phút',
          topics: ['Cổng logic & đại số Boole', 'Flip-Flop, bộ đếm & thanh ghi', 'Chuyển đổi tín hiệu ADC/DAC'],
          objective: 'Xây dựng mạch logic số và giao tiếp tín hiệu tương tự - số trong điều khiển.'
        },
        {
          index: 3,
          code: 'TD-04',
          title: 'Bài 4: Điện tử Công suất & Điều khiển Động cơ',
          duration: '60 phút',
          topics: ['Chỉnh lưu cầu SCR', 'Bộ băm xung DC-DC', 'Nghịch lưu PWM & biến tần AC'],
          objective: 'Lựa chọn bộ biến đổi công suất và điều khiển tốc độ động cơ công nghiệp.'
        },
        {
          index: 4,
          code: 'TD-05',
          title: 'Bài 5: Cảm biến công nghiệp & Cơ cấu chấp hành',
          duration: '60 phút',
          topics: ['Cảm biến tiệm cận, quang, Encoder', 'Loadcell & đo lường quá trình', 'Van điện từ khí nén - thủy lực'],
          objective: 'Đấu nối đúng chuẩn NPN/PNP và hiệu chuẩn cảm biến trên mô hình thực tế.'
        },
        {
          index: 5,
          code: 'TD-06',
          title: 'Bài 6: Lập trình PLC & Mạng truyền thông Công nghiệp',
          duration: '60 phút',
          topics: ['Ngôn ngữ Ladder/FBD', 'Timer, Counter & ngắt', 'Giao tiếp HMI, Modbus/Profinet'],
          objective: 'Viết chương trình điều khiển tuần tự trên PLC và giám sát trạng thái qua HMI.'
        },
        {
          index: 6,
          code: 'TD-07',
          title: 'Bài 7: Tích hợp Hệ thống Tự động hóa & Thiết kế Robot',
          duration: '75 phút',
          topics: ['Điều khiển vòng kín PID', 'Thiết kế tủ điện & an toàn máy', 'Mô phỏng dây chuyền cơ điện tử'],
          objective: 'Thiết kế, tích hợp và vận hành thử nghiệm hệ thống tự động hóa hoàn chỉnh.'
        }
      ]
    },
    {
      id: 'cert-3',
      trackNumber: 3,
      courseId: 3,
      title: 'Cơ khí động lực & Chế tạo',
      certName: 'Chứng chỉ Chuyên sâu Cơ khí động lực & Chế tạo',
      codePrefix: 'MDR-DL',
      description: 'Chuẩn năng lực chuyên sâu về động cơ đốt trong, lý thuyết ô tô, truyền lực, điện ô tô và chế tạo phụ tùng.',
      lessons: [
        {
          index: 0,
          code: 'DL-01',
          title: 'Bài 1: Nguyên lý Động cơ Đốt trong (Otto & Diesel)',
          duration: '45 phút',
          topics: ['Chu trình công tác 4 kỳ', 'Tỷ số nén & đồ thị công', 'Công suất, mô-men & hiệu suất nhiệt'],
          objective: 'Phân tích đặc tính nhiệt động và thông số làm việc của động cơ đốt trong.'
        },
        {
          index: 1,
          code: 'DL-02',
          title: 'Bài 2: Hệ thống Nhiên liệu, Đánh lửa & Khí nạp/xả',
          duration: '45 phút',
          topics: ['Phun xăng điện tử EFI', 'Hệ thống Common Rail Diesel', 'Turbocharger & xử lý khí thải'],
          objective: 'Nắm vững nguyên lý hòa khí, điều khiển phun nhiên liệu và giảm phát thải.'
        },
        {
          index: 2,
          code: 'DL-03',
          title: 'Bài 3: Lý thuyết Ô tô & Động lực học chuyển động',
          duration: '60 phút',
          topics: ['Lực kéo tiếp tuyến', 'Lực cản lăn, cản gió, cản dốc', 'Cân bằng công suất & ổn định xe'],
          objective: 'Tính toán khả năng tăng tốc, leo dốc và ổn định động lực học của ô tô.'
        },
        {
          index: 3,
          code: 'DL-04',
          title: 'Bài 4: Hệ thống Truyền lực (Ly hợp, Hộp số, Vi sai)',
          duration: '60 phút',
          topics: ['Ly hợp ma sát khô', 'Hộp số cơ khí, AT & CVT', 'Truyền lực chính, vi sai & bán trục'],
          objective: 'Tính toán tỷ số truyền và chẩn đoán hư hỏng cơ bản cụm truyền lực.'
        },
        {
          index: 4,
          code: 'DL-05',
          title: 'Bài 5: Hệ thống Phanh, Lái & Treo hiện đại',
          duration: '60 phút',
          topics: ['Phanh thủy lực & khí nén', 'Hệ thống ABS, EBD & ESP', 'Trợ lực lái EPS & treo độc lập'],
          objective: 'Phân tích kết cấu an toàn chủ động và cân chỉnh góc đặt bánh xe.'
        },
        {
          index: 5,
          code: 'DL-06',
          title: 'Bài 6: Điện - Điện tử Ô tô & Chẩn đoán OBD-II',
          duration: '60 phút',
          topics: ['Hệ thống khởi động & nạp', 'Mạng giao tiếp CAN Bus', 'Đọc mã lỗi DTC & dữ liệu động'],
          objective: 'Sử dụng máy chẩn đoán OBD-II để khoanh vùng và xử lý pan bệnh điện ô tô.'
        },
        {
          index: 6,
          code: 'DL-07',
          title: 'Bài 7: Công nghệ Chế tạo & Bảo dưỡng Phụ tùng Ô tô',
          duration: '75 phút',
          topics: ['Gia công trục khuỷu & thanh truyền', 'Nhiệt luyện & mài tinh piston/xi-lanh', 'Kiểm tra khuyết tật & nghiệm thu'],
          objective: 'Lập quy trình chế tạo, phục hồi chi tiết động cơ và kiểm tra chất lượng đầu ra.'
        }
      ]
    }
  ]);

  function defaultEscapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTrack(trackId) {
    if (trackId === null || trackId === undefined) return TRACKS[0];
    const key = String(trackId).trim().toLowerCase();
    const matched = TRACKS.find(
      (t) =>
        t.id.toLowerCase() === key ||
        String(t.trackNumber) === key ||
        String(t.courseId) === key ||
        `track-${t.trackNumber}` === key ||
        t.title.toLowerCase() === key
    );
    if (matched) return matched;
    const numeric = Number(trackId);
    if (Number.isInteger(numeric) && numeric >= 0 && numeric < TRACKS.length) {
      return TRACKS[numeric];
    }
    return TRACKS[0];
  }

  function formatDateTime(ts) {
    if (!ts) return '—';
    const date = new Date(ts);
    if (Number.isNaN(date.getTime())) return '—';
    try {
      return date.toLocaleString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return date.toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function normalizeScore(rawScore) {
    if (typeof rawScore !== 'number' || Number.isNaN(rawScore)) return null;
    if (rawScore > 10 && rawScore <= 100) {
      return Number((rawScore / 10).toFixed(1));
    }
    return Number(Math.max(0, Math.min(10, rawScore)).toFixed(1));
  }

  function formatExamHistory(trackId, state) {
    const track = getTrack(trackId);
    const safeState = state && typeof state === 'object' ? state : {};
    const courseCompleted =
      (safeState.completedExercises && safeState.completedExercises[track.courseId]) || {};
    const pendingAttempts = Array.isArray(safeState.pendingAttempts)
      ? safeState.pendingAttempts.filter((a) => a && Number(a.courseId) === track.courseId)
      : [];

    const lessons = track.lessons.map((lesson) => {
      const entry = courseCompleted[lesson.index] || courseCompleted[String(lesson.index)] || null;
      const completed = Boolean(entry);
      const score = entry ? normalizeScore(entry.score) : null;
      const passedScore = score !== null && score >= PASS_CRITERIA.minAvgScore;
      const completedAt = entry && entry.completedAt ? entry.completedAt : null;

      return {
        index: lesson.index,
        code: lesson.code,
        title: lesson.title,
        duration: lesson.duration,
        topics: lesson.topics,
        objective: lesson.objective,
        completed,
        score,
        scoreText: score !== null ? `${score.toFixed(1)}/10` : '—',
        passedScore,
        completedAt,
        completedAtText: formatDateTime(completedAt),
        statusText: completed
          ? score === null
            ? 'Đã hoàn thành'
            : passedScore
              ? 'Đạt chuẩn'
              : 'Dưới 7.0'
          : 'Chưa học'
      };
    });

    const completedLessons = lessons.filter((l) => l.completed);
    const scoredValues = completedLessons
      .map((l) => l.score)
      .filter((s) => typeof s === 'number' && !Number.isNaN(s));

    const extraEntries = Object.entries(courseCompleted)
      .filter(([idx]) => Number(idx) >= PASS_CRITERIA.totalLessons)
      .map(([idx, entry]) => ({
        index: Number(idx),
        score: entry ? normalizeScore(entry.score) : null,
        completedAt: entry ? entry.completedAt : null
      }));

    const allCompletedCount = completedLessons.length + extraEntries.length;
    const allScores = scoredValues.concat(
      extraEntries.map((e) => e.score).filter((s) => typeof s === 'number')
    );

    const avgScore = allScores.length
      ? Number((allScores.reduce((sum, v) => sum + v, 0) / allScores.length).toFixed(1))
      : null;

    const meetsCompleted = allCompletedCount >= PASS_CRITERIA.minCompleted;
    const meetsAvgScore = avgScore !== null && avgScore >= PASS_CRITERIA.minAvgScore;
    const eligible = meetsCompleted && meetsAvgScore;

    const recentAttempts = pendingAttempts
      .slice()
      .sort((a, b) => (b.timestamp || b.submittedAt || 0) - (a.timestamp || a.submittedAt || 0))
      .slice(0, 5)
      .map((attempt) => {
        const s = normalizeScore(attempt.score);
        return {
          exerciseIdx: Number.isInteger(attempt.exerciseIdx) ? attempt.exerciseIdx : 0,
          label:
            attempt.exerciseTitle ||
            `Bài ${(Number.isInteger(attempt.exerciseIdx) ? attempt.exerciseIdx : 0) + 1}`,
          scoreText: s !== null ? `${s.toFixed(1)}/10` : 'Chờ chấm',
          timeText: formatDateTime(attempt.timestamp || attempt.submittedAt)
        };
      });

    return {
      trackId: track.id,
      trackNumber: track.trackNumber,
      courseId: track.courseId,
      title: track.title,
      certName: track.certName,
      passCriteria: PASS_CRITERIA,
      completedCount: allCompletedCount,
      syllabusCompletedCount: completedLessons.length,
      avgScore,
      avgScoreText: avgScore !== null ? `${avgScore.toFixed(1)}/10` : '—',
      meetsCompleted,
      meetsAvgScore,
      eligible,
      lessons,
      recentAttempts
    };
  }

  function renderSyllabusHtml(trackId, state, escapeHtml) {
    const esc = typeof escapeHtml === 'function' ? escapeHtml : defaultEscapeHtml;
    const track = getTrack(trackId);
    const history = formatExamHistory(track.id, state);

    const criteriaStatusText = history.eligible
      ? 'Đủ điều kiện cấp chứng chỉ'
      : !history.meetsCompleted
        ? `Cần thêm ${Math.max(0, PASS_CRITERIA.minCompleted - history.completedCount)} bài`
        : 'Cần điểm TB ≥ 7.0/10';

    const criteriaBadgeClass = history.eligible ? 'badge-pill' : 'badge-pill warn';

    const lessonsHtml = history.lessons
      .map((lesson) => {
        const statusPillClass = !lesson.completed
          ? 'badge-pill warn'
          : lesson.score !== null && !lesson.passedScore
            ? 'badge-pill warn'
            : 'badge-pill';
        const topicsHtml = lesson.topics
          .map((t) => `<span style="display:inline-block; background:var(--bg-soft, #f8fafc); border:1px solid var(--border, #e2e8f0); border-radius:6px; padding:2px 8px; font-size:0.78rem; margin:2px 4px 2px 0;">${esc(t)}</span>`)
          .join('');

        return `
          <div class="doc-item" data-lesson-idx="${esc(lesson.index)}" style="flex-direction:column; align-items:stretch; gap:8px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
              <div>
                <div style="font-weight:700; font-size:0.95rem;">${esc(lesson.title)}</div>
                <div style="font-size:0.82rem; color:var(--muted, #64748b); margin-top:2px;">
                  Mã: <strong>${esc(lesson.code)}</strong> · Thời lượng: ${esc(lesson.duration)} · Mục tiêu: ${esc(lesson.objective)}
                </div>
              </div>
              <span class="${statusPillClass}">${esc(lesson.statusText)}</span>
            </div>
            <div>${topicsHtml}</div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; font-size:0.82rem; color:var(--muted, #64748b); border-top:1px dashed var(--border, #e2e8f0); padding-top:6px;">
              <span>Điểm bài thi: <strong style="color:var(--text, #0f172a);">${esc(lesson.scoreText)}</strong></span>
              <span>Hoàn thành lúc: <strong>${esc(lesson.completedAtText)}</strong></span>
            </div>
          </div>
        `;
      })
      .join('');

    const attemptsHtml = history.recentAttempts.length
      ? `
        <div class="competency-box" style="margin-top:14px;">
          <div style="font-weight:700; margin-bottom:8px;">Lịch sử nộp bài gần đây</div>
          <ul style="margin:0; padding-left:18px; font-size:0.84rem; display:grid; gap:4px;">
            ${history.recentAttempts
              .map(
                (att) =>
                  `<li><strong>${esc(att.label)}</strong> — Điểm: <strong>${esc(att.scoreText)}</strong> · Thời gian: ${esc(att.timeText)}</li>`
              )
              .join('')}
          </ul>
        </div>
      `
      : '';

    return `
      <section class="syllabus-section" data-track-id="${esc(track.id)}" aria-label="Giáo trình và Lịch sử thi ${esc(track.title)}">
        <div class="competency-box" style="margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:6px;">
            <div>
              <div style="font-weight:800; font-size:1.05rem;">Giáo trình 7 bài · ${esc(track.title)}</div>
              <div style="font-size:0.85rem; color:var(--muted, #64748b); margin-top:2px;">${esc(track.description)}</div>
            </div>
            <span class="${criteriaBadgeClass}">${esc(criteriaStatusText)}</span>
          </div>
          <div style="display:flex; gap:14px; flex-wrap:wrap; font-size:0.84rem; margin-top:8px;">
            <span>Điều kiện đạt: <strong>≥ ${esc(PASS_CRITERIA.minCompleted)} bài</strong> &amp; <strong>Điểm TB ≥ ${esc(PASS_CRITERIA.minAvgScore.toFixed(1))}/10</strong></span>
            <span>Tiến độ hiện tại: <strong>${esc(history.completedCount)}/${esc(PASS_CRITERIA.totalLessons)} bài</strong></span>
            <span>Điểm TB: <strong>${esc(history.avgScoreText)}</strong></span>
          </div>
        </div>

        <div class="doc-list">
          ${lessonsHtml}
        </div>
        ${attemptsHtml}
      </section>
    `;
  }

  const api = {
    version: '1.0.0',
    passCriteria: PASS_CRITERIA,
    tracks: TRACKS,
    getTrack,
    formatExamHistory,
    renderSyllabusHtml
  };

  if (typeof window !== 'undefined') {
    window.MECHDRIVE_SYLLABUS = api;
  }
  if (typeof globalThis !== 'undefined') {
    globalThis.MECHDRIVE_SYLLABUS = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
