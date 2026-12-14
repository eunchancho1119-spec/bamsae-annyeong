const harryImage = "https://eunchancho1119-spec.github.io/bamsae-annyeong/harry.PNG?v=2";
const slides = [
  {
    title: "밤새안녕",
    label: "야간 응급 지원 통합 플랫폼 | 사업계획서",
    type: "hero",
    items: [],
    text: "증상 입력부터 AI 기반 응급도 참고 안내, 주변 의료기관과 이동시간 확인, 필요 시 119 연결까지 한 흐름으로 제공합니다.",
    foot: "김둘이조 | 김경아 · 이지현 · 조은찬 · 김윤정"
  },
  {
    title: "밤에는 판단과 선택이 더 어렵다",
    label: "P | PROBLEM",
    type: "problem",
    items: [
      "이 증상, 지금 위험한가?",
      "어디로 가야 하나?",
      "어떻게 이동해야 하나?"
    ],
    text: "정보 부족 + 야간 운영 변동 + 불안한 의사결정 = 치료 지연 가능성"
  },
  {
    title: "핵심 고객과 실제 사용 상황",
    label: "TARGET CUSTOMER",
    type: "people",
    items: [
      "혼자 사는 직장인<br>새벽 1시, 갑작스러운 복통<br>참아도 될까, 지금 갈까?",
      "아이를 돌보는 보호자<br>밤 11시, 고열과 구토<br>응급실인가, 내일 진료인가?"
    ],
    text: "빠른 위험 신호 확인 → 열려 있는 곳 → 현실적인 이동 선택"
  },
  {
    title: "현재 대안은 정보를 주지만, 다음 행동을 잇지 못한다",
    label: "PROBLEM",
    type: "flow",
    items: [
      "증상 검색",
      "지도 검색",
      "병원 전화",
      "증상 → 안전 안내 → 의료기관 → 이동 → 119"
    ],
    text: "사용자가 원하는 것은 더 많은 검색 결과가 아니라, 상황에 맞는 하나의 연결된 안내입니다."
  },
  {
    title: "증상부터 의료기관까지 한 번에",
    label: "S | SOLUTION",
    type: "flow",
    items: [
      "증상 입력",
      "응급도 참고",
      "주변 기관",
      "이동시간",
      "119 안내"
    ],
    text: "진단을 대신하지 않습니다. 위험 신호를 놓치지 않도록 안전한 선택을 돕는 참고 안내입니다."
  },
  {
    title: "핵심 기능과 사용자 경험",
    label: "USER EXPERIENCE",
    type: "phone",
    items: [
      "3단계 간편 증상 입력",
      "안전 중심 응급도 참고 안내",
      "현재 운영 의료기관 탐색",
      "도보·차량 이동시간 비교"
    ],
    text: ""
  },
  {
    title: "서비스 운영 구조와 기술 구현",
    label: "TECHNOLOGY",
    type: "layers",
    items: [
      "앱 프론트엔드 | 입력 · 결과 · 경로 UI",
      "응급도 안내 로직 | 검증된 의료정보 콘텐츠",
      "지도·위치 API | 운영기관 · 이동시간",
      "데이터 보호 | 최소수집 · 암호화 · 동의"
    ],
    text: ""
  },
  {
    title: "차별성은 야간 맥락을 제품 전체에 반영하는 것",
    label: "DIFFERENTIATION",
    type: "compare",
    items: [
      "일반 검색/지도 | 정보 분절",
      "운영 여부 재확인",
      "사용자 판단 의존",
      "해리 | 증상→기관 통합",
      "야간 운영·이동 비교",
      "안전 가드레일"
    ],
    text: ""
  },
  {
    title: "실행 계획과 검증 지표",
    label: "VALIDATION",
    type: "timeline",
    items: [
      "MVP<br>증상·기관·이동 핵심 흐름",
      "사용자 테스트<br>1인가구·보호자 과업 검증",
      "전문가 검토<br>의료정보·안전 문구 검수",
      "지역 파일럿<br>실사용 데이터로 개선"
    ],
    text: "핵심 지표 | 과업 성공률 · 기관 선택 시간 · 위험 신호 이해도 · 잘못된 안심 비율"
  },
  {
    title: "성장전략: 검증 가능한 시장부터",
    label: "S | SCALE UP",
    type: "market",
    items: [
      "TAM | 전체 잠재 수요",
      "SAM | 야간 의료정보 수요",
      "SOM | 초기 지역 사용자"
    ],
    text: "초기 고객군: 수도권 1인가구, 영유아·초등 자녀 가정, 야간 진료 선택 경험자<br><br>검증 데이터: 검색·상담 수요, 파일럿 전환율, 반복 사용률"
  },
  {
    title: "수익모델은 신뢰를 훼손하지 않는 순서로",
    label: "BUSINESS MODEL",
    type: "revenue",
    items: [
      "B2C 프리미엄<br>가족 프로필·기록",
      "B2B2C<br>복지·보험 연계",
      "무료 핵심 안전 안내",
      "기관 제휴<br>지역 건강 서비스",
      "데이터 인사이트<br>비식별·동의 기반"
    ],
    text: "전제: 의료광고·개인정보·의료기기 해당성 검토, 전문가 검수, 이해상충 투명 공개"
  },
  {
    title: "작게 진입하고, 근거와 함께 확장한다",
    label: "EXPANSION",
    type: "timeline",
    items: [
      "대학·1인가구<br>커뮤니티 파일럿",
      "육아·지역사회<br>보호자 신뢰 확보",
      "지역 기관 제휴<br>운영 데이터 연동",
      "타 지역 확장<br>표준 운영모델"
    ],
    text: ""
  },
  {
    title: "작고 명확한 팀, 촘촘한 검수 체계",
    label: "T | TEAM",

  {
    title: "김둘이조",
    label: "T | TEAM INTRODUCTION",
    type: "team",
    items: [
      "김경아<br>앱 보완 및 자료조사",
      "이지현<br>발표",
      "조은찬<br>PPT 및 HTML 제작",
      "김윤정<br>앱 보완 및 자료조사"
    ],
    text: "함께 만드는 더 안전한 밤, 밤새안녕"
  },

    text: "주 1회 제품 리뷰 · 의료정보 변경관리 · 안전 이슈 즉시 에스컬레이션"
  },
  {
    title: "밤의 불안을<br>안전한 다음 행동으로",
    label: "밤새안녕",
    type: "ending",
    items: [
      "MVP 공동 검증 파트너",
      "의료전문가 자문",
      "지역 파일럿"
    ],
    text: "지금 필요한 것은 완성된 진단이 아니라, 더 빠르고 안전한 선택을 만드는 검증입니다."
  }
];

let current = 0;
let autoPlay = null;

const container = document.getElementById("slideContainer");
const pageNumber = document.getElementById("pageNumber");
const autoBtn = document.getElementById("autoBtn");

function showSlide(index) {
  current = (index + slides.length) % slides.length;

  const s = slides[current];

  const cards = s.items.map((item, i) => `
    <div class="motion-card"
      style="--i:${i}">
      <span class="card-number">
        ${String(i + 1).padStart(2, "0")}
      </span>
      <div>${item}</div>
    </div>
  `).join("");

  const medical = `
    <div class="medical-visual">
      <div class="harry-stage">
  <div class="harry-ring"></div>
  <div class="harry-ring ring-two"></div>
  <img src="${harryImage}" class="harry-character" alt="해리">
</div>
      <svg class="ecg" viewBox="0 0 300 90">
        <path d="M0 45 H35 L48 45 L60 15 L75 75 L90 35 L105 45 H300"/>
      </svg>
    </div>
  `;

  const phone = `
    <div class="demo-phone">
      <strong>밤새안녕</strong>
      <p>어디가 불편한가요?</p>
      <button class="symptom">복통</button>
      <button class="symptom">고열</button>
      <p class="demo-result">
        증상을 선택해 보세요
      </p>
      <small>서비스 화면 시연용</small>
    </div>
  `;

  container.innerHTML = `
    <section class="slide ${s.type}">
      <div class="section-label">${s.label}</div>
      <h1>${s.title}</h1>

      ${s.type === "hero" ? medical : ""}
      ${s.type === "phone" ? phone : ""}

      <div class="motion-grid">
        ${cards}
      </div>

      <p>${s.text}</p>

      ${s.foot ? `<small>${s.foot}</small>` : ""}

      ${s.type === "ending" ? medical : ""}

      <div class="progress-track">
        <div class="progress-fill"
          style="width:${(current + 1) / slides.length * 100}%">
        </div>
      </div>
    </section>
  `;

  pageNumber.textContent =
    `${current + 1} / ${slides.length}`;

  container.querySelectorAll(".symptom")
    .forEach(btn => {
      btn.addEventListener("click", () => {
        container.querySelector(".demo-result")
          .textContent =
          btn.textContent + " 선택 완료 · 위험 신호 확인 단계";
      });
    });
}

document.getElementById("prevBtn")
  .addEventListener("click", () => {
    showSlide(current - 1);
  });

document.getElementById("nextBtn")
  .addEventListener("click", () => {
    showSlide(current + 1);
  });

function stopAuto() {
  clearInterval(autoPlay);
  autoPlay = null;
  autoBtn.textContent = "자동 재생";
}

autoBtn.addEventListener("click", () => {
  if (autoPlay !== null) {
    stopAuto();
    return;
  }

  if (current === slides.length - 1) {
    showSlide(0);
  }

  autoBtn.textContent = "정지";

  autoPlay = setInterval(() => {
    if (current >= slides.length - 1) {
      stopAuto();
    } else {
      showSlide(current + 1);
    }
  }, 6000);
});

let startX = 0;
let startY = 0;

container.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
}, { passive: true });

container.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;

  if (Math.abs(dx) > 60 &&
      Math.abs(dx) > Math.abs(dy)) {
    showSlide(current + (dx < 0 ? 1 : -1));
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") {
    showSlide(current + 1);
  }
  if (e.key === "ArrowLeft") {
    showSlide(current - 1);
  }
});

showSlide(0);
/* MEDICAL MAP CONNECTION */

function addMedicalMap() {
  const phoneSlide =
    container.querySelector(".slide.phone");

  if (!phoneSlide) return;

  if (phoneSlide.querySelector(".medical-map")) return;

  const map = document.createElement("div");
  map.className = "medical-map";

  map.innerHTML = `
    <div style="color:#39e5ff;
      font-size:13px;
      letter-spacing:3px;
      margin-bottom:15px;">
      MEDICAL NAVIGATION
    </div>

    <svg viewBox="0 0 340 230">

      <g stroke="#274766"
        stroke-width="15"
        fill="none">

        <path d="M0 45 H340"/>
        <path d="M0 120 H340"/>
        <path d="M0 190 H340"/>
        <path d="M60 0 V230"/>
        <path d="M180 0 V230"/>
        <path d="M280 0 V230"/>

      </g>

      <g fill="#194363">
        <rect x="80" y="65"
          width="80" height="35" rx="5"/>

        <rect x="200" y="65"
          width="60" height="35" rx="5"/>

        <rect x="80" y="140"
          width="80" height="30" rx="5"/>
      </g>

      <path class="map-route"
        d="M60 190 V120 H180 V45 H280"/>

      <circle class="map-radar"
        cx="60" cy="190" r="15"
        fill="#39e5ff55"/>

      <circle cx="60" cy="190"
        r="7" fill="#39e5ff"
        stroke="white" stroke-width="2"/>

      <text x="60" y="218"
        fill="white" font-size="12"
        text-anchor="middle">
        현재 위치
      </text>

      <g class="map-hospital">

        <rect x="263" y="28"
          width="34" height="34"
          rx="9" fill="#ff4568"/>

        <path d="M280 35 V55 M270 45 H290"
          stroke="white"
          stroke-width="5"/>

        <text x="280" y="18"
          fill="white" font-size="12"
          text-anchor="middle">
          의료기관
        </text>

      </g>

    </svg>

    <div style="color:#bce8ff;
      font-size:13px;">
      현재 위치 → 이동 경로 → 의료기관
    </div>

    <small style="color:#a6c7e7;">
      의료기관 탐색 기능 시연용
    </small>
  `;

  phoneSlide.querySelector(".demo-phone")
    .after(map);
}

const mapObserver = new MutationObserver(
  addMedicalMap
);

mapObserver.observe(container, {
  childList: true
});

addMedicalMap();
/* QR CODE CONNECTION */

const qrImage =
  "https://eunchancho1119-spec.github.io/bamsae-annyeong/qrcode.png";

const appLink =
  "https://lovable.dev/preview/ki9vfCgc1t4pt9q3D9NTkIUA632mSuBg";

function addQRCode() {
  const slide = container.querySelector(
    ".slide.hero, .slide.ending"
  );

  if (!slide) return;

  if (slide.querySelector(".qr-panel")) return;

  const qr = document.createElement("div");

  qr.className = "qr-panel";

  qr.innerHTML = `
    <a href="${appLink}"
       target="_blank"
       rel="noopener noreferrer">
      <img src="${qrImage}"
           class="qr-image"
           alt="밤새안녕 앱 QR코드"
           style="width:120px;height:120px;object-fit:contain;background:white;padding:8px;border-radius:12px;">
    </a>

    <div class="qr-title">
      SCAN & START
    </div>

    <div class="qr-description">
      밤새안녕 앱 바로 체험하기
    </div>
  `;

  slide.querySelector(".progress-track")
    .before(qr);
}

const qrObserver = new MutationObserver(
  addQRCode
);

qrObserver.observe(container, {
  childList: true
});

addQRCode();

const teamIndex = slides.findIndex(s => s.type === "team");

if (teamIndex !== -1) {
  slides.splice(teamIndex, 1);
}

slides.push({
  title: "김둘이조",
  label: "T | TEAM INTRODUCTION",
  type: "team",
  items: [
    "김경아<br>앱 보완 및 자료조사",
    "이지현<br>발표",
    "조은찬<br>PPT 및 HTML 제작",
    "김윤정<br>앱 보완 및 자료조사"
  ],
  text: "함께 만드는 더 안전한 밤, 밤새안녕"
});

showSlide(0);

