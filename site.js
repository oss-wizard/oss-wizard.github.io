"use strict";

const byId = (id) => document.getElementById(id);
const iconFile = document.body.classList.contains("guide-page")
  ? "../assets/icons.svg"
  : "assets/icons.svg";
const setIcon = (button, symbol) =>
  button.querySelector("use").setAttribute("href", iconFile + "#" + symbol);
const dialog = byId("image-dialog");

function labelThemeButton(button, dark) {
  const label = dark ? "라이트 화면 보기" : "다크 화면 보기";
  button.setAttribute("aria-label", label);
  button.title = label;
  setIcon(button, dark ? "sun" : "moon");
}

function openScreenshot(src, title, alt) {
  if (!dialog || !dialog.showModal) {
    window.open(src, "_blank", "noopener");
    return;
  }
  byId("dialog-title").textContent = title;
  const image = byId("dialog-image");
  image.alt = alt;
  image.src = src;
  labelThemeButton(
    dialog.querySelector(".dialog-theme"),
    src.endsWith("-dark.webp"),
  );
  document.body.classList.add("dialog-open");
  dialog.showModal();
  dialog.querySelector(".lightbox-scroll").scrollTo(0, 0);
  dialog.querySelector("[data-close-dialog]").focus();
}
if (dialog) {
  dialog.querySelector(".dialog-theme").addEventListener("click", (event) => {
    const image = byId("dialog-image");
    const dark = image.src.endsWith("-light.webp");
    image.src = image.src.replace(
      /-(light|dark)\.webp$/,
      dark ? "-dark.webp" : "-light.webp",
    );
    labelThemeButton(event.currentTarget, dark);
  });
  dialog
    .querySelector("[data-close-dialog]")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () =>
    document.body.classList.remove("dialog-open"),
  );
}
document.querySelectorAll("a[data-screenshot]").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openScreenshot(
      link.href,
      link.dataset.screenshot,
      link.querySelector("img").alt,
    );
  });
});

function initTour() {
  const panel = byId("tour-panel");
  if (!panel) return;
  const views = [
    {
      key: "dashboard",
      section: "대시보드",
      title: ["지금 확인할", "위험을 한눈에"],
      description:
        "심각도 분포와 월별 추이를 살펴보고, 영향이 큰 저장소부터 확인합니다.",
      alt: "심각도별 현황, 월별 추이, 영향 저장소 순위를 보여주는 대시보드",
      guide: "dashboard",
    },
    {
      key: "sbom",
      section: "SBOM 관리",
      title: ["이 저장소에 설치된", "패키지와 버전"],
      description:
        "직접·간접 의존성을 구분하고 패키지별 설치 버전, 생태계, 매칭된 취약점을 확인합니다.",
      alt: "저장소의 SBOM 의존성 목록에 표시된 패키지명, 설치 버전과 심각도",
      guide: "upload",
    },
    {
      key: "detail",
      section: "취약점 분석",
      title: ["공지 한 건의", "근거를 자세히"],
      description:
        "공개 공지와 AI 요약을 읽고 현재 설치 버전, 수정 경계, KEV·EPSS 기준일을 대조합니다.",
      alt: "취약점 상세 화면의 공지, AI 요약, 설치 버전과 위험 지표",
      guide: "vulnerabilities",
    },
    {
      key: "response",
      section: "대응·결재",
      title: ["누가 어디까지", "조치했는지"],
      description:
        "저장소별 매칭을 선택해 상태를 변경하거나 결재를 상신하고, 이후 변경 이력을 확인합니다.",
      alt: "저장소와 패키지별 조치 상태, 이력과 결재 상신 버튼",
      guide: "response",
    },
    {
      key: "chat",
      section: "AI 챗봇",
      title: ["질문에서", "설치 근거까지"],
      description:
        "특정 CVE의 영향을 묻고, 조회 권한이 있는 저장소와 그 안에서 확인된 패키지·버전을 함께 봅니다.",
      alt: "Log4j 질문에 영향 저장소와 패키지 버전을 함께 제시한 AI 챗봇 예시",
      guide: "chat",
    },
    {
      key: "notifications",
      section: "알림",
      title: ["필요한 이벤트를", "담당자에게"],
      description:
        "관계사와 심각도에 맞춰 규칙을 관리하고 개인 수신 설정에서 이메일과 방해 금지 시간을 조정합니다.",
      alt: "조직에 적용되는 알림 규칙, 이벤트와 수신 대상 설정",
      guide: "notifications",
    },
  ];
  const tabList = document.querySelector(".tour-tabs");
  const tabs = [...tabList.querySelectorAll("[data-view]")];
  const slideDuration = 4500;
  tabList.style.setProperty("--slide-duration", slideDuration + "ms");
  const search = new URLSearchParams(location.search);
  let selected = Math.max(
    0,
    views.findIndex((v) => v.key === search.get("screen")),
  );
  let theme = "light";
  let timer = null;
  const play = byId("tour-play"),
    themeButton = byId("tour-theme"),
    shot = byId("tour-image");
  function render(animate) {
    const v = views[selected];
    tabs.forEach((t, i) => {
      t.tabIndex = i === selected ? 0 : -1;
      t.setAttribute("aria-selected", String(i === selected));
    });
    panel.setAttribute("aria-labelledby", tabs[selected].id);
    byId("tour-type").textContent = v.section;
    const heading = byId("tour-name");
    heading.replaceChildren(
      document.createTextNode(v.title[0] + " "),
      document.createElement("br"),
      document.createTextNode(v.title[1]),
    );
    byId("tour-description").textContent = v.description;
    byId("tour-link").href = "guide/#" + v.guide;
    byId("tour-position").textContent = selected + 1 + " / " + views.length;
    byId("tour-progress").style.width =
      (100 * (selected + 1)) / views.length + "%";
    shot.src = "assets/screens/" + v.key + "-" + theme + ".webp";
    shot.alt = v.alt;
    byId("tour-shot").setAttribute("aria-label", v.section + " 화면 확대");
    if (animate) {
      shot.classList.remove("shot-change");
      void shot.offsetWidth;
      shot.classList.add("shot-change");
    }
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    tabList.classList.remove("is-playing");
    play.setAttribute("aria-pressed", "false");
    play.setAttribute("aria-label", "제품 화면 자동 재생");
    play.title = "제품 화면 자동 재생";
    setIcon(play, "play");
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      pause();
      selected = i;
      render(true);
    });
    tab.addEventListener("keydown", (e) => {
      const next = {
        ArrowRight: (i + 1) % views.length,
        ArrowLeft: (i + views.length - 1) % views.length,
        Home: 0,
        End: views.length - 1,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      tabs[next].click();
      tabs[next].focus();
    });
  });
  function startPlayback() {
    if (timer !== null) return;
    tabList.classList.add("is-playing");
    play.setAttribute("aria-pressed", "true");
    play.setAttribute("aria-label", "자동 재생 일시정지");
    play.title = "자동 재생 일시정지";
    setIcon(play, "pause");
    timer = setInterval(() => {
      selected = (selected + 1) % views.length;
      render(true);
    }, slideDuration);
  }
  play.addEventListener("click", () => {
    if (timer === null) startPlayback();
    else pause();
  });
  byId("start-tour").addEventListener("click", startPlayback);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  if ("IntersectionObserver" in window) {
    let panelWasVisible = false;
    new IntersectionObserver(([entry]) => {
      if (panelWasVisible && !entry.isIntersecting) pause();
      panelWasVisible = entry.isIntersecting;
    }).observe(panel);
  }
  themeButton.addEventListener("click", () => {
    pause();
    theme = theme === "light" ? "dark" : "light";
    labelThemeButton(themeButton, theme === "dark");
    render(true);
  });
  const expand = () => {
    pause();
    openScreenshot(shot.src, views[selected].section, shot.alt);
  };
  byId("tour-expand").addEventListener("click", expand);
  byId("tour-shot").addEventListener("click", expand);
  render(false);
}
initTour();

function initPageScroll() {
  const header = document.querySelector(".site-header");
  const page = document.documentElement;
  const hero = document.querySelector(".hero");
  const items = [...document.querySelectorAll("[data-scroll-item], .manual-shot")];
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

  function draw() {
    const height = page.clientHeight;
    const range = Math.max(1, page.scrollHeight - height);
    const scroll = Math.min(range, Math.max(0, window.scrollY));
    const headerHeight = header.offsetHeight;
    const heroHeight = hero?.offsetHeight;
    // Read layout positions before writing transforms. A card's painted position
    // includes the previous frame's motion and would feed back into the next frame.
    const tops = motion.matches
      ? items.map(item => {
          const parent = item.offsetParent;
          return parent ? parent.getBoundingClientRect().top + item.offsetTop : null;
        })
      : [];

    header.style.setProperty("--read-progress", (scroll / range).toFixed(4));
    if (!motion.matches) return;
    if (heroHeight) hero.style.setProperty("--hero-progress", Math.min(1, scroll / heroHeight).toFixed(4));
    tops.forEach((top, i) => {
      if (top === null) return; // The guide search can hide whole chapters.
      // The last row must settle even when the footer prevents further scrolling.
      const entry = Math.min(Math.max(0, top - height * 0.34), range - scroll);
      const exit = Math.max(0, headerHeight - top);
      const phase = Math.min(1, entry / (height * 0.60)) - Math.min(0.28, exit / (height * 0.60));
      items[i].style.setProperty("--entry", phase.toFixed(4));
    });
  }
  // A webview can deliver scroll events while animation frames are suspended.
  window.addEventListener("scroll", draw, { passive: true });
  window.addEventListener("resize", draw);
  window.addEventListener("pageshow", draw);
  motion.addEventListener("change", draw);
  if ("ResizeObserver" in window) new ResizeObserver(draw).observe(document.querySelector("main"));
  draw();
}
initPageScroll();

const motionTargets = document.querySelectorAll([
  ".hero-art", ".section-head", ".screen-stage", ".feature-visual", ".callout-inner",
  ".role-shortcuts a", ".guide-article h2", ".manual-shot",
].join(", "));
if (motionTargets.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) entry.target.classList.remove("reveal");
        else if (entry.intersectionRatio >= 0.18) entry.target.classList.add("reveal");
      }
    },
    { threshold: [0, 0.18] },
  );
  for (const target of motionTargets) {
    const image = target.querySelector("img");
    if (image && !image.complete) {
      image.addEventListener("load", () => observer.observe(target), { once: true });
    } else {
      observer.observe(target);
    }
  }
}

function initGuide() {
  const input = byId("guide-search");
  if (!input) return;
  const sections = [...document.querySelectorAll(".guide-article")];
  const links = new Map([...document.querySelectorAll(".toc a")].map(link => [link.hash.slice(1), link]));
  const select = byId("mobile-toc"),
    result = byId("search-status");
  const header = document.querySelector(".site-header");
  const mobileToc = select.closest(".mobile-toc");
  const clean = (s) => s.normalize("NFKC").toLocaleLowerCase("ko").trim();
  const texts = sections.map((s) =>
    clean(s.textContent + " " + (s.dataset.keywords || "")),
  );
  function filter() {
    const terms = clean(input.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    sections.forEach((s, i) => {
      const show = terms.every((word) => texts[i].includes(word));
      s.hidden = !show;
      links.get(s.id).hidden = !show;
      if (show) matches++;
    });
    result.textContent = terms.length ? "검색 결과 " + matches + "개 항목" : "";
    byId("empty-search").hidden = matches > 0;
    markVisible();
  }
  function activate(id) {
    for (const [key, link] of links) {
      if (key === id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    select.value = id;
  }
  input.addEventListener("input", filter);
  byId("clear-search").addEventListener("click", () => {
    input.value = "";
    filter();
    input.focus();
  });
  select.addEventListener("change", () => {
    const id = select.value;
    input.value = "";
    filter();
    if (location.hash === "#" + id) byId(id).scrollIntoView();
    else location.hash = id;
  });
  function showAnchor(hash) {
    const target = byId(hash.slice(1));
    const chapter = target?.closest(".guide-article");
    if (!chapter) return;
    if (chapter.hidden) {
      input.value = "";
      filter();
      target.scrollIntoView();
    }
    activate(chapter.id);
  }
  document.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (link) showAnchor(link.hash);
  });
  window.addEventListener("hashchange", () => showAnchor(location.hash));
  let scheduled = false;
  function markVisible() {
    scheduled = false;
    const top = header.offsetHeight + mobileToc.offsetHeight + 30;
    const visible = sections.filter((s) => !s.hidden);
    const current =
      visible.filter((s) => s.getBoundingClientRect().top <= top).pop() ||
      visible[0];
    activate(current?.id || "");
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(markVisible);
      }
    },
    { passive: true },
  );
  markVisible();
}
initGuide();
