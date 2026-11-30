/* 모바일(≤760px) 전용 정리 — 2026-11-28 사용자 요청 (wangeunji.xyz 벤치마킹)
   참고 사이트처럼: 이름 하나 + 펼쳐 둔 짧은 메뉴, 넓은 여백, 작은 회색 글, 폭이 다른 이미지가 왼쪽 정렬로 쌓임.
   데스크톱은 건드리지 않아요. site.js가 화면을 다 그린 뒤 실행돼요.
   1) 상단바: 로고 + Works · Lab · Info · Contact (Menu 버튼·시각·다이얼·Light/Dark·아래 표시줄은 숨김)
   2) studio(works)·lab: 옆으로 잘리는 띠 대신 세로 목록 */
(() => {
  const D = document, HTML = D.documentElement, BODY = D.body;
  const mq = matchMedia("all"); // 2026-11-29 사용자: 이 심플 디자인을 데스크톱에도 — 예전 값 "(max-width: 760px)"
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const S = typeof SITE !== "undefined" ? SITE : {};
  const P = typeof PROJECTS !== "undefined" ? PROJECTS : [];
  const PAGE = BODY.dataset.page;
  const sync = () => HTML.classList.toggle("m-on", mq.matches);
  sync();
  mq.addEventListener ? mq.addEventListener("change", sync) : mq.addListener(sync);

  // ---------- 1) 상단바: 펼쳐 둔 메뉴 ----------
  const hdr = $("#hdr");
  if (hdr) {
    const cur = { works: "works", project: "works", projects: "works", lab: "lab", about: "info" }[PAGE] || "";
    const items = [["works", "Studio", "works.html"], ["lab", "Lab", "lab.html"], ["info", "Info", "about.html"], ["contact", "Contact", "#contact"]];
    const nav = D.createElement("nav");
    nav.className = "m-nav"; nav.setAttribute("aria-label", "Main (mobile)");
    nav.innerHTML = items.map(([k, t, h]) => `<a href="${h}"${k === cur ? ' class="on" aria-current="page"' : ""}${k === "contact" ? " data-m-contact" : ""}>${t}</a>`).join("");
    hdr.appendChild(nav);
    // 2026-11-28 사용자: 라이트/다크 버튼은 왼쪽 위(로고 아래)에 작게. 누르기 처리는 site.js의 .md-sw 클릭을 그대로 써요
    const sw = D.createElement("div");
    sw.className = "md-sw m-sw"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "화면 밝기");
    sw.innerHTML = `<button type="button" data-m="light" aria-pressed="${HTML.dataset.mode !== "dark"}">Light</button><button type="button" data-m="dark" aria-pressed="${HTML.dataset.mode === "dark"}">Dark</button>`;
    hdr.appendChild(sw);
    nav.addEventListener("click", (e) => {
      const a = e.target.closest("[data-m-contact]"); if (!a) return;
      e.preventDefault(); const c = $(".hdr [data-contact]"); if (c) c.click(); // 원래 연락 패널을 열어요
    });
  }

  // ---------- 2) studio · lab: 세로 목록 ----------
  const M = S.manifesto || {};
  if (PAGE === "works") {
    const list = P.filter((p) => !p.draft);
    const media = $$(".cs-gd .cs-gc .media").map((m) => m.innerHTML);
    // 2026-11-28 사용자: 사진 크기는 모두 같게, 글은 제목·연도만, 글씨는 최대한 작게
    const sec = D.createElement("section");
    sec.className = "ml"; sec.setAttribute("aria-label", "Selected works");
    sec.innerHTML = `
      <header class="ml-hd">
        <p class="ml-note" aria-hidden="true"></p><!-- 2026-11-30 사용자: 철학 문장 지움 -->
        <p class="ml-cat">Selected works<br><span class="num">(${pad(list.length)})</span></p>
      </header>
      <ol class="ml-l">${list.map((p, i) => `
        <li><a class="ml-it" href="project.html#${esc(p.slug)}">
          <div class="ml-m media">${media[i] || ""}<span class="ml-ov" aria-hidden="true"><span class="ml-ov-t">${esc(p.title)}</span><span class="ml-ov-s">${esc(p.subtitle || "")}</span><span class="ml-ov-m">${esc([p.type, p.year].filter(Boolean).join(" · "))}</span><span class="ml-go" aria-label="View project"><svg viewBox="0 0 16 10" aria-hidden="true"><path d="M0 5h14.5M10.5 1l4 4-4 4"/></svg></span></span></div>
          <div class="ml-cap"><span class="ml-t">${esc(p.title)}</span><span class="ml-y num">${esc(p.year || "")}</span></div>
        </a></li>`).join("")}
      </ol>
      <a class="ml-ix" href="projects.html">Index of works</a>`;
    $("#main").appendChild(sec);
    // 2026-11-29 사용자(wangeunji.xyz 참고): 사진을 한 번 누르면 검정 반투명 위에 제목·부제(흰 글씨)와 "View project →"가 떠요.
    // 그 상태에서 View project를 누르면 작품으로 들어가고, 사진의 다른 곳을 누르면 닫혀요. 다른 사진을 누르면 그쪽으로 옮겨 가요.
    sec.addEventListener("click", (e) => {
      const it = e.target.closest(".ml-it"); if (!it) return;
      if (it.classList.contains("ov")) return; // 2026-11-30 사용자: 덮개가 열린 사진은 화살표뿐 아니라 어디를 한 번 더 눌러도 들어가기
      e.preventDefault();
      const was = it.classList.contains("ov");
      $$(".ml-it.ov", sec).forEach((x) => x.classList.remove("ov"));
      if (!was) it.classList.add("ov");
    });
    D.addEventListener("click", (e) => { if (!e.target.closest(".ml-it")) $$(".ml-it.ov", sec).forEach((x) => x.classList.remove("ov")); });
    // 2026-11-29 사용자: 가로 띠 보기에서도 같은 덮개 — 카드 이름표는 지우고, 누르면 검정 반투명 + 영어 제목·부제 + 화살표
    const ovHtml = (p) => `<span class="ml-ov" aria-hidden="true"><span class="ml-ov-t">${esc(p.title)}</span><span class="ml-ov-s">${esc(p.subtitle || "")}</span><span class="ml-ov-m">${esc([p.type, p.year].filter(Boolean).join(" · "))}</span><span class="ml-go" aria-label="View project"><svg viewBox="0 0 16 10" aria-hidden="true"><path d="M0 5h14.5M10.5 1l4 4-4 4"/></svg></span></span>`;
    $$(".cs-track .cs-card").forEach((c) => {
      const slug = (c.getAttribute("href") || "").split("#")[1], p = P.find((q) => q.slug === slug), m = $(".media", c);
      if (p && m && !$(".ml-ov", m)) m.insertAdjacentHTML("beforeend", ovHtml(p));
    });
    let dn = null;
    D.addEventListener("pointerdown", (e) => { dn = { x: e.clientX, y: e.clientY }; }, true);
    D.addEventListener("click", (e) => {
      if (!mq.matches || !HTML.classList.contains("m-strip")) return;
      const c = e.target.closest(".cs-track .cs-card");
      const close = () => $$(".cs-card.ov").forEach((x) => x.classList.remove("ov"));
      if (!c) { close(); return; }
      const moved = dn && Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 8;
      if (c.classList.contains("ov") && !moved) return; // 띠에선 카드가 반쯤 화면 밖일 수 있어, 덮개가 열린 카드를 한 번 더 누르면 어디든 들어가기(원래 전환 그대로)
      e.preventDefault(); e.stopImmediatePropagation();
      if (moved) return;
      const was = c.classList.contains("ov"); close(); if (!was) c.classList.add("ov");
    }, true);
    // 2026-11-29 사용자: 위에 보기 아이콘 두 개 — 가로 띠(예전 studio 띠) / 세로 목록. 고른 보기는 기억(yp-mvw)
    const vw = D.createElement("div");
    vw.className = "m-vw"; vw.setAttribute("role", "group"); vw.setAttribute("aria-label", "View");
    vw.innerHTML = `<button type="button" data-v="strip" aria-label="Horizontal strip" title="Strip"><svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0.5" y="0.5" width="4.5" height="11"/><rect x="6.75" y="0.5" width="4.5" height="11"/><rect x="13" y="0.5" width="4.5" height="11"/></svg></button><button type="button" data-v="list" aria-label="Vertical list" title="List"><svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0.5" y="0.5" width="17" height="4.5"/><rect x="0.5" y="7" width="17" height="4.5"/></svg></button>`;
    BODY.appendChild(vw);
    const apply = (v, save) => {
      HTML.classList.toggle("m-strip", v === "strip");
      if (v === "strip") HTML.classList.remove("cs-grid");
      $$("button", vw).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
      if (save) { try { localStorage.setItem("yp-mvw", v); } catch (e) {} }
      scrollTo(0, 0);
      requestAnimationFrame(() => dispatchEvent(new Event("resize")));
    };
    let mv = "list"; try { mv = localStorage.getItem("yp-mvw") || "list"; } catch (e) {}
    apply(mv, false);
    vw.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) apply(b.dataset.v, true); });
  }
  if (PAGE === "lab") {
    const L = S.lab || {}, items = L.items || [];
    const sec = D.createElement("section");
    sec.className = "ml ml-lab"; sec.setAttribute("aria-label", "Lab");
    sec.innerHTML = `
      <header class="ml-hd">
        <p class="ml-note">${esc(L.note || "")}</p>
        <p class="ml-cat">Lab<br><span class="num">(${pad(items.length)})</span></p>
      </header>
      <ol class="ml-r">${items.map((it, i) => `
        <li><a class="ml-row${it.soon ? " soon" : ""}" ${it.href ? `href="${esc(it.href)}"` : 'aria-disabled="true"'}>
          <span class="ml-t">${esc(it.title)}</span>
          <span class="ml-y num">${it.soon ? "Soon" : esc(it.year || "")}</span>
        </a></li>`).join("")}
      </ol>`;
    $("#main").appendChild(sec);
  }
  if (PAGE === "works" || PAGE === "lab") {
    // 띠의 휠 처리(세로 스크롤 막기)는 모바일 목록에서 끄고, 첫 방문 로딩 인트로도 건너뛰어요
    addEventListener("wheel", (e) => { if (mq.matches && !HTML.classList.contains("m-strip")) e.stopImmediatePropagation(); }, { capture: true, passive: true });
    if (mq.matches) { const hi = $(".hi"); if (hi) hi.remove(); HTML.classList.remove("hi-on"); }
  }
})();
