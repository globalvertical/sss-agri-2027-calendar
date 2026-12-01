/* ============================================================
   THE LANDING CALENDAR 2027 — page-turn application
   ============================================================ */
(() => {
  "use strict";

  const D = window.ALMANAC_DATA;
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
  const WEEKDAYS_FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const SAIL_DAYS = [13, 24, 10, 14, 12, 9, 14, 11, 8, 13, 10, 8];
  const STATUS = { prime: "Prime", good: "Good", watch: "Watch", hold: "Hold" };
  const PHOTOS = {
    greenhouse: { src: "assets/img/page-greenhouse.jpg", alt: "Seedlings in nursery pots inside a greenhouse" },
    pots: { src: "assets/img/page-pots.jpg", alt: "Horticulturists tending potted seedlings in a greenhouse" },
    trailers: { src: "assets/img/page-trailer.jpg", alt: "Agricultural trailer working a harvest field" }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
  const reduceMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const toDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d, 12);
  };
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
  const diffDays = (a, b) => Math.round((a - b) / 86400000);
  const isWeekend = (d) => d.getDay() === 0 || d.getDay() === 6;
  const short = (d) => `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
  const full = (d) => `${WEEKDAYS_FULL[(d.getDay() + 6) % 7].slice(0, 3)} ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
  const moneyK = (n) => "$" + (n / 1000).toFixed(1) + "k";
  const rangeK = (a, b) => `${moneyK(a)}–${moneyK(b)}`;
  const rangeShort = (a, b) => {
    if (a.getMonth() === b.getMonth()) {
      return a.getDate() === b.getDate() ? `${a.getDate()} ${MONTHS_SHORT[a.getMonth()]}` : `${a.getDate()}–${b.getDate()} ${MONTHS_SHORT[a.getMonth()]}`;
    }
    return `${short(a)}–${short(b)}`;
  };

  /* ------------------------------------------------------------
     HOLIDAYS
     ------------------------------------------------------------ */
  const H = (() => {
    const cn = new Map();
    D.holidays.CN.forEach((h) => {
      for (let d = toDate(h.start); d <= toDate(h.end); d = addDays(d, 1)) {
        const key = iso(d);
        if (!cn.has(key)) cn.set(key, []);
        cn.get(key).push(h);
      }
    });
    const au = {};
    D.destinations.forEach((dest) => {
      const map = new Map();
      [...D.holidays.AU.national, ...D.holidays.AU[dest.state]].forEach((h) => {
        if (!map.has(h.date)) map.set(h.date, []);
        if (!map.get(h.date).some((x) => x.name === h.name)) map.get(h.date).push(h);
      });
      au[dest.id] = map;
    });
    return { cn, au };
  })();

  const cnOn = (d) => H.cn.get(iso(d)) || [];
  const auOn = (d, destId) => (H.au[destId] && H.au[destId].get(iso(d))) || [];
  const isCnHoliday = (d) => cnOn(d).length > 0;
  const isAuHoliday = (d, destId) => auOn(d, destId).length > 0;

  function prevBusiness(d, country, destId) {
    let x = new Date(d), guard = 0;
    while (guard++ < 30) {
      if (country === "cn" && isCnHoliday(x)) { x = addDays(x, -1); continue; }
      if (country === "au" && isAuHoliday(x, destId)) { x = addDays(x, -1); continue; }
      if (isWeekend(x)) { x = addDays(x, -1); continue; }
      break;
    }
    return x;
  }
  function nextBusiness(d, country, destId) {
    let x = new Date(d), guard = 0;
    while (guard++ < 30) {
      if (country === "cn" && isCnHoliday(x)) { x = addDays(x, 1); continue; }
      if (country === "au" && isAuHoliday(x, destId)) { x = addDays(x, 1); continue; }
      if (isWeekend(x)) { x = addDays(x, 1); continue; }
      break;
    }
    return x;
  }

  function cnHolidaysInMonth(monthIndex) {
    return D.holidays.CN.filter((h) => {
      const s = toDate(h.start), e = toDate(h.end);
      const ms = new Date(2027, monthIndex, 1, 12);
      const me = new Date(2027, monthIndex + 1, 0, 12);
      return s <= me && e >= ms;
    });
  }
  function auHolidaysInMonth(monthIndex, destId) {
    const state = D.destinations.find((x) => x.id === destId).state;
    return [...D.holidays.AU.national, ...D.holidays.AU[state]]
      .filter((h) => toDate(h.date).getMonth() === monthIndex)
      .filter((h, i, arr) => arr.findIndex((x) => x.date === h.date && x.name === h.name) === i)
      .sort((a, b) => toDate(a.date) - toDate(b.date));
  }

  /* Group same festival into one line (Easter, Christmas). */
  function groupHolidays(list) {
    const groups = [];
    list.forEach((h) => {
      let group = h.name;
      if (/Easter|Good Friday|Holy Saturday|Easter Sunday|Easter Monday/i.test(h.name)) group = "Easter";
      if (/Christmas|Boxing/i.test(h.name)) group = "Christmas & Boxing";
      const found = groups.find((g) => g.name === group);
      if (found) found.dates.push(toDate(h.date));
      else groups.push({ name: group, dates: [toDate(h.date)] });
    });
    return groups.map((g) => {
      const dates = [...new Map(g.dates.map((d) => [iso(d), d])).values()].sort((a, b) => a - b);
      return { name: g.name, start: dates[0], end: dates[dates.length - 1], days: dates.length };
    });
  }

  function cnHolidayEntries(monthIndex) {
    return cnHolidaysInMonth(monthIndex).map((h) => ({
      date: rangeShort(toDate(h.start), toDate(h.end)),
      name: h.name,
      days: h.days
    }));
  }
  function auHolidayEntries(monthIndex, destId) {
    return groupHolidays(auHolidaysInMonth(monthIndex, destId)).map((g) => ({
      date: rangeShort(g.start, g.end),
      name: g.name,
      days: g.days
    }));
  }

  /* ------------------------------------------------------------
     PLAN
     ------------------------------------------------------------ */
  const params = new URLSearchParams(window.location.search);
  const pick = (list, value, fallback) => (list.some((x) => x.id === value) ? value : fallback);
  const state = {
    originId: pick(D.origins, params.get("from"), "tianjin"),
    destId: pick(D.destinations, params.get("to"), "brisbane"),
    productId: pick(D.products, params.get("cargo"), "greenhouse")
  };

  let plan = null;
  let currentIndex = null;
  let flipping = false;
  let dragStart = null;
  let toastTimer = null;

  const statusFor = (score) => (score >= 90 ? "prime" : score >= 75 ? "good" : score >= 60 ? "watch" : "hold");
  const seasonWord = (s) => (s >= 92 ? "Peak season" : s >= 80 ? "Strong season" : s >= 66 ? "Workable season" : s >= 52 ? "Soft season" : "Off-season");
  const tier = (ratio) => (ratio <= 1.08 ? "Low" : ratio <= 1.22 ? "Fair" : ratio <= 1.55 ? "High" : "Peak");

  function buildPlan() {
    const origin = D.origins.find((x) => x.id === state.originId);
    const dest = D.destinations.find((x) => x.id === state.destId);
    const product = D.products.find((x) => x.id === state.productId);
    const transit = origin.transit[dest.id];
    const worst = origin.worst[dest.id];
    const raw = D.rates.map((r) => {
      const low = r.low + origin.adjustment + dest.rateAdjustment;
      const high = r.high + origin.adjustment + dest.rateAdjustment;
      return { ...r, low, high, mid: (low + high) / 2 };
    });
    const minMid = Math.min(...raw.map((r) => r.mid));
    const maxMid = Math.max(...raw.map((r) => r.mid));

    const months = raw.map((r, i) => {
      const sail = new Date(2027, i, SAIL_DAYS[i], 12);
      const eta = nextBusiness(addDays(sail, transit), "au", dest.id);
      const inMarket = nextBusiness(addDays(eta, dest.buffer), "au", dest.id);
      const arrivalMonth = inMarket.getMonth();
      const arrivalYear = inMarket.getFullYear();
      const season = product.season[arrivalMonth];
      const rateScore = 100 - ((r.mid - minMid) / (maxMid - minMid)) * 65;
      const bookBy = prevBusiness(addDays(sail, -35), "cn");
      const docsBy = prevBusiness(addDays(sail, -14), "cn");
      const orderBy = prevBusiness(addDays(sail, -product.leadTime), "cn");
      const warnings = [];
      let penalties = 3;

      D.holidays.CN.forEach((h) => {
        const s = toDate(h.start), e = toDate(h.end);
        if (sail >= s && sail <= e) {
          penalties += h.major ? 12 : 6;
          warnings.push({ title: h.name, date: rangeShort(s, e) });
        } else if (s > sail && diffDays(s, sail) <= 14) {
          penalties += h.major ? 6 : 2;
          warnings.push({ title: h.name, date: short(s) });
        } else if (e < sail && diffDays(sail, e) <= 7) {
          penalties += h.major ? 5 : 2;
          warnings.push({ title: `${h.name} recovery`, date: short(e) });
        }
      });

      if (i === 0) penalties += 5;
      if (i === 8) penalties += 3;

      [...D.holidays.AU.national, ...D.holidays.AU[dest.state]].forEach((h) => {
        const hd = toDate(h.date);
        if (Math.abs(diffDays(inMarket, hd)) <= 3) {
          const heavy = /Christmas|Boxing|New Year/i.test(h.name);
          penalties += heavy ? 12 : 4;
          warnings.push({ title: h.name, date: short(hd) });
        }
      });

      if (i >= 5 && i <= 9) penalties += 2;
      if (dest.id === "brisbane" && i >= 6 && i <= 9) penalties += 3;
      if (i >= 8 || i <= 3) penalties += product.bmsb;

      // 2026 cargo flow is a demand-pressure input, not a rate forecast.
      const vol = D.volumes[i];
      let demandAdjustment = 0;
      if (vol && vol.value != null && vol.mom != null) {
        if (vol.mom >= 15) demandAdjustment = 3;
        else if (vol.mom >= 5) demandAdjustment = 1;
        else if (vol.mom <= -10) demandAdjustment = -1;
      }
      penalties += demandAdjustment;

      if (arrivalYear > 2027) {
        penalties += 4;
        warnings.push({ title: "2028 calendar", date: "January" });
      }

      const bufferScore = clamp(100 - penalties, 20, 100);
      const score = Math.round(rateScore * 0.42 + season * 0.43 + bufferScore * 0.15);

      return {
        index: i,
        name: MONTHS[i],
        short: MONTHS_SHORT[i],
        num: pad(i + 1),
        low: r.low,
        high: r.high,
        mid: r.mid,
        season,
        rateScore,
        bufferScore,
        score,
        status: statusFor(score),
        rateTier: tier(r.mid / minMid),
        sail,
        bookBy,
        docsBy,
        orderBy,
        eta,
        inMarket,
        arrivalMonth,
        arrivalYear,
        transit,
        worst,
        warnings,
        editorial: D.monthEditorial[i],
        holidayCN: cnHolidayEntries(i),
        holidayAU: auHolidayEntries(i, dest.id)
      };
    });

    const ranked = [...months].sort((a, b) => b.score - a.score || a.mid - b.mid);
    const golden = [];
    for (const m of ranked) {
      const spaced = golden.every((g) => {
        const d = Math.abs(g.index - m.index);
        return Math.min(d, 12 - d) > 1;
      });
      if (spaced) golden.push(m);
      if (golden.length === 3) break;
    }
    for (const m of ranked) {
      if (golden.length >= 3) break;
      if (!golden.some((g) => g.index === m.index)) golden.push(m);
    }
    golden.sort((a, b) => a.index - b.index);
    const goldenSet = new Set(golden.map((m) => m.index));
    const best = ranked[0];
    months.forEach((m) => {
      m.isGolden = goldenSet.has(m.index);
      m.isBest = m.index === best.index;
    });

    return { origin, dest, product, transit, worst, months, golden, best, minMid, maxMid };
  }

  /* ------------------------------------------------------------
     PAGE RENDERING
     ------------------------------------------------------------ */
  function shortHolidayName(name) {
    if (/Spring Festival/i.test(name)) return "Spring Festival";
    if (/New Year/i.test(name)) return "New Year";
    if (/National Day/i.test(name)) return "National Day";
    if (/Labour Day/i.test(name)) return "Labour Day";
    if (/Easter|Good Friday/i.test(name)) return "Easter";
    if (/Christmas|Boxing/i.test(name)) return "Christmas";
    if (/Anzac/i.test(name)) return "Anzac Day";
    if (/Ekka/i.test(name)) return "Ekka";
    if (/AFL/i.test(name)) return "AFL Grand Final";
    if (/Melbourne Cup/i.test(name)) return "Melbourne Cup";
    if (/King's Birthday/i.test(name)) return "King's Birthday";
    if (/Australia Day/i.test(name)) return "Australia Day";
    return name.replace(/\s*\(.*?\)/g, "");
  }

  function calCells(m) {
    const first = new Date(2027, m.index, 1, 12);
    const offset = (first.getDay() + 6) % 7;
    const days = new Date(2027, m.index + 1, 0, 12).getDate();
    const sailStart = addDays(m.sail, -3);
    const sailEnd = addDays(m.sail, 4);
    const cells = WEEKDAYS.map((d) => `<span class="cal-head">${d}</span>`);

    for (let i = 0; i < offset; i++) cells.push(`<span class="cal-day is-empty" aria-hidden="true"></span>`);
    for (let day = 1; day <= days; day++) {
      const date = new Date(2027, m.index, day, 12);
      const inWindow = date >= sailStart && date <= sailEnd;
      const cn = cnOn(date);
      const au = auOn(date, state.destId);
      const classes = ["cal-day"];
      if (inWindow) classes.push("is-window");
      if (inWindow && m.isGolden) classes.push("is-golden");
      if (date.getTime() === m.sail.getTime()) classes.push("is-sail-date");
      if (isWeekend(date)) classes.push("is-weekend");
      if (cn.length) classes.push("has-cn");
      if (au.length) classes.push("has-au");
      const title = [full(date), ...cn.map((h) => h.name), ...au.map((h) => h.name)].join(" · ");
      const cnStart = cn.length > 0 && !isCnHoliday(addDays(date, -1));
      const auStart = au.length > 0 && !isAuHoliday(addDays(date, -1), state.destId);
      const tags = `${cnStart ? '<span class="cell-tag cell-tag--cn">CN</span>' : ""}${auStart ? '<span class="cell-tag cell-tag--au">AU</span>' : ""}`;
      const labels = `${cnStart ? `<span class="day-holiday-label day-holiday-label--cn">${shortHolidayName(cn[0].name)}</span>` : ""}${auStart ? `<span class="day-holiday-label day-holiday-label--au">${shortHolidayName(au[0].name)}</span>` : ""}`;
      cells.push(`<span class="${classes.join(" ")}" title="${esc(title)}"><span>${day}</span>${tags}${labels ? `<span class="day-holiday-labels">${labels}</span>` : ""}</span>`);
    }
    return cells.join("");
  }

  function weeksInMonth(m) {
    const first = new Date(2027, m.index, 1, 12);
    const offset = (first.getDay() + 6) % 7;
    const days = new Date(2027, m.index + 1, 0, 12).getDate();
    return Math.ceil((offset + days) / 7);
  }

  function holidayGroupHTML(type, entries) {
    const isCN = type === "cn";
    const country = isCN ? "China" : `Australia · ${plan.dest.state}`;
    return `<div class="holiday-group holiday-group--${type}">
      <div class="group-head">
        <span class="country-badge">${isCN ? "CN" : "AU"}</span>
        <div class="country-block">
          <span class="country">${country}</span>
          <span class="group-sub">${isCN ? "Factory &amp; port closures" : "Office &amp; delivery closures"}</span>
        </div>
      </div>
      ${entries.length ? entries.map((e) => `<div class="holiday-entry">
        <span class="h-date">${e.date}</span>
        <span class="h-detail"><span class="h-name">${e.name}</span><span class="h-days">${e.days} ${e.days === 1 ? "day" : "days"}</span></span>
      </div>`).join("") : `<p class="holiday-empty">No public holiday</p>`}
    </div>`;
  }

  function pageContent(m) {
    const sailStart = addDays(m.sail, -3);
    const sailEnd = addDays(m.sail, 4);
    const ribbon = m.isBest ? "Best window" : m.isGolden ? "Golden window" : `${STATUS[m.status]} window`;
    const ribbonClass = m.isBest ? "is-best" : m.isGolden ? "is-golden" : "";
    const windowLabel = m.isGolden ? "Golden sailing window" : "Sailing window";
    const photo = PHOTOS[state.productId] || PHOTOS.greenhouse;

    return `
      <div class="page-head">
        <div>
          <span class="page-year">2027</span>
          <h1>${m.name}</h1>
          <p class="page-kicker">${m.editorial.season} · ${seasonWord(m.season)} on arrival</p>
        </div>
        <div class="page-head-side">
          <span class="page-ribbon ${ribbonClass}">${ribbon}</span>
          <div class="page-index">${m.num}<small>/12</small></div>
        </div>
      </div>
      <div class="page-rule"></div>
      <div class="page-body">
        <div class="cal-panel">
          <div class="cal-topline">
            <p class="window-line${m.isGolden ? " is-golden" : ""}"><i></i>${windowLabel} <strong>${rangeShort(sailStart, sailEnd)}</strong></p>
            <div class="cal-key">
              <span><span class="tag-key tag-key--cn">CN</span>China holiday</span>
              <span><span class="tag-key tag-key--au">AU</span>Australia holiday</span>
            </div>
          </div>
          <div class="cal-grid" style="--weeks:${weeksInMonth(m)}">${calCells(m)}</div>
        </div>
        <aside class="month-notes">
          <figure class="page-photo">
            <img src="${photo.src}" alt="${photo.alt}" draggable="false">
            <figcaption class="photo-caption"><span>${plan.product.short}</span><span>2027</span></figcaption>
          </figure>
          <div class="golden-card${m.isGolden ? "" : " is-sail"}">
            <span class="gc-label">${m.isGolden ? "Golden sailing window" : "Sailing window"}</span>
            <strong>${rangeShort(sailStart, sailEnd)}</strong>
            <span class="gc-sub">Book ${short(m.bookBy)} · sail ${short(m.sail)} · in market ${short(m.inMarket)}</span>
            <span class="gc-rate">Rate guide ${rangeK(m.low, m.high)} / 40HQ</span>
          </div>
          <div class="holiday-ledger">
            <div class="notes-label"><span>Public holidays · 2027</span><span>CN / AU</span></div>
            ${holidayGroupHTML("cn", m.holidayCN)}
            ${holidayGroupHTML("au", m.holidayAU)}
          </div>
          <div class="golden-list">
            <div class="gl-head"><span>Golden windows</span><span>Book by</span></div>
            ${plan.golden.map((g, i) => `<button class="gl-row${g.index === m.index ? " is-current" : ""}" type="button" data-goto="${g.index}">
              <span class="gl-rank">0${i + 1}</span>
              <span class="gl-month">${g.name}</span>
              <span class="gl-window">${rangeShort(addDays(g.sail, -3), addDays(g.sail, 4))}</span>
              <span class="gl-book">${short(g.bookBy)}</span>
            </button>`).join("")}
          </div>
        </aside>
      </div>
      <div class="page-foot">
        <p class="foot-note"><b>2027 · ${plan.origin.name} → ${plan.dest.name}</b> · ${plan.product.name} · ${m.transit} days planning transit</p>
        <p class="foot-note foot-note--right">Planning benchmark · not a quotation</p>
      </div>`;
  }

  function renderRail() {
    const rail = $("#monthRail");
    rail.innerHTML = plan.months.map((m) => `<button class="month-tab${m.index === currentIndex ? " is-active" : ""}${m.isGolden ? " is-golden" : ""}${m.isBest ? " is-best" : ""}" type="button" role="tab" aria-selected="${m.index === currentIndex}" data-index="${m.index}"><span>${m.short}</span><i class="tab-dot" aria-hidden="true"></i></button>`).join("");
    $$(".month-tab", rail).forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.index);
        if (target === currentIndex) return;
        turnTo(target, target > currentIndex ? "next" : "prev");
      });
    });
    const active = $(`.month-tab[data-index="${currentIndex}"]`, rail);
    if (active && rail.scrollWidth > rail.clientWidth) {
      rail.scrollLeft = active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2;
    }
    $("#goldenWindows").textContent = plan.golden.map((m) => m.short).join(" · ");
  }

  function updateTitle() {
    const m = plan.months[currentIndex];
    document.title = `${m.name} 2027 — The Landing Calendar | SSS Agri Import`;
  }

  function setPage(index) {
    currentIndex = index;
    $("#currentPage").innerHTML = pageContent(plan.months[index]);
    renderRail();
    updateTitle();
  }

  function setBusy(value) {
    $("#prevBtn").disabled = value;
    $("#nextBtn").disabled = value;
    $("#pageCorner").disabled = value;
    $("#originSelect").disabled = value;
    $("#destSelect").disabled = value;
    $("#productSelect").disabled = value;
    $("#pageViewport").setAttribute("aria-busy", String(value));
    $$(".month-tab").forEach((b) => { b.disabled = value; });
  }

  function turnTo(index, direction) {
    if (flipping || index === currentIndex) return;
    const target = plan.months[index];
    if (!target) return;
    flipping = true;
    setBusy(true);

    const dir = direction || (index > currentIndex ? "next" : "prev");
    const currentPage = $("#currentPage");
    const underPage = $("#underPage");
    const layer = $("#flipLayer");
    const front = $(".flip-face--front", layer);
    const currentHTML = currentPage.innerHTML;
    const targetHTML = pageContent(target);

    if (dir === "next") {
      underPage.innerHTML = targetHTML;
      front.innerHTML = `<div class="calendar-page">${currentHTML}</div>`;
    } else {
      underPage.innerHTML = currentHTML;
      front.innerHTML = `<div class="calendar-page">${targetHTML}</div>`;
    }
    currentPage.classList.add("is-hidden");
    layer.hidden = false;
    layer.classList.remove("is-next", "is-prev");
    void layer.offsetWidth;
    layer.classList.add(`is-${dir}`);

    const duration = reduceMotion() ? 20 : 790;
    window.setTimeout(() => {
      currentPage.innerHTML = targetHTML;
      currentPage.classList.remove("is-hidden");
      underPage.innerHTML = "";
      layer.hidden = true;
      layer.classList.remove("is-next", "is-prev");
      front.innerHTML = "";
      currentIndex = index;
      renderRail();
      updateTitle();
      flipping = false;
      setBusy(false);
    }, duration);
  }

  /* ------------------------------------------------------------
     CONTROLS / DATA
     ------------------------------------------------------------ */
  function populate() {
    $("#originSelect").innerHTML = D.origins.map((o) => `<option value="${o.id}">${o.name}</option>`).join("");
    $("#destSelect").innerHTML = D.destinations.map((o) => `<option value="${o.id}">${o.name} · ${o.state}</option>`).join("");
    $("#productSelect").innerHTML = D.products.map((o) => `<option value="${o.id}">${o.name}</option>`).join("");
    $("#originSelect").value = state.originId;
    $("#destSelect").value = state.destId;
    $("#productSelect").value = state.productId;
  }

  function syncURL() {
    const p = new URLSearchParams();
    p.set("from", state.originId);
    p.set("to", state.destId);
    p.set("cargo", state.productId);
    try { history.replaceState(null, "", `${window.location.pathname}?${p.toString()}`); } catch (e) {}
  }

  function refresh() {
    plan = buildPlan();
    if (currentIndex == null) currentIndex = plan.best.index;
    $("#transitValue").textContent = `${plan.transit} days`;
    $("#transitWorst").textContent = `allow ${plan.worst}`;
    $("#goldenWindows").textContent = plan.golden.map((m) => m.short).join(" · ");
    $("#currentPage").innerHTML = pageContent(plan.months[currentIndex]);
    renderRail();
    updateTitle();
    syncURL();
  }

  function openData() {
    const dlg = $("#dataDialog");
    if (!dlg.open) dlg.showModal();
    document.body.classList.add("is-locked");
  }
  function closeData() {
    const dlg = $("#dataDialog");
    if (dlg.open) dlg.close();
    document.body.classList.remove("is-locked");
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function bind() {
    $("#originSelect").addEventListener("change", (e) => { state.originId = e.target.value; refresh(); });
    $("#destSelect").addEventListener("change", (e) => { state.destId = e.target.value; refresh(); });
    $("#productSelect").addEventListener("change", (e) => { state.productId = e.target.value; refresh(); });

    document.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-goto]");
      if (!jump || flipping) return;
      e.preventDefault();
      turnTo(Number(jump.dataset.goto));
    });

    $("#prevBtn").addEventListener("click", () => turnTo((currentIndex + 11) % 12, "prev"));
    $("#nextBtn").addEventListener("click", () => turnTo((currentIndex + 1) % 12, "next"));
    $("#pageCorner").addEventListener("click", () => turnTo((currentIndex + 1) % 12, "next"));
    $("#printBtn").addEventListener("click", () => {
      if (flipping) return;
      window.print();
    });

    const dataDialog = $("#dataDialog");
    $("#openData").addEventListener("click", openData);
    $("#openDataBottom").addEventListener("click", openData);
    $("#closeData").addEventListener("click", closeData);
    dataDialog.addEventListener("click", (e) => { if (e.target === dataDialog) closeData(); });
    dataDialog.addEventListener("close", () => document.body.classList.remove("is-locked"));

    document.addEventListener("keydown", (e) => {
      if (dataDialog.open) return;
      if (e.target.closest("select, input, textarea")) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); if (!flipping) turnTo((currentIndex + 11) % 12, "prev"); }
      if (e.key === "ArrowRight") { e.preventDefault(); if (!flipping) turnTo((currentIndex + 1) % 12, "next"); }
    });

    const frame = $(".calendar-frame");
    frame.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, select")) return;
      dragStart = { x: e.clientX, y: e.clientY };
      frame.style.cursor = "grabbing";
    });
    const endDrag = (e) => {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      dragStart = null;
      frame.style.cursor = "";
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4 && !flipping) {
        if (dx < 0) turnTo((currentIndex + 1) % 12, "next");
        else turnTo((currentIndex + 11) % 12, "prev");
      }
    };
    frame.addEventListener("pointerup", endDrag);
    frame.addEventListener("pointercancel", () => { dragStart = null; frame.style.cursor = ""; });
    frame.addEventListener("pointerleave", () => { dragStart = null; frame.style.cursor = ""; });

    window.addEventListener("beforeprint", () => {
      $("#currentPage").classList.remove("is-hidden");
      $("#flipLayer").hidden = true;
      $("#underPage").innerHTML = "";
    });
  }

  function init() {
    Object.values(PHOTOS).forEach((p) => { const img = new Image(); img.src = p.src; });
    populate();
    refresh();
    bind();
    requestAnimationFrame(() => document.body.classList.add("is-ready"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
