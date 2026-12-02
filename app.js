const SOLUTIONS = {
  "3pl": {
    tag: "SMART 3PL",
    title: "국내 3PL 풀필먼트",
    desc: "입고·보관·피킹·합포장·당일 출고까지 WMS로 자동화합니다.",
    flow: ["주문 수집", "바코드 피킹", "검수·패킹", "당일 출고", "송장 전송"],
    features: [
      { title: "카페24 · 오픈마켓 연동", body: "주문 수집부터 송장 등록까지 API 자동 처리" },
      { title: "평일 15시 당일 출고", body: "합포장·사은품 동봉·브랜드 맞춤 패키징 지원" },
      { title: "유통기한 · LOT 관리", body: "선입선출(FEFO) 및 재고 부족 실시간 알림" },
      { title: "투명한 월 정산", body: "입출고·보관·택배 내역을 한눈에 확인" },
    ],
  },
  overseas: {
    tag: "CROSS-BORDER",
    title: "해외물류 · 글로벌몰 입고",
    desc: "인천공항 직항 특송과 현지 거점으로 전 세계 18개국에 빠르게 배송합니다.",
    flow: ["국내 집하", "해외 라벨링", "항공/해상 출항", "현지 통관", "FBA/고객 배송"],
    features: [
      { title: "Amazon FBA · Qoo10 · Shopee", body: "FNSKU 바코드 부착 및 플랫폼 규격 완벽 대응" },
      { title: "항공 특송 D+2 ~ D+4", body: "미국·일본·동남아·유럽 직항 스페이스 상시 확보" },
      { title: "해외 현지 풀필먼트", body: "LA·도쿄·싱가포르 현지 창고 연계 당일 배송" },
      { title: "해외 반품 핸들링", body: "현지 반품 검수 및 재입고로 손실 최소화" },
    ],
  },
  export: {
    tag: "GLOBAL EXPORT",
    title: "해상·항공 수출 및 통관 대행",
    desc: "소량 LCL부터 컨테이너 FCL, 수출 서류·FTA 원산지증명까지 원스톱 처리합니다.",
    flow: ["운임 확정", "수출 서류", "수출신고", "선적·B/L", "바이어 인도"],
    features: [
      { title: "LCL 정기 혼적 · FCL 선복", body: "부산항·인천항 주간 정기 스케줄, 소량도 합리적 운임" },
      { title: "수출 서류 · 영세율 증빙", body: "C/I·P/L·수출신고필증·B/L 원스톱 발급" },
      { title: "FTA 원산지증명(CO)", body: "한-미·한-EU·아세안 협정 세율로 바이어 관세 절감" },
      { title: "화장품·식품·특수화물", body: "MSDS·해외 인증 검토 및 안전 선적 지원" },
    ],
  },
};

const CASE_STUDIES = [
  {
    cat: "overseas",
    catLabel: "해외물류 · FBA",
    title: "K-뷰티 미국 Amazon FBA 정기 입고",
    desc: "안산 센터 라벨링 + 직항 운송으로 재고 품절 해소",
    metric: "-32%",
    metricDesc: "국제 물류비 절감",
  },
  {
    cat: "3pl",
    catLabel: "국내 3PL",
    title: "카페24 패션몰 월 18,000건 자동 출고",
    desc: "API 주문 통합 수집과 바코드 스캔 검수 도입",
    metric: "0.04%",
    metricDesc: "오배송률 달성",
  },
  {
    cat: "export",
    catLabel: "수출 · 통관",
    title: "건기식 동남아 4개국 해상 수출 대행",
    desc: "FTA 원산지증명과 항온 FCL 선적 일원화",
    metric: "2.1x",
    metricDesc: "수출 통관 속도",
  },
];

const TRACKING_SAMPLES = {
  "AF-2026-US3092": {
    service: "미국 Amazon FBA (ONT8) · 항공 특송",
    route: "ICN (인천) ✈ LAX (로스앤젤레스)",
    eta: "예상 도착: 2026-12-03 (현지 기준)",
    status: "미국 수입통관 완료 · FBA 센터 이동 중",
    steps: [
      { title: "안산 허브 입고·검수", time: "11-30 10:15", state: "done" },
      { title: "FBA 라벨링·수출신고", time: "11-30 16:40", state: "done" },
      { title: "인천공항 항공기 출항", time: "12-01 09:20", state: "done" },
      { title: "미국 LAX 수입통관 완료", time: "12-02 04:10", state: "current" },
      { title: "Amazon ONT8 최종 입고", time: "12-03 예정", state: "todo" },
    ],
  },
  "AF-2026-SG7710": {
    service: "싱가포르 B2B 해상 수출 · LCL 혼적",
    route: "PUS (부산신항) 🚢 SIN (싱가포르항)",
    eta: "예상 도착: 2026-12-08",
    status: "부산항 선적 완료 · 해상 운송 중",
    steps: [
      { title: "보세창고 반입·CBM 계측", time: "11-28 14:00", state: "done" },
      { title: "C/I·P/L 및 수출신고 수리", time: "11-29 11:30", state: "done" },
      { title: "부산신항 컨테이너 선적", time: "12-01 19:00", state: "current" },
      { title: "싱가포르항 입항·통관", time: "12-07 예정", state: "todo" },
      { title: "바이어 창고 최종 인도", time: "12-08 예정", state: "todo" },
    ],
  },
  "AF-2026-KR8841": {
    service: "카페24 연동 국내 3PL 풀필먼트",
    route: "안산 3PL 센터 📦 서울 강남구",
    eta: "배송 완료: 2026-12-02 11:24",
    status: "고객 수령 완료 (카페24 송장 자동 반영)",
    steps: [
      { title: "카페24 주문 자동 수집", time: "12-01 13:05", state: "done" },
      { title: "바코드 피킹·CCTV 패킹", time: "12-01 14:42", state: "done" },
      { title: "CJ대한통운 집하·출고", time: "12-01 17:15", state: "done" },
      { title: "강남 터미널 배송 출발", time: "12-02 08:10", state: "done" },
      { title: "고객 최종 배송 완료", time: "12-02 11:24", state: "done" },
    ],
  },
};

const FAQ_ITEMS = [
  {
    q: "카페24 주문과 송장이 자동으로 연동되나요?",
    a: "네. 카페24 공식 API로 주문 수집부터 출고 후 송장 등록까지 자동 처리됩니다.",
  },
  {
    q: "소량 물량이나 초기 브랜드도 이용할 수 있나요?",
    a: "가능합니다. 최소 물량(MOQ) 제한 없이 소량 3PL·해외 특송·LCL 혼적부터 시작할 수 있습니다.",
  },
  {
    q: "수출 서류(C/I·P/L·수출신고·FTA)도 대행해주나요?",
    a: "네. 전담 수출·관세팀이 서류 작성, 수출신고필증, FTA 원산지증명까지 원스톱 지원합니다.",
  },
  {
    q: "계약 후 입고·출고까지 얼마나 걸리나요?",
    a: "국내 3PL은 평균 2~3영업일 내 시작 가능하며, 해외·수출 건은 견적 확정 즉시 진행됩니다.",
  },
];

const $ = (id) => document.getElementById(id);
let currentCalcSvc = "3pl";
let lastQuoteSummary = "";
let lastQuoteData = { title: "", leadTime: "", lines: [], total: 0 };

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 3000);
}

function applySiteConfig() {
  const cfg = window.SITE_CONFIG || {};
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const key = el.dataset.cfg;
    if (cfg[key]) el.textContent = cfg[key];
  });
}

/* 1. Animated Global Logistics Route Canvas */
function initRouteCanvas() {
  const canvas = $("routeCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;

  const nodes = [
    { x: 0.72, y: 0.44, label: "ICN/PUS", hub: true },
    { x: 0.88, y: 0.38, label: "TYO" },
    { x: 0.92, y: 0.28, label: "LAX" },
    { x: 0.62, y: 0.72, label: "SIN" },
    { x: 0.24, y: 0.30, label: "FRA" },
    { x: 0.14, y: 0.56, label: "JFK" },
    { x: 0.50, y: 0.60, label: "SGN" },
  ];

  const routes = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [3, 4],
  ];

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 0.0045;

    routes.forEach(([aIdx, bIdx], i) => {
      const a = { x: nodes[aIdx].x * w, y: nodes[aIdx].y * h };
      const b = { x: nodes[bIdx].x * w, y: nodes[bIdx].y * h };
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - 48;

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(mx, my, b.x, b.y);
      ctx.strokeStyle = "rgba(34, 211, 238, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const p = (t + i * 0.17) % 1;
      const px = (1 - p) * (1 - p) * a.x + 2 * (1 - p) * p * mx + p * p * b.x;
      const py = (1 - p) * (1 - p) * a.y + 2 * (1 - p) * p * my + p * p * b.y;
      ctx.beginPath();
      ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = "#22d3ee";
      ctx.fill();
    });

    nodes.forEach((n) => {
      const x = n.x * w;
      const y = n.y * h;
      ctx.beginPath();
      ctx.arc(x, y, n.hub ? 5 : 3, 0, Math.PI * 2);
      ctx.fillStyle = n.hub ? "#10b981" : "#60a5fa";
      ctx.fill();
      ctx.font = "600 10px sans-serif";
      ctx.fillStyle = "rgba(148, 163, 184, 0.7)";
      ctx.fillText(n.label, x + 8, y + 3);
    });

    requestAnimationFrame(draw);
  }
  draw();
}

/* 2. Reveal & KPI Counter Animation */
function initRevealAndCounters() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        entry.target.querySelectorAll("[data-count]").forEach(animateCounter);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

function animateCounter(el) {
  if (el.dataset.animated) return;
  el.dataset.animated = "1";
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const start = performance.now();
  const dur = 1100;
  function step(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("ko-KR")) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* 3. Solutions Tabs */
function renderSolution(key) {
  const s = SOLUTIONS[key];
  if (!s) return;
  const flowHtml = s.flow
    .map((f, idx) => `<span class="flow-step">${f}</span>${idx < s.flow.length - 1 ? '<span class="flow-arrow">→</span>' : ""}`)
    .join("");
  const featHtml = s.features
    .map((ft) => `<div class="sol-feat"><h4>${ft.title}</h4><p>${ft.body}</p></div>`)
    .join("");

  $("solutionStage").innerHTML = `
    <div class="sol-layout">
      <div class="sol-intro">
        <span class="sol-tag">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="sol-flow">${flowHtml}</div>
      </div>
      <div class="sol-features">${featHtml}</div>
    </div>
  `;
}

/* 4. Interactive Quote Calculator */
function configureCalcService(svc) {
  currentCalcSvc = svc;
  document.querySelectorAll("#calcServicePills .pill-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.svc === svc);
  });

  const regionWrap = $("fieldRegionWrap");
  const qRange = $("calcQtyRange");
  const qInput = $("calcQtyInput");
  const wRange = $("calcWeightRange");
  const wInput = $("calcWeightInput");

  if (svc === "3pl") {
    regionWrap.style.display = "none";
    $("calcPrimaryLabel").textContent = "월 출고 건수 (건)";
    $("calcSecondaryLabel").textContent = "보관 팔레트 수 (PLT)";
    qRange.min = 100; qRange.max = 15000; qRange.step = 100; qRange.value = 1200; qInput.value = 1200;
    wRange.min = 1; wRange.max = 100; wRange.step = 1; wRange.value = 12; wInput.value = 12;
  } else if (svc === "air") {
    regionWrap.style.display = "block";
    $("calcPrimaryLabel").textContent = "발송 박스 / 건수 (건)";
    $("calcSecondaryLabel").textContent = "총 화물 중량 (kg)";
    qRange.min = 1; qRange.max = 200; qRange.step = 1; qRange.value = 20; qInput.value = 20;
    wRange.min = 5; wRange.max = 2000; wRange.step = 5; wRange.value = 120; wInput.value = 120;
  } else if (svc === "ocean") {
    regionWrap.style.display = "block";
    $("calcPrimaryLabel").textContent = "총 부피 (CBM)";
    $("calcSecondaryLabel").textContent = "총 팔레트 수 (PLT)";
    qRange.min = 1; qRange.max = 60; qRange.step = 1; qRange.value = 8; qInput.value = 8;
    wRange.min = 1; wRange.max = 40; wRange.step = 1; wRange.value = 6; wInput.value = 6;
  } else {
    regionWrap.style.display = "block";
    $("calcPrimaryLabel").textContent = "입고 상품 수량 (SKU 총 개)";
    $("calcSecondaryLabel").textContent = "총 발송 중량 (kg)";
    qRange.min = 100; qRange.max = 20000; qRange.step = 100; qRange.value = 1500; qInput.value = 1500;
    wRange.min = 10; wRange.max = 3000; wRange.step = 10; wRange.value = 250; wInput.value = 250;
  }
  updateQuoteCalculation();
}

function updateQuoteCalculation() {
  const qty = Math.max(1, Number($("calcQtyInput").value || 1));
  const weight = Math.max(1, Number($("calcWeightInput").value || 1));
  const region = $("calcRegion").value;
  const optCafe24 = $("optCafe24").checked;
  const optCustoms = $("optCustoms").checked;
  const optTemp = $("optTemp").checked;
  const optLabel = $("optLabel").checked;

  const regionMul = { US: 1.0, JP: 0.72, SEA: 0.82, EU: 1.15, CN: 0.68 }[region] || 1.0;
  const regionKo = { US: "미국/북미", JP: "일본", SEA: "동남아", EU: "유럽", CN: "중국/중화권" }[region];

  let title = "";
  let leadTime = "";
  const lines = [];

  if (currentCalcSvc === "3pl") {
    title = "국내 3PL 풀필먼트 월 예상 견적";
    leadTime = "당일 15시 마감 출고 · 카페24 API 실시간 연동 지원";
    const storageUnit = optTemp ? 55000 : 38000;
    const storageCost = weight * storageUnit;
    const pickUnit = qty >= 5000 ? 780 : qty >= 2000 ? 880 : 950;
    const pickCost = qty * pickUnit;
    const courierCost = qty * 2550;
    const labelCost = optLabel ? qty * 120 : 0;
    lines.push(["팔레트 보관료 (" + weight + " PLT)", storageCost]);
    lines.push(["입출고·피킹·패킹 작업비 (" + qty.toLocaleString() + "건)", pickCost]);
    lines.push(["예상 택배 운임 (평균 단가)", courierCost]);
    if (optCafe24) lines.push(["카페24 · WMS API 연동비", 0]);
    if (labelCost) lines.push(["바코드·라벨링 부가작업", labelCost]);
  } else if (currentCalcSvc === "air") {
    title = `해외 항공 특송 (${regionKo}) 예상 견적`;
    leadTime = "예상 리드타임: 인천공항 출항 후 D+2 ~ D+4";
    const perKg = Math.round(7400 * regionMul);
    const freight = weight * perKg;
    const handling = qty * 6500;
    const customs = optCustoms ? 55000 : 0;
    const label = optLabel ? qty * 3000 : 0;
    lines.push([`국제 항공 운임 (${weight}kg × ${perKg.toLocaleString()}원)`, freight]);
    lines.push([`수출 포장·핸들링 (${qty}박스)`, handling]);
    if (customs) lines.push(["수출신고필증 · 인보이스 통관 대행", customs]);
    if (label) lines.push(["해외 규격 라벨링", label]);
  } else if (currentCalcSvc === "ocean") {
    title = `해상 수출 LCL/FCL (${regionKo}) 예상 견적`;
    leadTime = "예상 리드타임: 부산/인천항 출항 후 D+5 ~ D+18";
    const perCbm = Math.round(145000 * regionMul);
    const oceanFreight = qty * perCbm;
    const portLocal = 180000 + weight * 22000;
    const customs = optCustoms ? 88000 : 0;
    const tempExtra = optTemp ? Math.round(oceanFreight * 0.25) : 0;
    lines.push([`해상 운임 (${qty} CBM 기준)`, oceanFreight]);
    lines.push([`부대비용·THC·팔레타이징 (${weight} PLT)`, portLocal]);
    if (customs) lines.push(["수출 통관 · B/L · FTA 원산지 서류", customs]);
    if (tempExtra) lines.push(["항온·리퍼 컨테이너 할증", tempExtra]);
  } else {
    title = `아마존 FBA · 글로벌몰 입고 (${regionKo}) 예상 견적`;
    leadTime = "예상 리드타임: 검수·라벨링 후 D+4 ~ D+9 센터 입고";
    const perKg = Math.round(6900 * regionMul);
    const freight = weight * perKg;
    const prep = qty * (optLabel ? 320 : 180);
    const customs = optCustoms ? 77000 : 0;
    lines.push([`국제 FBA 특송 운임 (${weight}kg)`, freight]);
    lines.push([`FBA Prep 검수·FNSKU 라벨링 (${qty.toLocaleString()}개)`, prep]);
    if (customs) lines.push(["수출신고 및 현지 DDP 통관 대행", customs]);
  }

  const total = lines.reduce((acc, [, v]) => acc + v, 0);
  $("resServiceName").textContent = title;
  $("resTotalPrice").textContent = `${total.toLocaleString("ko-KR")}원`;
  $("resLeadTime").textContent = leadTime;
  $("resBreakdown").innerHTML = lines
    .map(([k, v]) => `<div class="res-line"><span>${k}</span><strong>${v === 0 ? "무료 포함" : v.toLocaleString("ko-KR") + "원"}</strong></div>`)
    .join("");

  lastQuoteData = { title, leadTime, lines, total };
  lastQuoteSummary = `${title} | 예상합계 ${total.toLocaleString("ko-KR")}원 (${lines.map(([k]) => k).join(", ")})`;
}

function openPrintableQuote() {
  const cfg = window.SITE_CONFIG || {};
  const q = lastQuoteData;
  const vat = Math.round(q.total * 0.1);
  const grand = q.total + vat;
  const today = new Date().toLocaleDateString("ko-KR");
  const rows = q.lines
    .map(
      ([label, val], idx) => `
      <tr>
        <td style="text-align:center">${idx + 1}</td>
        <td>${esc(label)}</td>
        <td style="text-align:right">${val === 0 ? "무료 포함" : val.toLocaleString("ko-KR") + "원"}</td>
      </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><title>${esc(cfg.brandKo || "(주)에어로")} 예상 견적서</title>
  <style>
    body{font-family:"Malgun Gothic",sans-serif;color:#111;margin:32px;line-height:1.5}
    .head{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #0f172a;padding-bottom:14px;margin-bottom:20px}
    h1{margin:0;font-size:26px;letter-spacing:4px}
    .meta{font-size:13px;color:#334155}
    .box{background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:14px 16px;margin-bottom:18px;font-size:13px}
    table{width:100%;border-collapse:collapse;margin-bottom:18px;font-size:13.5px}
    th,td{border:1px solid #cbd5e1;padding:10px 12px}
    th{background:#0f172a;color:#fff}
    .sum td{font-weight:700;background:#eff6ff}
    .foot{font-size:12px;color:#475569;margin-top:20px;border-top:1px solid #e2e8f0;padding-top:12px}
    @media print{.no-print{display:none}}
  </style></head><body>
  <div class="head">
    <div><h1>물류 예상 견적서</h1><div class="meta">견적일자: ${today} | 구분: ${esc(q.title)}</div></div>
    <div style="text-align:right"><strong>${esc(cfg.brandKo || "(주)에어로")} (${esc(cfg.brandEn || "AERO")})</strong><div class="meta">${esc(cfg.phone || "")} · ${esc(cfg.email || "")}</div></div>
  </div>
  <div class="box">
    <strong>공급자 정보</strong><br/>
    ${esc(cfg.bizNumber || "")}<br/>
    소재지: ${esc(cfg.addressMain || "")}<br/>
    안내: ${esc(q.leadTime)}
  </div>
  <table>
    <thead><tr><th style="width:52px">No.</th><th>항목 및 산출 기준</th><th style="width:160px">예상 금액 (공급가)</th></tr></thead>
    <tbody>
      ${rows}
      <tr><td colspan="2" style="text-align:right"><strong>공급가액 소계</strong></td><td style="text-align:right"><strong>${q.total.toLocaleString("ko-KR")}원</strong></td></tr>
      <tr><td colspan="2" style="text-align:right">부가세 (VAT 10% 별도)</td><td style="text-align:right">${vat.toLocaleString("ko-KR")}원</td></tr>
      <tr class="sum"><td colspan="2" style="text-align:right">예상 합계금액 (VAT 포함)</td><td style="text-align:right">${grand.toLocaleString("ko-KR")}원</td></tr>
    </tbody>
  </table>
  <div class="foot">
    * 본 문서는 홈페이지 실시간 시뮬레이션 기준 예상 견적서이며, 실제 화물 규격·유류할증료·월 약정 물량에 따라 정식 견적서로 최종 확정됩니다.<br/>
    * 정식 견적 및 계약 문의: ${esc(cfg.phone || "010-6680-0340")} / ${esc(cfg.email || "aero-main@naver.com")}
  </div>
  <div class="no-print" style="margin-top:20px;text-align:center">
    <button onclick="window.print()" style="padding:10px 22px;background:#2563eb;color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer">🖨️ 인쇄 / PDF로 저장</button>
  </div>
  </body></html>`;

  const w = window.open("", "_blank", "width=840,height=780");
  if (!w) {
    showToast("팝업이 차단되었습니다. 브라우저 팝업을 허용해주세요.");
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

/* 5. Tracking Lookup */
function renderTracking(code) {
  const clean = code.trim().toUpperCase();
  const data = TRACKING_SAMPLES[clean];
  const wrap = $("trackingResult");
  if (!data) {
    wrap.innerHTML = `<div class="track-summary"><div><strong>조회 결과 없음 (${clean})</strong><br/><small style="color:#94a3b8">위 샘플 번호 버튼을 눌러 실시간 트래킹 화면을 체험해보세요.</small></div></div>`;
    return;
  }
  const stepsHtml = data.steps
    .map((s) => `<div class="track-step ${s.state}"><strong>${s.title}</strong><small>${s.time}</small></div>`)
    .join("");
  wrap.innerHTML = `
    <div class="track-summary">
      <div>
        <strong style="font-size:15px;color:#22d3ee">${clean}</strong> · <strong>${data.service}</strong>
        <div style="font-size:13px;color:#94a3b8;margin-top:2px">${data.route} | ${data.eta}</div>
      </div>
      <span class="route-tag tag-green">${data.status}</span>
    </div>
    <div class="track-timeline">${stepsHtml}</div>
  `;
}

/* 6. Cases & FAQ */
function renderCases(cat = "all") {
  const list = cat === "all" ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.cat === cat);
  $("casesGrid").innerHTML = list
    .map(
      (c) => `
      <article class="glass-card case-card">
        <div>
          <span class="case-cat">${c.catLabel}</span>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
        <div class="case-result">
          <strong>${c.metric}</strong>
          <span>${c.metricDesc}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function renderFaq() {
  $("faqList").innerHTML = FAQ_ITEMS.map(
    (item, idx) => `
      <div class="faq-item ${idx === 0 ? "open" : ""}">
        <button type="button" class="faq-q">
          <span>${item.q}</span>
          <span class="ico">+</span>
        </button>
        <div class="faq-a">${item.a}</div>
      </div>
    `
  ).join("");

  $("faqList").querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });
}

/* 7. Inquiries (Backend SQLite on local server + Real Email via FormSubmit + LocalStorage history) */
const HAS_LOCAL_API =
  location.hostname === "127.0.0.1" ||
  location.hostname === "localhost" ||
  location.hostname.endsWith(".trycloudflare.com");

async function submitInquiry(payload) {
  const cfg = window.SITE_CONFIG || {};
  const targetEmail = cfg.email || "aero-main@naver.com";
  let emailSent = false;

  // 1) Local SQLite backend if running locally
  if (HAS_LOCAL_API) {
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}
  }

  // 2) Live Email Delivery via FormSubmit AJAX (no paid account needed)
  if (!HAS_LOCAL_API || location.hostname.endsWith(".trycloudflare.com")) {
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[${cfg.brandKo || "(주)에어로"} 홈페이지 문의] ${payload.company || payload.name} - ${payload.service_type}`,
          _template: "table",
          _captcha: "false",
          담당자명: payload.name,
          회사명: payload.company || "-",
          이메일: payload.email,
          연락처: payload.phone || "-",
          관심서비스: payload.service_type,
          월예상물량: payload.monthly_volume,
          첨부예상견적: payload.quote_summary || "-",
          문의내용: payload.message,
        }),
      });
      if (res.ok) emailSent = true;
    } catch {}
  }

  // 3) Local browser record for instant verification in admin modal
  const key = "aero_inquiries_local";
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  const saved = { id: Date.now(), ...payload, emailSent, created_at: new Date().toLocaleString("ko-KR") };
  existing.unshift(saved);
  localStorage.setItem(key, JSON.stringify(existing));
  return saved;
}

async function fetchInquiries() {
  if (HAS_LOCAL_API) {
    try {
      const res = await fetch("/api/inquiries");
      if (res.ok) return await res.json();
    } catch {}
  }
  return JSON.parse(localStorage.getItem("aero_inquiries_local") || "[]");
}

function esc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initRouteCanvas();
  initRevealAndCounters();

  // Mobile nav
  $("btnMenuToggle").addEventListener("click", () => $("navLinks").classList.toggle("open"));
  $("navLinks").querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => $("navLinks").classList.remove("open"));
  });

  // Solutions
  renderSolution("3pl");
  document.querySelectorAll(".sol-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sol-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSolution(btn.dataset.sol);
    });
  });

  // Calculator
  document.querySelectorAll("#calcServicePills .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => configureCalcService(btn.dataset.svc));
  });
  $("calcQtyRange").addEventListener("input", (e) => { $("calcQtyInput").value = e.target.value; updateQuoteCalculation(); });
  $("calcQtyInput").addEventListener("input", (e) => { $("calcQtyRange").value = e.target.value; updateQuoteCalculation(); });
  $("calcWeightRange").addEventListener("input", (e) => { $("calcWeightInput").value = e.target.value; updateQuoteCalculation(); });
  $("calcWeightInput").addEventListener("input", (e) => { $("calcWeightRange").value = e.target.value; updateQuoteCalculation(); });
  ["calcRegion", "optCafe24", "optCustoms", "optTemp", "optLabel"].forEach((id) => {
    $(id).addEventListener("change", updateQuoteCalculation);
  });
  configureCalcService("3pl");

  $("btnApplyQuoteToContact").addEventListener("click", () => {
    $("attachedQuoteBanner").style.display = "flex";
    $("attachedQuoteText").textContent = lastQuoteSummary;
    const mapSvc = {
      "3pl": "국내 3PL 풀필먼트",
      air: "해외 항공 특송 / 크로스보더",
      ocean: "해상 수출 (LCL/FCL) 및 통관",
      fba: "아마존 FBA / 큐텐 / 쇼피 입고",
    };
    $("inqService").value = mapSvc[currentCalcSvc] || "3PL + 해외물류 + 수출 통합";
    $("contact").scrollIntoView({ behavior: "smooth" });
    showToast("예상 견적 조건이 문의 폼에 자동 첨부되었습니다.");
  });

  $("btnClearQuote").addEventListener("click", () => {
    $("attachedQuoteBanner").style.display = "none";
    $("attachedQuoteText").textContent = "";
  });

  $("btnPrintQuotePdf").addEventListener("click", openPrintableQuote);

  $("btnCopyAddress").addEventListener("click", async () => {
    const addr = (window.SITE_CONFIG && window.SITE_CONFIG.addressMain) || "15418 경기 안산시 단원구 별망로159번길 12";
    try {
      await navigator.clipboard.writeText(addr);
      showToast("안산 물류센터 주소가 복사되었습니다.");
    } catch {
      showToast(addr);
    }
  });

  // Tracking
  renderTracking("AF-2026-US3092");
  $("trackingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    renderTracking($("trackingInput").value || "AF-2026-US3092");
  });
  document.querySelectorAll(".sample-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("trackingInput").value = btn.dataset.track;
      renderTracking(btn.dataset.track);
    });
  });

  // Cases
  renderCases("all");
  document.querySelectorAll("#caseFilterBar .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#caseFilterBar .filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCases(btn.dataset.cat);
    });
  });

  // Pricing billing toggle
  $("billingToggle").addEventListener("change", (e) => {
    const yearly = e.target.checked;
    $("lblMonthly").classList.toggle("active", !yearly);
    $("lblYearly").classList.toggle("active", yearly);
    document.querySelectorAll(".tier-price").forEach((box) => {
      if (box.dataset.custom) return;
      const val = Number(yearly ? box.dataset.year : box.dataset.month);
      box.querySelector("strong").textContent = `${val.toLocaleString("ko-KR")}원`;
    });
  });

  document.querySelectorAll("[data-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan;
      $("attachedQuoteBanner").style.display = "flex";
      $("attachedQuoteText").textContent = `선택 요금제: ${plan} (${$("billingToggle").checked ? "연간 약정 20% 할인" : "월간 계약"})`;
    });
  });

  // FAQ
  renderFaq();

  // Contact form
  $("contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      name: $("inqName").value,
      company: $("inqCompany").value,
      email: $("inqEmail").value,
      phone: $("inqPhone").value,
      service_type: $("inqService").value,
      monthly_volume: $("inqVolume").value,
      quote_summary: $("attachedQuoteBanner").style.display !== "none" ? $("attachedQuoteText").textContent : "",
      message: $("inqMessage").value,
    };
    try {
      await submitInquiry(payload);
      $("inquiryFeedback").innerHTML = `<span style="color:#34d399">✓ 상담 문의가 정상 접수되었습니다. 담당 매니저가 빠르게 연락드리겠습니다.</span>`;
      $("contactForm").reset();
      $("attachedQuoteBanner").style.display = "none";
      showToast("상담 문의가 접수되었습니다!");
    } catch (err) {
      $("inquiryFeedback").innerHTML = `<span style="color:#f87171">오류: ${esc(err.message)}</span>`;
    }
  });

  // Admin modal
  $("btnOpenAdminModal").addEventListener("click", async () => {
    $("adminModal").classList.add("open");
    const items = await fetchInquiries();
    const box = $("adminInquiryList");
    if (!items.length) {
      box.innerHTML = `<p style="color:#94a3b8;text-align:center;padding:24px 0">아직 접수된 문의가 없습니다. 하단 문의 폼에서 테스트 문의를 남겨보세요.</p>`;
      return;
    }
    box.innerHTML = items
      .map(
        (x) => `
        <div class="inq-item">
          <div style="display:flex;justify-content:space-between;gap:10px;margin-bottom:6px">
            <strong>${esc(x.name)} ${x.company ? `(${esc(x.company)})` : ""}</strong>
            <small style="color:#94a3b8">${esc(x.created_at)}</small>
          </div>
          <div style="color:#22d3ee;margin-bottom:4px">${esc(x.service_type)} · ${esc(x.monthly_volume)} · ${esc(x.email)} ${x.phone ? `· ${esc(x.phone)}` : ""}</div>
          ${x.quote_summary ? `<div style="font-size:12px;color:#34d399;margin-bottom:6px">📎 ${esc(x.quote_summary)}</div>` : ""}
          <div style="color:#e2e8f0;white-space:pre-wrap">${esc(x.message)}</div>
        </div>
      `
      )
      .join("");
  });
  $("btnCloseAdminModal").addEventListener("click", () => $("adminModal").classList.remove("open"));
  $("adminModal").addEventListener("click", (e) => {
    if (e.target === $("adminModal")) $("adminModal").classList.remove("open");
  });
});
