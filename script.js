const presets = [
  {
    id: "cheon-orange-night",
    name: "Cheon Orange Night",
    desc: "천명 참고: 절제된 오렌지 + 딥네이비",
    swatches: ["#E56A2E", "#1A2238", "#F7F8FA", "#EDE2DB", "#6F778A"],
    tokens: {
      primary: "#E56A2E",
      soft: "#F6E8DF",
      ink: "#1A2238",
      lavender: "#EDE2DB",
      bg: "#F7F8FA",
      line: "#E3E6EC",
      muted: "#6F778A",
      accent: "#2B3550",
      success: "#2F8A63",
      danger: "#C34F4F"
    }
  },
  {
    id: "dang-market",
    name: "Dang Market",
    desc: "당근 참고: 뉴트럴 오렌지 + 세이지 그린",
    swatches: ["#E27A3F", "#4E8E67", "#F4F5F6", "#2A2F36", "#8C95A3"],
    tokens: {
      primary: "#E27A3F",
      soft: "#F7E9DF",
      ink: "#2A2F36",
      lavender: "#DDEADF",
      bg: "#F4F5F6",
      line: "#E4E7EB",
      muted: "#8C95A3",
      accent: "#4E8E67",
      success: "#3F8F64",
      danger: "#C95B5B"
    }
  },
  {
    id: "toss-clean-blue",
    name: "Toss Clean Blue",
    desc: "토스 참고: 안정적인 블루 + 라이트 퍼플 포인트",
    swatches: ["#3C6FE0", "#C9C6E9", "#F3F5F8", "#202738", "#8792A7"],
    tokens: {
      primary: "#3C6FE0",
      soft: "#E7ECF8",
      ink: "#202738",
      lavender: "#C9C6E9",
      bg: "#F3F5F8",
      line: "#E2E6EE",
      muted: "#8792A7",
      accent: "#5F84D9",
      success: "#3A8A67",
      danger: "#C85B6A"
    }
  }
];

const screens = [
  { title: "01. Onboarding", desc: "온보딩/첫 진입", src: "./screens/01-onboarding.html" },
  { title: "02. Home", desc: "추천 메인", src: "./screens/02-home.html" },
  { title: "03. Search", desc: "검색 결과", src: "./screens/03-search.html" },
  { title: "04. Detail", desc: "상세 페이지", src: "./screens/04-detail.html" },
  { title: "05. Calendar", desc: "날짜 선택", src: "./screens/05-calendar.html" },
  { title: "06. Profile", desc: "내 정보", src: "./screens/06-profile.html" }
];

let activePresetId = presets[0].id;

const presetGrid = document.getElementById("preset-grid");
const screenGrid = document.getElementById("screen-grid");

function applyTokens(tokens) {
  Object.entries(tokens).forEach(([key, value]) => {
    document.documentElement.style.setProperty(`--app-${key}`, value);
  });
}

function broadcastTokens(tokens) {
  const frames = document.querySelectorAll(".screen-frame");
  frames.forEach((frame) => {
    try {
      if (frame.contentWindow) {
        frame.contentWindow.postMessage({ type: "app-colors", tokens }, "*");
      }
      const root = frame.contentDocument && frame.contentDocument.documentElement;
      if (root) {
        Object.entries(tokens).forEach(([key, value]) => {
          root.style.setProperty(`--app-${key}`, value);
        });
      }
    } catch (_) {
      // file:// iframe 제약이 있어도 postMessage로 반영 시도
    }
  });
}

function setActivePreset(presetId) {
  const preset = presets.find((item) => item.id === presetId);
  if (!preset) return;

  activePresetId = presetId;
  applyTokens(preset.tokens);
  broadcastTokens(preset.tokens);

  presetGrid.querySelectorAll(".preset-card").forEach((node) => {
    node.classList.toggle("active", node.dataset.presetId === presetId);
  });
}

function renderPresets() {
  presets.forEach((preset) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "preset-card";
    card.dataset.presetId = preset.id;

    const swatches = preset.swatches
      .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
      .join("");

    card.innerHTML = `
      <p class="preset-title">${preset.name}</p>
      <p class="preset-desc">${preset.desc}</p>
      <div class="preset-swatches">${swatches}</div>
    `;

    card.addEventListener("click", () => setActivePreset(preset.id));
    presetGrid.appendChild(card);
  });
}

function renderScreens() {
  screens.forEach((item) => {
    const card = document.createElement("article");
    card.className = "screen-card";

    card.innerHTML = `
      <div class="preview-wrap">
        <iframe class="screen-frame" src="${item.src}" title="${item.title}" loading="lazy"></iframe>
      </div>
      <div class="card-body">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.desc}</p>
      </div>
    `;

    const frame = card.querySelector("iframe");
    frame.addEventListener("load", () => {
      const activePreset = presets.find((p) => p.id === activePresetId);
      if (activePreset) broadcastTokens(activePreset.tokens);
    });

    screenGrid.appendChild(card);
  });
}

renderPresets();
renderScreens();
setActivePreset(activePresetId);
