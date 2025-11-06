// 資料：15 種男性類型
const maleTypes = [
  {
    number: "No.001",
    name: "畫餅男",
    type: "夢想系",
    description: "擅長描繪美好未來，承諾如同天邊的彩虹，看得到卻摸不著。",
    details:
      "特徵：經常說「下次帶你去...」、「將來一定會...」，但行動力趨近於零。喜歡分享宏大計劃，但說出口後轉頭就忘，也鮮少有具體執行步驟。",
    keywords: [
      "承諾",
      "未來",
      "計劃",
      "夢想",
      "說得多",
      "做得少",
      "空頭支票",
      "畫大餅",
      "口頭",
      "不實現",
      "等我",
      "將來",
      "下次",
      "以後",
      "有空",
      "改天",
      "晚點",
      "等等",
      "總有一天",
      "構想",
      "打算",
      "拖延",
      "敷衍"
    ],
    stats: { 承諾力: 95, 執行力: 15, 想像力: 70, 可信度: 20 }
  },
  {
    number: "No.002",
    name: "普信男",
    type: "自信系",
    description: "擁有與外在條件不成正比的自信心，高度掌握「說教」的技能。",
    details:
      "特徵：常常高估自己的魅力值，認為所有女生都對他有意思。喜歡給予他人「建議」，尤其是沒人需要的那種。",
    keywords: [
      "自信",
      "說教",
      "自大",
      "建議",
      "自以為",
      "你應該",
      "聽我的",
      "我覺得你",
      "評論",
      "批評"
    ],
    stats: { 自信心: 99, 自覺力: 10, 同理心: 25, 說教力: 80 }
  },
  {
    number: "No.003",
    name: "家暴男",
    type: "危險系",
    description: "情緒控管障礙，容易以暴力解決問題。⚠️請務必遠離！",
    details:
      "特徵：無法控制情緒，習慣用言語或肢體暴力對待親密關係。如果遇到，請立即尋求協助，保護自己的安全。家暴專線：113",
    keywords: [
      "暴力",
      "打人",
      "威脅",
      "恐嚇",
      "摔東西",
      "言語暴力",
      "施暴",
      "虐待",
      "動手",
      "大吼",
      "辱罵"
    ],
    stats: { 危險性: 100, 控制欲: 95, 同理心: 5, 改變力: 10 }
  },
  {
    number: "No.004",
    name: "媽寶男",
    type: "依附系",
    description:
      "與母親有著無法切割的臍帶連結，尚未斷奶，遇到問題就變回大BABY。",
    details:
      "特徵：「我媽說...」是他的口頭禪。生活缺乏自理能力，人生大小事都要請示媽媽，甚至約會時間、伴侶人選也要媽媽認可。",
    keywords: [
      "我媽說",
      "聽媽媽",
      "問媽媽",
      "不獨立",
      "媽寶",
      "巨嬰",
      "沒主見"
    ],
    stats: { 獨立性: 15, 依賴性: 95, 責任感: 20, 成熟度: 20 }
  },
  {
    number: "No.005",
    name: "軟飯男",
    type: "依附系",
    description: "生活的藝術家，嘴甜、手軟，擅長依靠他人生活。",
    details:
      "特徵：工作不穩定或乾脆不工作，習慣讓伴侶或家人負擔生活開銷。擅長說服自己「我還在追求夢想的路上」。",
    keywords: [
      "不工作",
      "沒錢",
      "借錢",
      "靠女友",
      "啃老",
      "吃軟飯",
      "夢想",
      "請客",
      "買單"
    ],
    stats: { 經濟力: 10, 說服力: 80, 依賴性: 95, 責任感: 15 }
  },
  {
    number: "No.006",
    name: "洗衣機男",
    type: "情感系",
    description:
      "先泡你，再糾纏不清，等妳上鉤，然後甩的一乾二淨，最後晾到一邊。",
    details:
      "特徵：只喜歡享受曖昧過程中的新鮮感，談到承諾就落跑，就像洗衣機一樣重複的情感模式。",
    keywords: [
      "曖昧",
      "不承諾",
      "糾纏",
      "甩掉",
      "新鮮感",
      "模糊",
      "不表態",
      "消失",
      "冷淡"
    ],
    stats: { 專一度: 20, 征服慾: 90, 承諾力: 10, 浪漫值: 70 }
  },
  {
    number: "No.007",
    name: "甘蔗男",
    type: "欺騙系",
    description: "談戀愛彷彿吃甘蔗的過程，開始非常甜，最後只剩渣。",
    details:
      "特徵：追你的時候各種手段哄你開心、甜言蜜語，追到手後開始暴露渣男本質，冷暴力、冷處理，最後逼你放棄。",
    keywords: ["追很甜", "追到就", "冷淡", "變了", "冷暴力", "渣男"],
    stats: { 專一度: 10, 說服力: 70, 浪漫值: 90, 責任感: 10 }
  },
  {
    number: "No.008",
    name: "摳男",
    type: "節儉系",
    description: "對自己摳、對別人更摳，關係中斤斤計較，每一分錢都要精打細算。",
    details:
      "特徵：約會永遠 AA 制，甚至會計較到小數點，口頭禪：「這個CP值不高」。",
    keywords: ["小氣", "摳門", "AA", "算錢", "計較", "省錢", "CP值"],
    stats: { 慷慨度: 10, 計算力: 99, 浪漫值: 15, 存款數: 85 }
  },
  {
    number: "No.009",
    name: "水鬼男",
    type: "拖累系",
    description:
      "不是手戴水鬼，而是像水鬼一樣，自己過得一團糟，還要死拉著別人一起下水。",
    details:
      "特徵：生活習慣不佳，缺乏上進心，擅長使用PUA大法，影響伴侶的生活品質。",
    keywords: ["拖累", "負能量", "PUA", "打擊", "貶低", "沒上進心"],
    stats: { 正能量: 10, 拖累力: 90, 上進心: 15, 影響力: 75 }
  },
  {
    number: "No.010",
    name: "屌思男",
    type: "腦癱系",
    description: "擅長夜店約砲、瞟女生，下半身Always Open 711。",
    details:
      "特徵：缺乏道德觀，具有「我爽有什麼不可以」的心態，經常先使用下半身思考，事後再跪求道歉。",
    keywords: ["約砲", "夜店", "性", "下半身", "色", "玩玩", "不尊重"],
    stats: { 邊界感: 35, 性慾望: 90, 同理心: 20, 道德感: 10 }
  },
  {
    number: "No.011",
    name: "博愛男",
    type: "情感系",
    description:
      "對所有異性無差別好的中央空調，溫暖到讓人分不清界線在哪裡。",
    details:
      "特徵：對誰都噓寒問暖，邊界感超低，經常給人曖昧的錯覺，實際上只是習慣性求關注。",
    keywords: ["對誰都好", "暖男", "曖昧", "中央空調", "博愛", "沒邊界"],
    stats: { 邊界感: 15, 親和力: 95, 專一度: 30, 曖昧值: 90 }
  },
  {
    number: "No.012",
    name: "父權男",
    type: "傳統系",
    description: "思考方式充滿大男人主義，活在100年前的世界觀裡。",
    details: "特徵：思想保守，無法理解性別平等的概念，常把「父權」、「傳統美德」掛在嘴邊。",
    keywords: ["父權", "傳統", "大男人", "性別平等", "保守", "男主外", "女主內", "三從四德", "長輩說", "規矩"],
    stats: {
      開明度: 15,
      固執度: 95,
      同理心: 20,
      時代感: 10
    }
  },
  {
    number: "No.013",
    name: "養魚男",
    type: "欺騙系",
    description: "時間管理大師，同時經營多段關係，把感情當作魚池在養。",
    details: "特徵：擅長在多個對象間切換，每個人都覺得自己是特別的那一個，實際上只是魚池裡的其中一條魚。",
    keywords: ["養魚", "時間管理", "多段關係", "同時聊天", "魚池", "備胎", "多線", "切換", "很多人", "曖昧很多"],
    stats: {
      時間管理: 99,
      專一度: 10,
      說服力: 85,
      謊言力: 90
    }
  },
  {
    number: "No.014",
    name: "醜男",
    type: "外貌系",
    description: "除了醜以外，全都是優點（小編推薦）。",
    details: "特徵：重點其實也不是長相，而是缺乏自我提升的意願和外在品味的培養。",
    keywords: ["外貌", "醜", "不打扮", "不修邊幅", "品味差", "不提升", "不打理", "衣著差"],
    stats: {
      外貌值: 10,
      內涵值: 80,
      努力值: 40,
      自信心: 10
    }
  },
  {
    number: "No.015",
    name: "理工男",
    type: "自信系",
    description: "活在理性與邏輯的世界，對浪漫和情感表達有著獨特的理解障礙。",
    details: "特徵：不懂察言觀色，且缺乏共感能力，偶有厭女言論出現。口頭禪：「理論上來說」。",
    keywords: ["理性", "邏輯", "不懂浪漫", "不會安慰", "不察言觀色", "直男", "理論上", "厭女", "務實", "冷"],
    stats: {
      邏輯力: 95,
      共情力: 10,
      情商值: 10,
      務實度: 90
    }
  }
];

// DOM 參考
const input = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const resultSection = document.getElementById('resultSection');
const resultCards = document.getElementById('resultCards');
const grid = document.getElementById('card-grid');
const dialog = document.getElementById('detailDialog');
const modalBody = document.getElementById('modal-body');
const themeToggle = document.getElementById('themeToggle');

// 工具
const normalize = (s) => (s || '').toString().trim();
const toTokens = (s) => normalize(s).toLowerCase();

function calcMatchScore(text, type) {
  if (!text) return 0;
  const hay = toTokens(text);
  let hits = 0;
  for (const kw of type.keywords) {
    if (!kw) continue;
    const needle = kw.toLowerCase();
    if (hay.includes(needle)) hits += 1;
  }
  // 簡單分數：命中數 * 權重（可再調整）
  const score = Math.min(100, Math.round((hits / Math.max(3, type.keywords.length)) * 100));
  return score;
}

function renderStats(stats) {
  const entries = Object.entries(stats);
  return `
    <div class="stats">
      ${entries
        .map(
          ([name, value]) => `
          <div class="stat">
            <div class="stat__name">${name}</div>
            <div class="stat__bar"><div class="stat__fill" style="width:${Math.min(
              100,
              Number(value) || 0
            )}%"></div></div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function cardTemplate(item, opts = {}) {
  const { showScore } = opts;
  const scoreBadge = showScore
    ? `<div class="card__badge" aria-label="配對分數">${showScore}%</div>`
    : '';
  return `
    <article class="card" tabindex="0" data-number="${item.number}" role="button" aria-pressed="false" aria-label="查看 ${
      item.name
    } 詳情">
      ${scoreBadge}
      <div class="card__number">${item.number}</div>
      <h3 class="card__title">${item.name}</h3>
      <div class="card__type">${item.type}</div>
      <p class="card__desc">${item.description}</p>
      ${renderStats(item.stats)}
    </article>
  `;
}

function renderGrid() {
  grid.innerHTML = maleTypes.map((t) => cardTemplate(t)).join('');
}

function renderResults(text) {
  const scored = maleTypes
    .map((t) => ({ ...t, score: calcMatchScore(text, t) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const any = scored.some((s) => s.score > 0);
  resultCards.innerHTML = scored
    .map((t) => cardTemplate(t, { showScore: t.score }))
    .join('');

  resultSection.classList.toggle('section--hidden', !any);
}

function openDetail(item) {
  modalBody.innerHTML = `
    <div class="card__number">${item.number}</div>
    <h3 class="card__title" style="margin-top:8px">${item.name}</h3>
    <div class="card__type" style="margin-bottom:14px">${item.type}</div>
    <p class="card__desc" style="margin-bottom:14px">${item.description}</p>
    <p class="card__desc" style="opacity:.9">${item.details}</p>
    ${renderStats(item.stats)}
  `;
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    // 瀏覽器不支援 <dialog>
    dialog.setAttribute('open', '');
  }
}

function attachCardEvents(root) {
  root.addEventListener('click', (e) => {
    const el = e.target.closest('.card');
    if (!el) return;
    const id = el.getAttribute('data-number');
    const item = maleTypes.find((t) => t.number === id);
    if (item) openDetail(item);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const el = e.target.closest('.card');
      if (!el) return;
      e.preventDefault();
      const id = el.getAttribute('data-number');
      const item = maleTypes.find((t) => t.number === id);
      if (item) openDetail(item);
    }
  });
}

function bindChips() {
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const ex = chip.getAttribute('data-example');
      input.value = ex || '';
      input.focus();
    });
  });
}

function bindAnalyze() {
  const trigger = () => {
    const text = input.value;
    renderResults(text);
    // 捲動到結果
    if (!resultSection.classList.contains('section--hidden')) {
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  sendBtn.addEventListener('click', trigger);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      trigger();
    }
  });
}

function bindDialog() {
  dialog.addEventListener('click', (e) => {
    const rect = dialog.querySelector('.modal__content').getBoundingClientRect();
    const inDialog =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inDialog) dialog.close();
  });
}

function applySavedTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.setAttribute('aria-pressed', 'true');
  } else if (saved === 'light') {
    document.documentElement.removeAttribute('data-theme');
    themeToggle.setAttribute('aria-pressed', 'false');
  }
}

function bindThemeToggle() {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      themeToggle.setAttribute('aria-pressed', 'false');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeToggle.setAttribute('aria-pressed', 'true');
    }
  });
}

// 初始化
function init() {
  renderGrid();
  attachCardEvents(grid);
  attachCardEvents(resultCards);
  bindChips();
  bindAnalyze();
  bindDialog();
  applySavedTheme();
  bindThemeToggle();
}

document.addEventListener('DOMContentLoaded', init);

