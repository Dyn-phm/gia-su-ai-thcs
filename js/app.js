/* ============================================================================
 * GIA SƯ AI THCS — BỘ ĐIỀU PHỐI GIAO DIỆN, HỌC TẬP TƯƠNG TÁC & AI MIỄN PHÍ
 * Tầng 1: Bộ giải chính xác 100% (Toán, Hóa, Lý, Tiếng Anh)
 * Tầng 2: Kho tri thức sư phạm Lớp 6–9 + Sổ tay cá nhân + Tìm kiếm mờ tiếng Việt
 * Tầng 3: Tra cứu Wikipedia Tiếng Việt miễn phí (0 Token, 0 Key)
 * Tầng 4: Tùy chọn AI nội bộ WebLLM (Qwen2.5 chạy trực tiếp bằng WebGPU, 0đ)
 * ============================================================================ */

(function () {
  'use strict';

  const Solvers = window.GiaSuSolvers;
  const KB = window.GiaSuKB;
  const STORAGE_KEY = 'giasu_thcs_free_v1';

  // --------------------------------------------------------------------------
  // TRẠNG THÁI ỨNG DỤNG & LƯU TRỮ LOCALSTORAGE
  // --------------------------------------------------------------------------

  function loadSavedData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* bỏ qua lỗi storage */ }
    return {};
  }

  const saved = loadSavedData();

  const state = {
    grade: saved.grade || '6',
    subject: saved.subject || 'all',
    style: saved.style || 'tutor',          // 'tutor' | 'friendly' | 'concise'
    hubTab: 'library',                      // 'library' | 'tools' | 'quiz' | 'notebook'
    studentName: saved.studentName || null,
    xp: typeof saved.xp === 'number' ? saved.xp : 0,
    statsAsked: typeof saved.statsAsked === 'number' ? saved.statsAsked : 0,
    statsQuizRight: typeof saved.statsQuizRight === 'number' ? saved.statsQuizRight : 0,
    bookmarks: Array.isArray(saved.bookmarks) ? saved.bookmarks : [],
    customNotes: Array.isArray(saved.customNotes) ? saved.customNotes : [],
    messages: [],
    isThinking: false,
    quizQuestions: [],
    quizAnswers: {},
    // Tùy chọn AI nội bộ WebLLM
    webllmEngine: null,
    webllmEnabled: false,
    webllmLoading: false
  };

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        grade: state.grade,
        subject: state.subject,
        style: state.style,
        studentName: state.studentName,
        xp: state.xp,
        statsAsked: state.statsAsked,
        statsQuizRight: state.statsQuizRight,
        bookmarks: state.bookmarks,
        customNotes: state.customNotes
      }));
    } catch (e) { /* bỏ qua */ }
  }

  // --------------------------------------------------------------------------
  // THAM CHIẾU DOM
  // --------------------------------------------------------------------------

  const els = {
    gradeSelect: document.getElementById('grade-select'),
    styleSelect: document.getElementById('style-select'),
    headerXp: document.getElementById('header-xp'),
    btnLocalAi: document.getElementById('btn-local-ai'),
    localAiDot: document.getElementById('local-ai-dot'),
    localAiLabel: document.getElementById('local-ai-label'),
    btnResetChat: document.getElementById('btn-reset-chat'),
    subjectBar: document.getElementById('subject-bar'),
    mobileTabChat: document.getElementById('mobile-tab-chat'),
    mobileTabHub: document.getElementById('mobile-tab-hub'),
    paneChat: document.getElementById('pane-chat'),
    paneHub: document.getElementById('pane-hub'),
    statusBannerText: document.getElementById('status-banner-text'),
    btnStopSpeak: document.getElementById('btn-stop-speak'),
    turnCounter: document.getElementById('turn-counter'),
    chatMessages: document.getElementById('chat-messages'),
    quickPromptLabel: document.getElementById('quick-prompt-label'),
    quickPrompts: document.getElementById('quick-prompts'),
    chatForm: document.getElementById('chat-form'),
    chatInput: document.getElementById('chat-input'),
    btnVoiceInput: document.getElementById('btn-voice-input'),
    btnSend: document.getElementById('btn-send'),
    // Hub
    librarySearch: document.getElementById('library-search'),
    libraryGradeOnly: document.getElementById('library-grade-only'),
    libraryCount: document.getElementById('library-count'),
    libraryList: document.getElementById('library-list'),
    toolMathInput: document.getElementById('tool-math-input'),
    toolMathBtn: document.getElementById('tool-math-btn'),
    toolGcdInput: document.getElementById('tool-gcd-input'),
    toolGcdBtn: document.getElementById('tool-gcd-btn'),
    toolChemInput: document.getElementById('tool-chem-input'),
    toolChemBtn: document.getElementById('tool-chem-btn'),
    toolVerbSearch: document.getElementById('tool-verb-search'),
    toolVerbList: document.getElementById('tool-verb-list'),
    quizSubtitle: document.getElementById('quiz-subtitle'),
    btnNewQuiz: document.getElementById('btn-new-quiz'),
    quizContainer: document.getElementById('quiz-container'),
    statXp: document.getElementById('stat-xp'),
    statAsked: document.getElementById('stat-asked'),
    statQuiz: document.getElementById('stat-quiz'),
    bookmarkCount: document.getElementById('bookmark-count'),
    bookmarksList: document.getElementById('bookmarks-list'),
    addNoteForm: document.getElementById('add-note-form'),
    noteKeyword: document.getElementById('note-keyword'),
    noteContent: document.getElementById('note-content'),
    customNotesList: document.getElementById('custom-notes-list'),
    // Modal WebLLM
    localAiModal: document.getElementById('local-ai-modal'),
    btnCloseAiModal: document.getElementById('btn-close-ai-modal'),
    webgpuSupportBadge: document.getElementById('webgpu-support-badge'),
    webllmModelSelect: document.getElementById('webllm-model-select'),
    webllmProgressWrap: document.getElementById('webllm-progress-wrap'),
    webllmProgressBar: document.getElementById('webllm-progress-bar'),
    webllmProgressText: document.getElementById('webllm-progress-text'),
    btnEnableWebllm: document.getElementById('btn-enable-webllm'),
    btnDisableWebllm: document.getElementById('btn-disable-webllm'),
    toast: document.getElementById('toast')
  };

  // --------------------------------------------------------------------------
  // TIỆN ÍCH GIAO DIỆN & GIỌNG NÓI (TTS / STT MIỄN PHÍ CỦA TRÌNH DUYỆT)
  // --------------------------------------------------------------------------

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('opacity-0');
    els.toast.classList.add('opacity-100');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('opacity-100');
      els.toast.classList.add('opacity-0');
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function addXP(points) {
    state.xp += points;
    persistState();
    renderStats();
  }

  function speakText(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt của em chưa hỗ trợ đọc giọng nói');
      return;
    }
    window.speechSynthesis.cancel();
    const clean = text.replace(/[#*_`]/g, '').replace(/\n+/g, '. ');
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'vi-VN';
    utter.rate = 0.98;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) utter.voice = viVoice;
    utter.onstart = () => els.btnStopSpeak.classList.remove('hidden');
    utter.onend = () => els.btnStopSpeak.classList.add('hidden');
    utter.onerror = () => els.btnStopSpeak.classList.add('hidden');
    window.speechSynthesis.speak(utter);
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    els.btnStopSpeak.classList.add('hidden');
  }

  // --------------------------------------------------------------------------
  // TẦNG 3: TRA CỨU WIKIPEDIA TIẾNG VIỆT MIỄN PHÍ (0 TOKEN, 0 API KEY)
  // --------------------------------------------------------------------------

  async function lookupVietnameseWikipedia(rawQuery) {
    // Rút gọn cụm từ hỏi thừa để tìm tiêu đề Wikipedia chính xác hơn
    const cleaned = rawQuery
      .replace(/^(cho em hỏi|cho mình hỏi|giải thích|hãy giải thích|hỏi về|tìm hiểu về|nói về|kể về)\s+/i, '')
      .replace(/\s+(là gì|là ai|ở đâu|như thế nào|ra sao|có nghĩa là gì|nghĩa là gì)\??$/i, '')
      .replace(/[?!.]+$/, '')
      .trim();

    if (cleaned.length < 2) return null;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);

    try {
      const searchUrl = `https://vi.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleaned)}&srlimit=3&format=json&origin=*`;
      const sRes = await fetch(searchUrl, { signal: controller.signal });
      if (!sRes.ok) return null;
      const sData = await sRes.json();
      const firstHit = sData?.query?.search?.[0];
      if (!firstHit || !firstHit.title) return null;

      const summaryUrl = `https://vi.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(firstHit.title)}`;
      const sumRes = await fetch(summaryUrl, { signal: controller.signal });
      if (!sumRes.ok) return null;
      const sumData = await sumRes.json();
      if (!sumData.extract || sumData.type === 'disambiguation') return null;

      // Chia đoạn tóm tắt thành các ý ngắn gọn, dễ đọc cho học sinh THCS
      const sentences = sumData.extract
        .split(/(?<=[.!?])\s+/)
        .map(s => s.trim())
        .filter(Boolean);

      const quick = sentences[0] || sumData.extract;
      const keyPoints = sentences.slice(1, 5);

      return {
        id: 'wiki-' + Date.now(),
        subjectName: 'Tra cứu tri thức xác thực • Wikipedia VN',
        title: sumData.title,
        quick,
        simpleAnalogy: `Nói ngắn gọn nhất để dễ nhớ: ${quick}`,
        steps: keyPoints.length > 0 ? keyPoints : ['Em có thể đặt câu hỏi chi tiết hơn về nội dung em đang học trên lớp để gia sư tóm ý nhé!'],
        example: sumData.description ? `Phân loại chủ đề: ${sumData.description}.` : `Nguồn tham khảo miễn phí: Wikipedia Tiếng Việt (${sumData.title}).`,
        mistake: 'Khi làm bài kiểm tra trên lớp, nhớ đối chiếu thêm tên gọi và mốc kiến thức đúng theo sách giáo khoa của lớp em nhé!',
        tip: 'Mẹo học nhanh: Đọc câu "Hiểu nhanh" ở trên rồi tự diễn đạt lại bằng 1 câu của riêng mình là nhớ lâu gấp đôi!',
        sourceUrl: sumData?.content_urls?.desktop?.page || null
      };
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  // --------------------------------------------------------------------------
  // TẦNG 4: AI MÔ HÌNH NGÔN NGỮ NỘI BỘ (WEBLLM / WEBGPU — 100% MIỄN PHÍ 0Đ)
  // --------------------------------------------------------------------------

  async function initLocalWebLLM() {
    if (state.webllmLoading) return;
    if (!navigator.gpu) {
      showToast('Trình duyệt/máy chưa hỗ trợ WebGPU — vẫn dùng mượt Chế độ Tức thì!');
      return;
    }

    const modelId = els.webllmModelSelect.value;
    state.webllmLoading = true;
    els.btnEnableWebllm.disabled = true;
    els.webllmProgressWrap.classList.remove('hidden');
    els.webllmProgressBar.style.width = '5%';
    els.webllmProgressText.textContent = 'Đang nạp thư viện WebLLM từ CDN...';

    try {
      const webllm = await import('https://esm.run/@mlc-ai/web-llm');
      const engine = await webllm.CreateMLCEngine(modelId, {
        initProgressCallback: (report) => {
          const pct = Math.min(100, Math.max(5, Math.round((report.progress || 0) * 100)));
          els.webllmProgressBar.style.width = `${pct}%`;
          els.webllmProgressText.textContent = report.text || `Đang tải mô hình (${pct}%)...`;
        }
      });

      state.webllmEngine = engine;
      state.webllmEnabled = true;
      els.webllmProgressBar.style.width = '100%';
      els.webllmProgressText.textContent = `Đã sẵn sàng! Mô hình ${modelId} đang chạy hoàn toàn trên máy của em.`;
      els.btnDisableWebllm.classList.remove('hidden');
      updateLocalAiBadge();
      showToast('🎉 Đã bật AI Nội Bộ miễn phí thành công!');
    } catch (err) {
      els.webllmProgressText.textContent = `Không thể khởi chạy WebGPU (${err.message}). Chế độ Tức thì vẫn hoạt động bình thường!`;
      showToast('Không thể bật WebGPU — tự động giữ Chế độ Tức thì');
    } finally {
      state.webllmLoading = false;
      els.btnEnableWebllm.disabled = false;
    }
  }

  async function askLocalWebLLM(userQuestion) {
    if (!state.webllmEngine || !state.webllmEnabled) return null;
    const subjObj = KB.SUBJECTS.find(s => s.id === state.subject) || KB.SUBJECTS[0];
    const styleNote = state.style === 'concise'
      ? 'Trả lời cực kỳ ngắn gọn trong 4-5 dòng.'
      : (state.style === 'friendly' ? 'Xưng anh/chị - em vui vẻ, gần gũi.' : 'Xưng cô/gia sư - em nhẹ nhàng, tận tâm.');

    const sysPrompt = `Bạn là Gia sư AI dạy học sinh THCS Việt Nam (Lớp ${state.grade}, môn ${subjObj.label}). ${styleNote}
Hãy giải thích bằng tiếng Việt thật đơn giản, chính xác, chia rõ 3 ý:
1) Hiểu nhanh trong 1-2 câu dễ hình dung
2) Kiến thức / Các bước làm rõ ràng
3) Ví dụ ngắn gọn & Mẹo nhớ.
Nếu không chắc chắn tuyệt đối về một số liệu, hãy nói rõ chứ không tự bịa.`;

    const recentMsgs = state.messages
      .slice(-4)
      .map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.plainText || m.content || '' }));

    const reply = await state.webllmEngine.chat.completions.create({
      messages: [
        { role: 'system', content: sysPrompt },
        ...recentMsgs,
        { role: 'user', content: userQuestion }
      ],
      temperature: 0.25,
      max_tokens: 550
    });

    return reply?.choices?.[0]?.message?.content || null;
  }

  function updateLocalAiBadge() {
    if (state.webllmEnabled && state.webllmEngine) {
      els.localAiDot.className = 'w-2 h-2 rounded-full bg-indigo-600 animate-pulse';
      els.localAiLabel.textContent = 'AI Nội Bộ ON';
      els.btnLocalAi.className = 'px-2.5 py-1.5 text-xs font-bold rounded-xl border border-indigo-500 bg-indigo-600 text-white transition-colors flex items-center gap-1.5 shadow-sm';
    } else {
      els.localAiDot.className = 'w-2 h-2 rounded-full bg-emerald-500';
      els.localAiLabel.textContent = 'AI Tức thì';
      els.btnLocalAi.className = 'px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors flex items-center gap-1.5';
    }
  }

  // --------------------------------------------------------------------------
  // BỘ ĐỊNH DẠNG BÀI GIẢNG THEO PHONG CÁCH GIA SƯ
  // --------------------------------------------------------------------------

  function buildTutorReplyFromLesson(lesson, engineTag) {
    const nameGreeting = state.studentName ? ` ${state.studentName}` : '';
    let greeting = '';
    if (state.style === 'friendly') {
      greeting = `Chào${nameGreeting} lớp ${state.grade} nhé! Câu này cực dễ hiểu, để anh/chị giải ngố nhanh gọn cho em:`;
    } else if (state.style === 'tutor') {
      greeting = `Chào em${nameGreeting} (Lớp ${state.grade})! Chúng ta cùng tìm hiểu từng bước thật dễ nhớ nhé:`;
    }

    const isConcise = state.style === 'concise';
    const structured = {
      lessonId: lesson.id || ('gen-' + Date.now()),
      greeting: isConcise ? null : greeting,
      badge: lesson.subjectName || `Lớp ${state.grade}`,
      title: lesson.title,
      quick: lesson.quick,
      simpleAnalogy: lesson.simpleAnalogy || null,
      steps: isConcise ? (lesson.steps || []).slice(0, 3) : (lesson.steps || []),
      example: lesson.example || null,
      mistake: isConcise ? null : (lesson.mistake || null),
      tip: lesson.tip || null,
      quiz: lesson.quiz || null,
      practiceType: lesson.practiceType || null,
      sourceUrl: lesson.sourceUrl || null,
      engineTag: engineTag || 'Chính xác 100% • Miễn phí'
    };

    const plainText = [
      structured.title,
      structured.quick,
      ...(structured.steps || []),
      structured.example || '',
      structured.tip || ''
    ].filter(Boolean).join('\n');

    return { structured, plainText };
  }

  // --------------------------------------------------------------------------
  // ĐƯỜNG ỐNG XỬ LÝ CÂU HỎI 4 TẦNG (CHÍNH XÁC NHẤT, KHÔNG CẦN TOKEN)
  // --------------------------------------------------------------------------

  async function processQuestion(userText) {
    const lower = userText.toLowerCase().trim();
    const norm = KB.normalizeVietnamese(userText);

    // 0. Chào hỏi & Nhớ tên học sinh
    const nameMatch = userText.match(/(?:em tên là|mình tên là|tôi tên là|tên em là|gọi em là)\s+([\p{L}\s]{1,20})/iu);
    if (nameMatch && nameMatch[1]) {
      state.studentName = nameMatch[1].trim().split(/\s+/).slice(0, 2).join(' ');
      persistState();
      return {
        plainText: `Rất vui được đồng hành cùng ${state.studentName} (Lớp ${state.grade})! 🌟 Em cứ hỏi bài bất kỳ môn nào — Toán, Ngữ văn, Tiếng Anh, KHTN (Lý–Hóa–Sinh), Lịch sử & Địa lý, Tin học hay GDCD. Mình luôn ở đây giải thích thật dễ hiểu cho ${state.studentName}!`,
        meta: 'Gia sư đã ghi nhớ tên em'
      };
    }

    if (/^(xin chao|chao|hello|hi|chao co|chao anh|chao gia su)\b/.test(norm) && norm.split(' ').length <= 5) {
      const nameStr = state.studentName ? ` ${state.studentName}` : '';
      return {
        plainText: `Chào${nameStr} (Lớp ${state.grade})! 👋 Hôm nay em muốn ôn bài hay giải bài tập môn nào? Em có thể gõ thẳng bài toán (vd: 3(x-2)=x+8), phương trình hóa học (vd: Fe + O2 -> Fe3O4), hoặc bấm chọn môn học ở thanh trên nhé!`,
        meta: 'Gia sư AI THCS sẵn sàng'
      };
    }

    // 0.5 Tìm trong Thẻ ghi nhớ cá nhân của chính học sinh
    for (const note of state.customNotes) {
      const nKw = KB.normalizeVietnamese(note.keyword);
      if (nKw && (norm.includes(nKw) || nKw.includes(norm) && norm.length >= 3)) {
        return buildTutorReplyFromLesson({
          id: note.id,
          subjectName: '📝 Sổ tay cá nhân của em',
          title: note.keyword,
          quick: note.content,
          steps: ['Đây là thẻ kiến thức em đã tự lưu trong Sổ tay ôn tập.'],
          tip: 'Việc tự viết lại kiến thức bằng lời của chính mình giúp nhớ lâu tới 90%!'
        }, 'Từ Sổ tay của em • 0 Token');
      }
    }

    // TẦNG 1: Bộ giải thuật toán chính xác 100% (Toán • Hóa • Lý • Tiếng Anh)
    const exactSolution = Solvers.solveAny(userText);
    if (exactSolution) {
      return buildTutorReplyFromLesson(exactSolution, '⚡ Bộ giải chính xác 100% • Offline');
    }

    // TẦNG 2: Kho tri thức sư phạm THCS Lớp 6–9 (Tìm kiếm thông minh không dấu + đồng nghĩa)
    const kbResult = KB.searchKnowledgeBase(userText, state.subject, state.grade);
    if (kbResult.best) {
      const reply = buildTutorReplyFromLesson(kbResult.best, '📚 Chuẩn chương trình THCS • 0 Token');
      reply.related = kbResult.related;
      return reply;
    }

    // TẦNG 4 (nếu học sinh đã bật AI Nội Bộ WebGPU): dùng Qwen2.5 chạy trực tiếp trên máy
    if (state.webllmEnabled && state.webllmEngine) {
      try {
        const aiText = await askLocalWebLLM(userText);
        if (aiText) {
          return {
            plainText: aiText,
            meta: `🤖 AI Nội Bộ (WebGPU • Miễn phí 0đ) • Lớp ${state.grade}`,
            related: kbResult.related
          };
        }
      } catch (e) { /* Rơi xuống Tầng 3 nếu WebLLM gặp lỗi */ }
    }

    // TẦNG 3: Tra cứu mở miễn phí từ Wikipedia Tiếng Việt (0 Token, 0 Key)
    const wikiLesson = await lookupVietnameseWikipedia(userText);
    if (wikiLesson) {
      const reply = buildTutorReplyFromLesson(wikiLesson, '🌐 Tra cứu xác thực Wikipedia VN • 0 Token');
      reply.related = kbResult.related;
      return reply;
    }

    // FALLBACK SƯ PHẠM THÔNG MINH (khi câu hỏi quá mơ hồ hoặc mất mạng hoàn toàn)
    const subjObj = KB.SUBJECTS.find(s => s.id === state.subject) || KB.SUBJECTS[0];
    const fallbackLesson = {
      id: 'fallback-' + Date.now(),
      subjectName: `${subjObj.label} • Lớp ${state.grade}`,
      title: `Hướng dẫn tư duy cho câu hỏi: "${userText}"`,
      quick: `Để gia sư giải chính xác nhất câu này, em hãy viết rõ thêm dữ kiện hoặc từ khóa chính nhé! Trong lúc đó, em có thể áp dụng 3 bước tự gỡ bài chuẩn học sinh giỏi dưới đây:`,
      steps: [
        'Bước 1 (Gạch chân từ khóa / số liệu): Đề bài đã cho con số, công thức hay tên tác phẩm/sự kiện nào?',
        'Bước 2 (Xác định dạng bài): Nếu là Toán/Hóa/Lý, hãy gõ trực tiếp phép tính hoặc phương trình (vd: "2x + 5 = 17", "Al + O2 -> Al2O3", "U = 12V, R = 4 ôm tính I").',
        'Bước 3 (Mở rộng sức mạnh miễn phí): Em có thể xem danh sách 30+ bài học ở cột "📚 Bài học" bên phải hoặc bấm nút "AI Tức thì" ở góc trên để bật AI Nội Bộ WebGPU giải mọi bài tự luận mở!'
      ],
      example: `Ví dụ cách hỏi gia sư hiểu ngay:\n• "Giải x^2 - 5x + 6 = 0"\n• "Tìm ƯCLN và BCNN của 24 và 36"\n• "Cân bằng Fe + O2 -> Fe3O4"\n• "Phân biệt ẩn dụ và hoán dụ"\n• "Nguyễn Du là ai?"`,
      tip: 'Hỏi càng cụ thể (kèm số liệu hoặc tên bài học), gia sư giải thích càng chi tiết và chính xác!'
    };
    const fbReply = buildTutorReplyFromLesson(fallbackLesson, '🧭 Hướng dẫn tư duy • Miễn phí');
    fbReply.related = kbResult.related;
    return fbReply;
  }

  // --------------------------------------------------------------------------
  // RENDER GIAO DIỆN CHAT & THẺ BÀI GIẢNG TƯƠNG TÁC
  // --------------------------------------------------------------------------

  function renderStructuredCard(s, msgIndex) {
    const isBookmarked = state.bookmarks.some(b => b.id === s.lessonId);
    const stepsHtml = (s.steps || []).map(st => `<li class="leading-relaxed whitespace-pre-line">${escapeHtml(st)}</li>`).join('');

    let quizHtml = '';
    if (s.quiz) {
      const letters = ['A', 'B', 'C', 'D'];
      const answeredIdx = s.quizAnswered;
      quizHtml = `
        <div class="p-3 rounded-xl bg-violet-50/80 border border-violet-200 space-y-2">
          <div class="text-xs font-bold text-violet-900">🧩 Thử sức ngay (+10 ⭐):</div>
          <p class="text-xs sm:text-sm font-medium text-slate-800">${escapeHtml(s.quiz.q)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            ${s.quiz.options.map((opt, idx) => {
              let cls = 'bg-white hover:bg-violet-100/70 border-violet-200 text-slate-800';
              if (typeof answeredIdx === 'number') {
                if (idx === s.quiz.correct) {
                  cls = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold';
                } else if (idx === answeredIdx) {
                  cls = 'bg-rose-100 border-rose-400 text-rose-900';
                } else {
                  cls = 'bg-white/60 border-slate-200 text-slate-400';
                }
              }
              return `
                <button type="button" data-inline-quiz="${msgIndex}" data-opt="${idx}" ${typeof answeredIdx === 'number' ? 'disabled' : ''}
                  class="inline-quiz-opt text-left px-2.5 py-2 rounded-lg border text-xs transition-all flex items-start gap-2 ${cls}">
                  <span class="font-bold shrink-0">${letters[idx]}.</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${typeof answeredIdx === 'number' ? `
            <div class="text-xs p-2 rounded-lg ${answeredIdx === s.quiz.correct ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200'}">
              <strong>${answeredIdx === s.quiz.correct ? '🎉 Chính xác! +10 ⭐' : '💡 Gợi ý sửa lại:'}</strong> ${escapeHtml(s.quiz.explain)}
            </div>
          ` : ''}
        </div>
      `;
    }

    return `
      <div class="space-y-2.5 text-sm text-slate-800">
        ${s.greeting ? `<p class="text-xs text-slate-500">${escapeHtml(s.greeting)}</p>` : ''}

        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-2 py-0.5 text-[11px] font-bold rounded-md bg-emerald-100 text-emerald-800">${escapeHtml(s.badge)}</span>
          <h3 class="font-bold text-slate-900 text-sm sm:text-[15px] leading-snug">${escapeHtml(s.title)}</h3>
        </div>

        <div class="p-3 rounded-xl bg-sky-50/90 border border-sky-200/80 text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
          <strong class="text-sky-900">💡 Hiểu nhanh:</strong> ${escapeHtml(s.quick)}
        </div>

        ${stepsHtml ? `
          <div class="space-y-1">
            <div class="text-xs font-bold text-slate-700">🪜 Kiến thức &amp; Các bước làm:</div>
            <ul class="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">${stepsHtml}</ul>
          </div>
        ` : ''}

        ${s.example ? `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
            <strong class="text-slate-900">📌 Ví dụ / Kết quả:</strong><br/>${escapeHtml(s.example)}
          </div>
        ` : ''}

        ${s.mistake ? `
          <div class="p-2.5 rounded-xl bg-rose-50/80 border border-rose-200/80 text-xs text-rose-950 leading-relaxed">
            <strong>⚠️ Cẩn thận lỗi hay sai:</strong> ${escapeHtml(s.mistake)}
          </div>
        ` : ''}

        ${s.tip ? `
          <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-950 leading-relaxed whitespace-pre-line">
            <strong>🎯 Mẹo nhớ siêu tốc:</strong> ${escapeHtml(s.tip)}
          </div>
        ` : ''}

        ${quizHtml}

        ${s.sourceUrl ? `
          <div class="text-[11px] text-slate-500">
            🔗 Nguồn xác thực: <a href="${escapeHtml(s.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="text-indigo-600 hover:underline font-medium">Đọc thêm trên Wikipedia Tiếng Việt ↗</a>
          </div>
        ` : ''}

        <!-- Thanh nút tương tác sư phạm -->
        <div class="pt-1.5 border-t border-slate-100 flex flex-wrap gap-1.5">
          ${s.simpleAnalogy ? `
            <button type="button" data-action-simple="${msgIndex}"
              class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 transition-colors">
              🌟 Giải thích dễ hơn nữa
            </button>
          ` : ''}
          ${(s.practiceType || s.quiz) ? `
            <button type="button" data-action-practice="${msgIndex}"
              class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-800 border border-violet-200 transition-colors">
              📝 Thêm 1 bài luyện tập
            </button>
          ` : ''}
          <button type="button" data-action-speak="${msgIndex}"
            class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors">
            🔊 Nghe giảng
          </button>
          <button type="button" data-action-bookmark="${msgIndex}"
            class="px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors border ${isBookmarked ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-white hover:bg-amber-50 text-slate-700 border-slate-200'}">
            ${isBookmarked ? '⭐ Đã lưu Sổ tay' : '☆ Lưu Sổ tay'}
          </button>
        </div>
      </div>
    `;
  }

  function renderMessages() {
    const userCount = state.messages.filter(m => m.role === 'user').length;
    els.turnCounter.textContent = `${userCount} câu hỏi`;

    if (state.messages.length === 0) {
      const greetingName = state.studentName ? ` ${escapeHtml(state.studentName)}` : '';
      els.chatMessages.innerHTML = `
        <div class="flex gap-2.5 items-start msg-animate">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-emerald-500 text-white flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 shadow-xs">GS</div>
          <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3.5 text-sm text-slate-700 shadow-xs max-w-[92%] space-y-2.5">
            <p class="font-bold text-slate-900 text-sm sm:text-base">Chào em${greetingName}! Mình là Gia Sư AI THCS — Miễn phí 100% 🎓</p>
            <p class="text-xs sm:text-sm leading-relaxed">
              Em <strong>không cần API Key hay Token</strong> vẫn dùng được đầy đủ sức mạnh học tập cho tất cả các môn <strong>Lớp 6–9</strong>:
            </p>
            <ul class="text-xs sm:text-sm space-y-1 list-disc pl-4 text-slate-600">
              <li><strong>Giải Toán, Hóa, Lý, Anh chính xác 100%:</strong> Phương trình bậc 1/2, hệ 2 ẩn, ƯCLN–BCNN, phân số, cân bằng PTHH, phân tử khối, định luật Ôm, động từ bất quy tắc...</li>
              <li><strong>Giải thích siêu dễ hiểu:</strong> Có ví dụ đời thường, cảnh báo lỗi hay sai, mẹo nhớ nhanh và <strong>Quiz thử sức ngay trong khung chat</strong>!</li>
              <li><strong>Tra cứu mở miễn phí:</strong> Hỏi mọi nhân vật, sự kiện lịch sử, khái niệm khoa học đều có câu trả lời xác thực.</li>
            </ul>
            <p class="text-xs text-indigo-700 bg-indigo-50 px-3 py-2 rounded-xl border border-indigo-100">
              💡 <strong>Thử ngay:</strong> Bấm một câu gợi ý bên dưới, hoặc nhắn <code class="font-mono bg-white px-1.5 py-0.5 rounded border border-indigo-200">Em tên là Minh</code> để gia sư làm quen với em nhé!
            </p>
          </div>
        </div>
      `;
      return;
    }

    let html = state.messages.map((msg, idx) => {
      if (msg.role === 'user') {
        return `
          <div class="flex justify-end msg-animate">
            <div class="bg-indigo-600 text-white rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-xs sm:text-sm shadow-xs max-w-[85%] leading-relaxed">
              ${escapeHtml(msg.content)}
            </div>
          </div>
        `;
      }

      const bodyHtml = msg.structured
        ? renderStructuredCard(msg.structured, idx)
        : `<div class="whitespace-pre-line text-xs sm:text-sm leading-relaxed text-slate-800">${escapeHtml(msg.content)}</div>`;

      const relatedHtml = (msg.related && msg.related.length > 0) ? `
        <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
          <span class="text-[11px] text-slate-400">Xem thêm liên quan:</span>
          ${msg.related.map(r => `
            <button type="button" data-open-lesson="${r.id}"
              class="open-lesson-chip px-2 py-0.5 text-[11px] font-medium rounded-full bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 transition-colors">
              ${escapeHtml(r.title)}
            </button>
          `).join('')}
        </div>
      ` : '';

      const metaText = msg.structured?.engineTag || msg.meta || '';

      return `
        <div class="flex gap-2.5 items-start msg-animate">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center text-[11px] font-extrabold shrink-0 mt-0.5 shadow-xs">GS</div>
          <div class="max-w-[92%] space-y-1 flex-1 min-w-0">
            <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-xs">
              ${bodyHtml}
            </div>
            ${metaText ? `<div class="inline-block text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200/80">${escapeHtml(metaText)}</div>` : ''}
            ${relatedHtml}
          </div>
        </div>
      `;
    }).join('');

    if (state.isThinking) {
      html += `
        <div class="flex gap-2.5 items-start msg-animate">
          <div class="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[11px] font-bold shrink-0">GS</div>
          <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-xs flex items-center gap-2 text-xs text-slate-500">
            <span>Gia sư đang suy nghĩ</span>
            <span class="flex gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 typing-dot"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 typing-dot"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 typing-dot"></span>
            </span>
          </div>
        </div>
      `;
    }

    els.chatMessages.innerHTML = html;
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
  }

  // --------------------------------------------------------------------------
  // RENDER THANH MÔN HỌC, GỢI Ý NHANH, THƯ VIỆN, CÔNG CỤ, QUIZ & SỔ TAY
  // --------------------------------------------------------------------------

  function renderSubjectBar() {
    els.subjectBar.innerHTML = KB.SUBJECTS.map(subj => {
      const active = state.subject === subj.id;
      return `
        <button type="button" data-subject="${subj.id}"
          class="subject-btn px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 border ${
            active
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-700'
          }">
          <span>${subj.icon}</span>
          <span>${escapeHtml(subj.label)}</span>
        </button>
      `;
    }).join('');
  }

  function renderHeaderAndPrompts() {
    const subjObj = KB.SUBJECTS.find(s => s.id === state.subject) || KB.SUBJECTS[0];
    const namePart = state.studentName ? ` • ${state.studentName}` : '';
    els.statusBannerText.textContent = `Đang học Lớp ${state.grade} • ${subjObj.label}${namePart}`;

    const prompts = (subjObj.promptsByGrade && subjObj.promptsByGrade[state.grade]) || subjObj.promptsByGrade['6'];
    els.quickPromptLabel.textContent = `Gợi ý nhanh (Lớp ${state.grade} • ${subjObj.label}):`;
    els.quickPrompts.innerHTML = prompts.map(p => `
      <button type="button" data-prompt="${escapeHtml(p)}"
        class="quick-prompt-btn px-2.5 py-1 text-[11px] sm:text-xs font-medium bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 rounded-full border border-slate-200 transition-colors">
        ${escapeHtml(p)}
      </button>
    `).join('');
  }

  function renderLibrary() {
    const q = KB.normalizeVietnamese(els.librarySearch.value || '');
    const gradeOnly = els.libraryGradeOnly.checked;
    const gradeNum = parseInt(state.grade, 10);

    const filtered = KB.LESSONS.filter(l => {
      if (state.subject !== 'all' && l.subject !== state.subject) return false;
      if (gradeOnly && !l.grades.includes(gradeNum)) return false;
      if (!q) return true;
      const hay = KB.normalizeVietnamese(`${l.title} ${l.keywords.join(' ')} ${l.quick}`);
      if (hay.includes(q)) return true;
      const tokens = q.split(' ').filter(t => t.length >= 2 && !['la', 'gi', 'nhu', 'the', 'nao', 'cach', 'de', 'va', 'cua'].includes(t));
      return tokens.length > 0 && tokens.every(t => hay.includes(t));
    });

    els.libraryCount.textContent = `Tìm thấy ${filtered.length} chuyên đề cốt lõi`;

    if (filtered.length === 0) {
      els.libraryList.innerHTML = `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
          Không thấy bài học nào khớp bộ lọc. Em hãy bỏ tích "Chỉ hiện Lớp đang chọn" hoặc hỏi thẳng vào khung chat nhé!
        </div>
      `;
      return;
    }

    els.libraryList.innerHTML = filtered.map(lesson => `
      <button type="button" data-open-lesson="${lesson.id}"
        class="open-lesson-card w-full text-left p-3 rounded-xl bg-white hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-300 transition-all group">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 group-hover:bg-indigo-100 text-slate-600 group-hover:text-indigo-800">
            ${escapeHtml(lesson.subjectName)}
          </span>
          <span class="text-[10px] font-semibold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">Học ngay →</span>
        </div>
        <div class="text-xs font-bold text-slate-900 leading-snug">${escapeHtml(lesson.title)}</div>
        <p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${escapeHtml(lesson.quick)}</p>
      </button>
    `).join('');
  }

  function renderVerbLookup() {
    const q = (els.toolVerbSearch.value || '').trim().toLowerCase();
    const list = Solvers.EnglishEngine.verbs.filter(v =>
      !q || v[0].includes(q) || v[1].toLowerCase().includes(q) || v[2].toLowerCase().includes(q) || v[3].toLowerCase().includes(q)
    );

    if (list.length === 0) {
      els.toolVerbList.innerHTML = `<div class="p-3 text-center text-slate-400">Không tìm thấy động từ "${escapeHtml(q)}"</div>`;
      return;
    }

    els.toolVerbList.innerHTML = list.slice(0, 40).map(([v1, v2, v3, mean]) => `
      <button type="button" data-ask-verb="${escapeHtml(v1)}"
        class="ask-verb-row w-full text-left px-2.5 py-2 hover:bg-sky-50 transition-colors flex items-center justify-between gap-2">
        <div class="font-mono text-[11px]">
          <strong class="text-sky-700">${escapeHtml(v1)}</strong>
          <span class="text-slate-400">→</span>
          <span class="text-slate-800">${escapeHtml(v2)}</span>
          <span class="text-slate-400">→</span>
          <span class="text-emerald-700 font-semibold">${escapeHtml(v3)}</span>
        </div>
        <span class="text-[11px] text-slate-500 truncate max-w-[115px]">${escapeHtml(mean)}</span>
      </button>
    `).join('');
  }

  function generateNewQuiz() {
    state.quizQuestions = KB.buildQuizSet(state.subject, state.grade, 5);
    state.quizAnswers = {};
    const subjObj = KB.SUBJECTS.find(s => s.id === state.subject) || KB.SUBJECTS[0];
    els.quizSubtitle.textContent = `5 câu hỏi Lớp ${state.grade} • ${subjObj.label}`;
    renderQuiz();
  }

  function renderQuiz() {
    if (state.quizQuestions.length === 0) generateNewQuiz();
    const letters = ['A', 'B', 'C', 'D'];
    const answeredCount = Object.keys(state.quizAnswers).length;
    const rightCount = state.quizQuestions.filter((q, i) => state.quizAnswers[i] === q.correct).length;

    let summaryBanner = '';
    if (answeredCount === state.quizQuestions.length && answeredCount > 0) {
      const msg = rightCount >= 4 ? '🏆 Xuất sắc! Em nắm kiến thức siêu chắc!' : (rightCount >= 3 ? '👍 Khá tốt! Ôn thêm 1 chút là đạt điểm 10!' : '💪 Cố lên nhé, xem lại giải thích từng câu bên dưới nào!');
      summaryBanner = `
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-950 font-semibold">
          Kết quả: Đúng ${rightCount}/${state.quizQuestions.length} câu! ${msg}
        </div>
      `;
    }

    els.quizContainer.innerHTML = summaryBanner + state.quizQuestions.map((item, qIdx) => {
      const picked = state.quizAnswers[qIdx];
      const isAnswered = typeof picked === 'number';
      return `
        <div class="p-3 rounded-xl bg-white border border-slate-200 space-y-2 shadow-2xs">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">Câu ${qIdx + 1}</span>
            <span class="text-[10px] text-slate-400">${escapeHtml(item.subjectName)}</span>
          </div>
          <p class="text-xs font-semibold text-slate-900 leading-relaxed">${escapeHtml(item.q)}</p>
          <div class="space-y-1.5">
            ${item.options.map((opt, oIdx) => {
              let cls = 'bg-slate-50 hover:bg-indigo-50 border-slate-200 text-slate-700';
              if (isAnswered) {
                if (oIdx === item.correct) cls = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold';
                else if (oIdx === picked) cls = 'bg-rose-100 border-rose-400 text-rose-900';
                else cls = 'bg-white border-slate-100 text-slate-400';
              }
              return `
                <button type="button" data-hub-quiz="${qIdx}" data-opt="${oIdx}" ${isAnswered ? 'disabled' : ''}
                  class="hub-quiz-opt w-full text-left px-2.5 py-1.5 rounded-lg border text-xs transition-all flex items-start gap-2 ${cls}">
                  <span class="font-bold">${letters[oIdx]}.</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${isAnswered ? `
            <div class="text-[11px] p-2 rounded-lg ${picked === item.correct ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'}">
              <strong>${picked === item.correct ? '✅ Đúng rồi (+10 ⭐):' : '💡 Giải thích:'}</strong> ${escapeHtml(item.explain)}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  function renderStats() {
    els.headerXp.textContent = String(state.xp);
    els.statXp.textContent = String(state.xp);
    els.statAsked.textContent = String(state.statsAsked);
    els.statQuiz.textContent = String(state.statsQuizRight);
  }

  function renderNotebook() {
    renderStats();
    els.bookmarkCount.textContent = String(state.bookmarks.length);

    if (state.bookmarks.length === 0) {
      els.bookmarksList.innerHTML = `<p class="text-xs text-slate-400 italic p-2">Chưa có bài học nào được lưu. Khi hỏi bài, bấm "☆ Lưu Sổ tay" để ôn lại nhanh trước kỳ thi!</p>`;
    } else {
      els.bookmarksList.innerHTML = state.bookmarks.map(b => `
        <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between gap-2">
          <button type="button" data-review-bookmark="${escapeHtml(b.id)}" class="text-left flex-1 min-w-0">
            <div class="text-xs font-bold text-slate-900 truncate">${escapeHtml(b.title)}</div>
            <div class="text-[10px] text-amber-800">${escapeHtml(b.badge)}</div>
          </button>
          <button type="button" data-del-bookmark="${escapeHtml(b.id)}" title="Bỏ lưu" class="text-slate-400 hover:text-rose-600 text-xs px-1.5">✕</button>
        </div>
      `).join('');
    }

    if (state.customNotes.length === 0) {
      els.customNotesList.innerHTML = `<p class="text-xs text-slate-400 italic p-1">Em có thể thêm công thức hoặc mẹo nhớ riêng ở ô trên.</p>`;
    } else {
      els.customNotesList.innerHTML = state.customNotes.map(n => `
        <div class="p-2.5 rounded-xl bg-white border border-slate-200 flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-bold text-indigo-700">${escapeHtml(n.keyword)}</div>
            <div class="text-[11px] text-slate-600 mt-0.5 whitespace-pre-line">${escapeHtml(n.content)}</div>
          </div>
          <button type="button" data-del-note="${escapeHtml(n.id)}" title="Xóa thẻ" class="text-slate-400 hover:text-rose-600 text-xs px-1">✕</button>
        </div>
      `).join('');
    }
  }

  function switchHubTab(tabName) {
    state.hubTab = tabName;
    document.querySelectorAll('.hub-tab').forEach(btn => {
      const active = btn.dataset.hubTab === tabName;
      btn.className = active
        ? 'hub-tab py-2 px-1.5 text-[11px] sm:text-xs font-bold rounded-xl bg-white text-indigo-700 shadow-sm border border-slate-200/80 transition-all'
        : 'hub-tab py-2 px-1.5 text-[11px] sm:text-xs font-semibold rounded-xl text-slate-600 hover:text-slate-900 transition-all';
    });
    ['library', 'tools', 'quiz', 'notebook'].forEach(t => {
      document.getElementById(`hub-panel-${t}`).classList.toggle('hidden', t !== tabName);
    });
    if (tabName === 'quiz' && state.quizQuestions.length === 0) {
      generateNewQuiz();
    }
  }

  function switchMobilePane(which) {
    const isChat = which === 'chat';
    els.paneChat.classList.toggle('hidden', !isChat);
    els.paneChat.classList.toggle('flex', isChat);
    els.paneHub.classList.toggle('hidden', isChat);
    els.paneHub.classList.toggle('flex', !isChat);
    els.mobileTabChat.className = isChat
      ? 'flex-1 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 text-white'
      : 'flex-1 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-600';
    els.mobileTabHub.className = !isChat
      ? 'flex-1 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 text-white'
      : 'flex-1 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-600';
  }

  // --------------------------------------------------------------------------
  // GỬI CÂU HỎI & XỬ LÝ TƯƠNG TÁC TRONG KHUNG CHAT
  // --------------------------------------------------------------------------

  async function handleAsk(rawText) {
    const text = String(rawText || '').trim();
    if (!text || state.isThinking) return;

    // Trên mobile, tự quay về khung chat khi bấm từ thư viện/công cụ
    if (window.innerWidth < 1024) switchMobilePane('chat');

    state.messages.push({ role: 'user', content: text, plainText: text });
    state.statsAsked += 1;
    state.xp += 2;
    state.isThinking = true;
    els.btnSend.disabled = true;
    persistState();
    renderStats();
    renderMessages();

    try {
      const result = await processQuestion(text);
      state.messages.push({
        role: 'assistant',
        content: result.plainText,
        plainText: result.plainText,
        structured: result.structured || null,
        related: result.related || [],
        meta: result.meta || ''
      });
    } finally {
      state.isThinking = false;
      els.btnSend.disabled = false;
      renderMessages();
    }
  }

  function openLessonDirectly(lessonId) {
    const lesson = KB.LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;
    if (window.innerWidth < 1024) switchMobilePane('chat');

    state.messages.push({ role: 'user', content: `Giảng giúp em bài: ${lesson.title}`, plainText: lesson.title });
    const built = buildTutorReplyFromLesson(lesson, '📚 Chuyên đề chuẩn THCS • 0 Token');
    state.messages.push({
      role: 'assistant',
      content: built.plainText,
      plainText: built.plainText,
      structured: built.structured
    });
    state.statsAsked += 1;
    state.xp += 2;
    persistState();
    renderStats();
    renderMessages();
  }

  // --------------------------------------------------------------------------
  // GẮN TẤT CẢ SỰ KIỆN TƯƠNG TÁC
  // --------------------------------------------------------------------------

  els.gradeSelect.value = state.grade;
  els.styleSelect.value = state.style;

  els.gradeSelect.addEventListener('change', e => {
    state.grade = e.target.value;
    persistState();
    renderHeaderAndPrompts();
    renderLibrary();
    generateNewQuiz();
    showToast(`Đã chuyển sang chương trình Lớp ${state.grade}`);
  });

  els.styleSelect.addEventListener('change', e => {
    state.style = e.target.value;
    persistState();
    showToast('Đã đổi phong cách giảng bài!');
  });

  els.subjectBar.addEventListener('click', e => {
    const btn = e.target.closest('.subject-btn');
    if (!btn) return;
    state.subject = btn.dataset.subject;
    persistState();
    renderSubjectBar();
    renderHeaderAndPrompts();
    renderLibrary();
    generateNewQuiz();
  });

  els.btnResetChat.addEventListener('click', () => {
    stopSpeaking();
    state.messages = [];
    renderMessages();
    showToast('Đã bắt đầu buổi học mới!');
  });

  els.btnStopSpeak.addEventListener('click', stopSpeaking);

  els.chatForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = els.chatInput.value;
    els.chatInput.value = '';
    handleAsk(val);
  });

  els.quickPrompts.addEventListener('click', e => {
    const btn = e.target.closest('.quick-prompt-btn');
    if (btn) handleAsk(btn.dataset.prompt);
  });

  // Nhận diện giọng nói tiếng Việt (Web Speech API miễn phí)
  els.btnVoiceInput.addEventListener('click', () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Trình duyệt này chưa hỗ trợ nhập giọng nói (dùng Chrome/Edge nhé!)');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'vi-VN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    els.btnVoiceInput.classList.add('bg-rose-100', 'text-rose-600', 'border-rose-300');
    showToast('🎤 Đang nghe... em hãy đọc câu hỏi của mình!');
    rec.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      els.chatInput.value = transcript;
      handleAsk(transcript);
    };
    rec.onerror = () => showToast('Không nghe rõ giọng nói, em thử lại nhé!');
    rec.onend = () => els.btnVoiceInput.classList.remove('bg-rose-100', 'text-rose-600', 'border-rose-300');
    rec.start();
  });

  // Sự kiện ủy quyền trong khung chat (Quiz inline, Giải thích dễ hơn, Thêm bài tập, Nghe giảng, Lưu Sổ tay, Xem bài liên quan)
  els.chatMessages.addEventListener('click', e => {
    const quizBtn = e.target.closest('.inline-quiz-opt');
    if (quizBtn) {
      const msgIdx = parseInt(quizBtn.dataset.inlineQuiz, 10);
      const optIdx = parseInt(quizBtn.dataset.opt, 10);
      const msg = state.messages[msgIdx];
      if (msg && msg.structured && msg.structured.quiz && typeof msg.structured.quizAnswered !== 'number') {
        msg.structured.quizAnswered = optIdx;
        if (optIdx === msg.structured.quiz.correct) {
          state.statsQuizRight += 1;
          addXP(10);
          showToast('🎉 Chính xác! Em được cộng +10 ⭐');
        } else {
          showToast('💡 Gần đúng rồi, xem giải thích để nhớ chắc nhé!');
        }
        renderMessages();
      }
      return;
    }

    const simpleBtn = e.target.closest('[data-action-simple]');
    if (simpleBtn) {
      const msg = state.messages[parseInt(simpleBtn.dataset.actionSimple, 10)];
      if (msg && msg.structured && msg.structured.simpleAnalogy) {
        state.messages.push({
          role: 'assistant',
          content: `🌟 Cách hình dung siêu dễ cho "${msg.structured.title}":\n\n${msg.structured.simpleAnalogy}`,
          plainText: msg.structured.simpleAnalogy,
          meta: 'Giải thích bằng ví dụ đời thường'
        });
        renderMessages();
      }
      return;
    }

    const pracBtn = e.target.closest('[data-action-practice]');
    if (pracBtn) {
      const msg = state.messages[parseInt(pracBtn.dataset.actionPractice, 10)];
      const pType = msg?.structured?.practiceType;
      const gen = Solvers.generatePracticeExercise(pType || 'linear_eq');
      const indexed = gen.options.map((t, i) => ({ t, ok: i === gen.correct })).sort(() => Math.random() - 0.5);
      state.messages.push({
        role: 'assistant',
        content: gen.prompt,
        plainText: gen.prompt,
        structured: {
          lessonId: 'practice-' + Date.now(),
          badge: '📝 Bài tập thực hành mới',
          title: 'Thử sức với bài tập tương tự',
          quick: 'Em tự tính nháp nhanh rồi chọn đáp án A, B, C hoặc D bên dưới để gia sư chấm ngay nhé!',
          steps: [],
          quiz: {
            q: gen.prompt,
            options: indexed.map(o => o.t),
            correct: indexed.findIndex(o => o.ok),
            explain: gen.explain
          },
          practiceType: pType || 'linear_eq',
          engineTag: 'Bài tập tạo tự động • 0 Token'
        }
      });
      renderMessages();
      return;
    }

    const speakBtn = e.target.closest('[data-action-speak]');
    if (speakBtn) {
      const msg = state.messages[parseInt(speakBtn.dataset.actionSpeak, 10)];
      if (msg) speakText(msg.plainText || msg.content);
      return;
    }

    const bmBtn = e.target.closest('[data-action-bookmark]');
    if (bmBtn) {
      const msg = state.messages[parseInt(bmBtn.dataset.actionBookmark, 10)];
      if (msg && msg.structured) {
        const s = msg.structured;
        const existsIdx = state.bookmarks.findIndex(b => b.id === s.lessonId);
        if (existsIdx >= 0) {
          state.bookmarks.splice(existsIdx, 1);
          showToast('Đã bỏ khỏi Sổ tay ôn tập');
        } else {
          state.bookmarks.unshift({
            id: s.lessonId,
            title: s.title,
            badge: s.badge,
            quick: s.quick,
            steps: s.steps,
            example: s.example,
            mistake: s.mistake,
            tip: s.tip
          });
          showToast('⭐ Đã lưu vào Sổ tay ôn tập!');
        }
        persistState();
        renderNotebook();
        renderMessages();
      }
      return;
    }

    const relChip = e.target.closest('.open-lesson-chip');
    if (relChip) {
      openLessonDirectly(relChip.dataset.openLesson);
    }
  });

  // Hub Tabs & Mobile switcher
  document.querySelectorAll('.hub-tab').forEach(btn => {
    btn.addEventListener('click', () => switchHubTab(btn.dataset.hubTab));
  });
  els.mobileTabChat.addEventListener('click', () => switchMobilePane('chat'));
  els.mobileTabHub.addEventListener('click', () => switchMobilePane('hub'));

  // Tab 1: Thư viện
  els.librarySearch.addEventListener('input', renderLibrary);
  els.libraryGradeOnly.addEventListener('change', renderLibrary);
  els.libraryList.addEventListener('click', e => {
    const card = e.target.closest('.open-lesson-card');
    if (card) openLessonDirectly(card.dataset.openLesson);
  });

  // Tab 2: Công cụ giải nhanh
  els.toolMathBtn.addEventListener('click', () => {
    const val = els.toolMathInput.value.trim();
    if (!val) return showToast('Em hãy nhập phương trình hoặc phép tính trước nhé!');
    handleAsk(`Giải ${val}`);
  });
  els.toolMathInput.addEventListener('keydown', e => { if (e.key === 'Enter') els.toolMathBtn.click(); });
  document.querySelectorAll('.fill-math-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      els.toolMathInput.value = btn.dataset.fillMath;
      els.toolMathBtn.click();
    });
  });

  els.toolGcdBtn.addEventListener('click', () => {
    const val = els.toolGcdInput.value.trim();
    if (!val) return showToast('Em hãy nhập 2 hoặc 3 số nguyên dương nhé!');
    handleAsk(`Tìm ƯCLN và BCNN của ${val}`);
  });
  els.toolGcdInput.addEventListener('keydown', e => { if (e.key === 'Enter') els.toolGcdBtn.click(); });

  els.toolChemBtn.addEventListener('click', () => {
    const val = els.toolChemInput.value.trim();
    if (!val) return showToast('Em hãy nhập phương trình hóa học hoặc công thức chất!');
    const hasArrow = /->|→|=/.test(val);
    handleAsk(hasArrow ? `Cân bằng ${val}` : (val.toLowerCase().includes('phân tử khối') ? val : `Tính phân tử khối của ${val}`));
  });
  els.toolChemInput.addEventListener('keydown', e => { if (e.key === 'Enter') els.toolChemBtn.click(); });
  document.querySelectorAll('.fill-chem-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      els.toolChemInput.value = btn.dataset.fillChem;
      els.toolChemBtn.click();
    });
  });

  els.toolVerbSearch.addEventListener('input', renderVerbLookup);
  els.toolVerbList.addEventListener('click', e => {
    const row = e.target.closest('.ask-verb-row');
    if (row) handleAsk(`Động từ bất quy tắc của ${row.dataset.askVerb}`);
  });

  // Tab 3: Quiz
  els.btnNewQuiz.addEventListener('click', () => {
    generateNewQuiz();
    showToast('Đã tạo bộ 5 câu hỏi luyện tập mới!');
  });
  els.quizContainer.addEventListener('click', e => {
    const btn = e.target.closest('.hub-quiz-opt');
    if (!btn) return;
    const qIdx = parseInt(btn.dataset.hubQuiz, 10);
    const oIdx = parseInt(btn.dataset.opt, 10);
    if (typeof state.quizAnswers[qIdx] === 'number') return;
    state.quizAnswers[qIdx] = oIdx;
    if (oIdx === state.quizQuestions[qIdx].correct) {
      state.statsQuizRight += 1;
      addXP(10);
    }
    renderQuiz();
  });

  // Tab 4: Sổ tay & Thẻ ghi nhớ cá nhân
  els.bookmarksList.addEventListener('click', e => {
    const delBtn = e.target.closest('[data-del-bookmark]');
    if (delBtn) {
      state.bookmarks = state.bookmarks.filter(b => b.id !== delBtn.dataset.delBookmark);
      persistState();
      renderNotebook();
      renderMessages();
      return;
    }
    const revBtn = e.target.closest('[data-review-bookmark]');
    if (revBtn) {
      const bm = state.bookmarks.find(b => b.id === revBtn.dataset.reviewBookmark);
      if (bm) {
        if (window.innerWidth < 1024) switchMobilePane('chat');
        const built = buildTutorReplyFromLesson({
          id: bm.id,
          subjectName: bm.badge,
          title: bm.title,
          quick: bm.quick,
          steps: bm.steps || [],
          example: bm.example,
          mistake: bm.mistake,
          tip: bm.tip
        }, '🔖 Ôn lại từ Sổ tay của em');
        state.messages.push({ role: 'assistant', content: built.plainText, plainText: built.plainText, structured: built.structured });
        renderMessages();
      }
    }
  });

  els.addNoteForm.addEventListener('submit', e => {
    e.preventDefault();
    const kw = els.noteKeyword.value.trim();
    const ct = els.noteContent.value.trim();
    if (!kw || !ct) return showToast('Vui lòng nhập đủ Chủ đề và Nội dung cần nhớ!');
    state.customNotes.unshift({ id: 'note-' + Date.now(), keyword: kw, content: ct });
    els.noteKeyword.value = '';
    els.noteContent.value = '';
    persistState();
    renderNotebook();
    showToast('📝 Đã lưu thẻ ghi nhớ — em hỏi lại chủ đề này Gia sư sẽ nhắc ngay!');
  });

  els.customNotesList.addEventListener('click', e => {
    const del = e.target.closest('[data-del-note]');
    if (del) {
      state.customNotes = state.customNotes.filter(n => n.id !== del.dataset.delNote);
      persistState();
      renderNotebook();
    }
  });

  // Modal AI Nội Bộ WebGPU
  function openAiModal() {
    els.localAiModal.classList.remove('hidden');
    els.localAiModal.classList.add('flex');
    const hasGpu = !!navigator.gpu;
    els.webgpuSupportBadge.textContent = hasGpu ? 'Máy có hỗ trợ WebGPU ✓' : 'Máy chưa bật WebGPU';
    els.webgpuSupportBadge.className = hasGpu
      ? 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800'
      : 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800';
    els.btnEnableWebllm.disabled = !hasGpu || state.webllmLoading;
  }

  function closeAiModal() {
    els.localAiModal.classList.add('hidden');
    els.localAiModal.classList.remove('flex');
  }

  els.btnLocalAi.addEventListener('click', openAiModal);
  els.btnCloseAiModal.addEventListener('click', closeAiModal);
  els.localAiModal.addEventListener('click', e => { if (e.target === els.localAiModal) closeAiModal(); });
  els.btnEnableWebllm.addEventListener('click', initLocalWebLLM);
  els.btnDisableWebllm.addEventListener('click', () => {
    state.webllmEnabled = false;
    els.btnDisableWebllm.classList.add('hidden');
    updateLocalAiBadge();
    showToast('Đã chuyển về chế độ Gia sư Tức thì');
  });

  // --------------------------------------------------------------------------
  // KHỞI TẠO BAN ĐẦU
  // --------------------------------------------------------------------------

  renderSubjectBar();
  renderHeaderAndPrompts();
  renderMessages();
  renderLibrary();
  renderVerbLookup();
  renderNotebook();
  updateLocalAiBadge();
})();
