(() => {
  "use strict";

  const payload = window.PENGUIN_DATA;
  if (!payload || !Array.isArray(payload.rows)) {
    return;
  }

  const rows = payload.rows;
  const results = payload.results;
  const SVG_NS = "http://www.w3.org/2000/svg";

  const METRICS = {
    flipper_length_mm: {
      label: "鳍长",
      axis: "鳍长 (mm)",
      unit: "mm",
      tickDecimals: 0,
      valueDecimals: 0,
    },
    bill_length_mm: {
      label: "喙长",
      axis: "喙长 (mm)",
      unit: "mm",
      tickDecimals: 0,
      valueDecimals: 1,
    },
    bill_depth_mm: {
      label: "喙深",
      axis: "喙深 (mm)",
      unit: "mm",
      tickDecimals: 0,
      valueDecimals: 1,
    },
    body_mass_g: {
      label: "体重",
      axis: "体重 (g)",
      unit: "g",
      tickDecimals: 0,
      valueDecimals: 0,
    },
  };

  const SPECIES = {
    Adelie: { color: "#ff8062", label: "Adelie", n: 152 },
    Chinstrap: { color: "#f2c14e", label: "Chinstrap", n: 68 },
    Gentoo: { color: "#38c7b5", label: "Gentoo", n: 124 },
  };

  const state = {
    x: "flipper_length_mm",
    y: "body_mass_g",
    activeSpecies: new Set(Object.keys(SPECIES)),
  };

  function svgElement(tag, attributes = {}, text = null) {
    const element = document.createElementNS(SVG_NS, tag);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, String(value));
    });
    if (text !== null) {
      element.textContent = text;
    }
    return element;
  }

  function isFiniteNumber(value) {
    return typeof value === "number" && Number.isFinite(value);
  }

  function mean(values) {
    return values.length
      ? values.reduce((sum, value) => sum + value, 0) / values.length
      : null;
  }

  function median(values) {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2
      ? sorted[middle]
      : (sorted[middle - 1] + sorted[middle]) / 2;
  }

  function stdDev(values) {
    if (values.length < 2) return null;
    const average = mean(values);
    const variance =
      values.reduce((sum, value) => sum + (value - average) ** 2, 0) /
      (values.length - 1);
    return Math.sqrt(variance);
  }

  function pearson(xs, ys) {
    const n = xs.length;
    if (n < 2 || n !== ys.length) return null;
    const meanX = mean(xs);
    const meanY = mean(ys);
    let numerator = 0;
    let sumXX = 0;
    let sumYY = 0;
    for (let index = 0; index < n; index += 1) {
      const dx = xs[index] - meanX;
      const dy = ys[index] - meanY;
      numerator += dx * dy;
      sumXX += dx * dx;
      sumYY += dy * dy;
    }
    const denominator = Math.sqrt(sumXX * sumYY);
    return denominator === 0 ? null : numerator / denominator;
  }

  function regression(xs, ys) {
    const n = xs.length;
    const r = pearson(xs, ys);
    if (n < 3 || r === null) {
      return { r: null, r2: null, slope: null, intercept: null };
    }
    const sx = stdDev(xs);
    const sy = stdDev(ys);
    if (!sx || !sy) {
      return { r: null, r2: null, slope: null, intercept: null };
    }
    const slope = r * (sy / sx);
    const intercept = mean(ys) - slope * mean(xs);
    return { r, r2: r * r, slope, intercept };
  }

  function formatMeasure(value, metric, decimals = null) {
    if (!isFiniteNumber(value)) return "—";
    const config = METRICS[metric];
    const digits = decimals ?? config.valueDecimals;
    return `${Number(value).toFixed(digits)} ${config.unit}`;
  }

  function formatTick(value, metric) {
    const config = METRICS[metric];
    if (metric === "body_mass_g" && Math.abs(value) >= 1000) {
      return `${(value / 1000).toFixed(1)}k`;
    }
    return Number(value).toFixed(config.tickDecimals);
  }

  function paddedExtent(values, metric) {
    let minimum = Math.min(...values);
    let maximum = Math.max(...values);
    if (minimum === maximum) {
      const delta = metric === "body_mass_g" ? 250 : 5;
      minimum -= delta;
      maximum += delta;
    }
    const span = maximum - minimum;
    const padding = span * 0.065;
    return [minimum - padding, maximum + padding];
  }

  function drawHeroChart() {
    const chart = document.getElementById("hero-chart");
    if (!chart) return;

    chart.replaceChildren();
    const width = 620;
    const height = 410;
    const margin = { top: 30, right: 24, bottom: 48, left: 58 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const complete = rows.filter(
      (row) =>
        isFiniteNumber(row.flipper_length_mm) &&
        isFiniteNumber(row.body_mass_g)
    );
    const [minX, maxX] = paddedExtent(
      complete.map((row) => row.flipper_length_mm),
      "flipper_length_mm"
    );
    const [minY, maxY] = paddedExtent(
      complete.map((row) => row.body_mass_g),
      "body_mass_g"
    );

    const scaleX = (value) =>
      margin.left + ((value - minX) / (maxX - minX)) * plotWidth;
    const scaleY = (value) =>
      margin.top + plotHeight - ((value - minY) / (maxY - minY)) * plotHeight;

    for (let tick = 0; tick <= 4; tick += 1) {
      const yValue = minY + ((maxY - minY) * tick) / 4;
      const y = scaleY(yValue);
      chart.append(
        svgElement("line", {
          x1: margin.left,
          x2: width - margin.right,
          y1: y,
          y2: y,
          stroke: "#d9e6e3",
          "stroke-width": 1,
        })
      );
      chart.append(
        svgElement(
          "text",
          {
            x: margin.left - 10,
            y: y + 4,
            "text-anchor": "end",
            fill: "#718588",
            "font-size": 10,
            "font-family": "Avenir Next, sans-serif",
          },
          formatTick(yValue, "body_mass_g")
        )
      );
    }

    for (let tick = 0; tick <= 4; tick += 1) {
      const xValue = minX + ((maxX - minX) * tick) / 4;
      const x = scaleX(xValue);
      chart.append(
        svgElement("line", {
          x1: x,
          x2: x,
          y1: margin.top,
          y2: margin.top + plotHeight,
          stroke: "#e5eeec",
          "stroke-width": 1,
        })
      );
      chart.append(
        svgElement(
          "text",
          {
            x,
            y: height - 24,
            "text-anchor": "middle",
            fill: "#718588",
            "font-size": 10,
            "font-family": "Avenir Next, sans-serif",
          },
          formatTick(xValue, "flipper_length_mm")
        )
      );
    }

    const xs = complete.map((row) => row.flipper_length_mm);
    const ys = complete.map((row) => row.body_mass_g);
    const fit = regression(xs, ys);
    if (fit.slope !== null) {
      chart.append(
        svgElement("line", {
          x1: scaleX(Math.min(...xs)),
          y1: scaleY(fit.intercept + fit.slope * Math.min(...xs)),
          x2: scaleX(Math.max(...xs)),
          y2: scaleY(fit.intercept + fit.slope * Math.max(...xs)),
          stroke: "#ff7658",
          "stroke-width": 2.5,
          "stroke-dasharray": "6 6",
          "stroke-linecap": "round",
        })
      );
    }

    complete.forEach((row) => {
      const species = SPECIES[row.species];
      if (!species) return;
      chart.append(
        svgElement("circle", {
          cx: scaleX(row.flipper_length_mm).toFixed(2),
          cy: scaleY(row.body_mass_g).toFixed(2),
          r: 3.8,
          fill: species.color,
          opacity: 0.76,
          stroke: "#fff",
          "stroke-width": 1,
        })
      );
    });

    chart.append(
      svgElement(
        "text",
        {
          x: margin.left + plotWidth / 2,
          y: height - 5,
          "text-anchor": "middle",
          fill: "#385157",
          "font-size": 11,
          "font-weight": 700,
          "font-family": "Avenir Next, sans-serif",
        },
        "鳍长 (mm)"
      )
    );
    chart.append(
      svgElement(
        "text",
        {
          x: 14,
          y: margin.top + plotHeight / 2,
          transform: `rotate(-90 14 ${margin.top + plotHeight / 2})`,
          "text-anchor": "middle",
          fill: "#385157",
          "font-size": 11,
          "font-weight": 700,
          "font-family": "Avenir Next, sans-serif",
        },
        "体重 (g)"
      )
    );
  }

  function activeRows(xMetric, yMetric) {
    return rows.filter(
      (row) =>
        state.activeSpecies.has(row.species) &&
        isFiniteNumber(row[xMetric]) &&
        isFiniteNumber(row[yMetric])
    );
  }

  function currentInsight(filtered, xMetric, yMetric, fit) {
    const selected = [...state.activeSpecies];
    if (!filtered.length || fit.r === null) {
      return "当前筛选下没有足够的成对有效数据。请恢复至少一个物种或更换变量。";
    }
    const rText = fit.r.toFixed(3);
    if (
      selected.length === 3 &&
      xMetric === "bill_length_mm" &&
      yMetric === "bill_depth_mm"
    ) {
      return `合并三个物种时 r = ${rText}，但每个物种内部均为正相关（+0.392 至 +0.654）。这是典型的物种分层现象，说明合并数据会掩盖组内关系。`;
    }
    if (
      selected.length === 3 &&
      xMetric === "flipper_length_mm" &&
      yMetric === "body_mass_g"
    ) {
      return `总体 r = ${rText}，R² = ${fit.r2.toFixed(3)}；但物种内部相关为 0.468–0.703。强总体关系同时包含了物种间体型差异。`;
    }
    return `当前选择 ${METRICS[xMetric].label}与${METRICS[yMetric].label}，共有 ${filtered.length} 条成对有效记录，Pearson r = ${rText}。相关只描述观测关系，不能直接解释为因果。`;
  }

  function updateSummary(filtered, xMetric, yMetric, fit) {
    const n = filtered.length;
    const nElement = document.getElementById("stat-n");
    const rElement = document.getElementById("stat-r");
    const r2Element = document.getElementById("stat-r2");
    const slopeElement = document.getElementById("stat-slope");
    if (!nElement || !rElement || !r2Element || !slopeElement) return;

    nElement.textContent = String(n);
    rElement.textContent = fit.r === null ? "—" : fit.r.toFixed(3);
    r2Element.textContent = fit.r2 === null ? "—" : fit.r2.toFixed(3);
    slopeElement.textContent =
      fit.slope === null
        ? "—"
        : `${fit.slope.toFixed(2)} ${METRICS[yMetric].unit}/${METRICS[xMetric].unit}`;

    const title = document.getElementById("chart-title");
    const unit = document.getElementById("chart-unit");
    const insight = document.getElementById("chart-insight");
    if (title) {
      title.textContent = `${METRICS[xMetric].label}与${METRICS[yMetric].label}`;
    }
    if (unit) {
      unit.textContent = `${METRICS[xMetric].unit} × ${METRICS[yMetric].unit}`;
    }
    if (insight) {
      insight.textContent = currentInsight(filtered, xMetric, yMetric, fit);
    }
  }

  function renderScatter() {
    const chart = document.getElementById("scatter-chart");
    if (!chart) return;
    const xMetric = state.x;
    const yMetric = state.y;
    const filtered = activeRows(xMetric, yMetric);

    chart.replaceChildren();
    chart.setAttribute(
      "aria-label",
      `${METRICS[xMetric].label}与${METRICS[yMetric].label}的交互散点图`
    );
    const title = svgElement(
      "title",
      { id: "scatter-title" },
      `${METRICS[xMetric].label}与${METRICS[yMetric].label}散点图`
    );
    const description = svgElement(
      "desc",
      { id: "scatter-desc" },
      `展示 ${filtered.length} 条符合当前筛选条件的成对观测，并叠加最小二乘回归线。`
    );
    chart.append(title, description);

    const width = 860;
    const height = 500;
    const margin = { top: 24, right: 28, bottom: 66, left: 78 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    if (!filtered.length) {
      chart.append(
        svgElement(
          "text",
          {
            x: width / 2,
            y: height / 2,
            "text-anchor": "middle",
            fill: "#718588",
            "font-size": 14,
            "font-family": "Avenir Next, sans-serif",
          },
          "当前筛选下没有可绘制的数据"
        )
      );
      updateSummary([], xMetric, yMetric, {
        r: null,
        r2: null,
        slope: null,
        intercept: null,
      });
      renderGroupSummary();
      return;
    }

    const xs = filtered.map((row) => row[xMetric]);
    const ys = filtered.map((row) => row[yMetric]);
    const [minX, maxX] = paddedExtent(xs, xMetric);
    const [minY, maxY] = paddedExtent(ys, yMetric);
    const fit = regression(xs, ys);

    const scaleX = (value) =>
      margin.left + ((value - minX) / (maxX - minX)) * plotWidth;
    const scaleY = (value) =>
      margin.top + plotHeight - ((value - minY) / (maxY - minY)) * plotHeight;

    const gridGroup = svgElement("g", { "aria-hidden": "true" });
    for (let tick = 0; tick <= 5; tick += 1) {
      const yValue = minY + ((maxY - minY) * tick) / 5;
      const y = scaleY(yValue);
      gridGroup.append(
        svgElement("line", {
          x1: margin.left,
          x2: width - margin.right,
          y1: y,
          y2: y,
          class: "axis-grid",
        })
      );
      gridGroup.append(
        svgElement(
          "text",
          {
            x: margin.left - 12,
            y: y + 4,
            "text-anchor": "end",
            class: "axis-label",
          },
          formatTick(yValue, yMetric)
        )
      );
    }
    for (let tick = 0; tick <= 6; tick += 1) {
      const xValue = minX + ((maxX - minX) * tick) / 6;
      const x = scaleX(xValue);
      gridGroup.append(
        svgElement("line", {
          x1: x,
          x2: x,
          y1: margin.top,
          y2: margin.top + plotHeight,
          class: "axis-grid",
        })
      );
      gridGroup.append(
        svgElement(
          "text",
          {
            x,
            y: margin.top + plotHeight + 24,
            "text-anchor": "middle",
            class: "axis-label",
          },
          formatTick(xValue, xMetric)
        )
      );
    }
    gridGroup.append(
      svgElement("line", {
        x1: margin.left,
        x2: margin.left,
        y1: margin.top,
        y2: margin.top + plotHeight,
        class: "axis-line",
      })
    );
    gridGroup.append(
      svgElement("line", {
        x1: margin.left,
        x2: width - margin.right,
        y1: margin.top + plotHeight,
        y2: margin.top + plotHeight,
        class: "axis-line",
      })
    );
    gridGroup.append(
      svgElement(
        "text",
        {
          x: margin.left + plotWidth / 2,
          y: height - 10,
          "text-anchor": "middle",
          class: "axis-title",
        },
        METRICS[xMetric].axis
      )
    );
    gridGroup.append(
      svgElement(
        "text",
        {
          x: 18,
          y: margin.top + plotHeight / 2,
          transform: `rotate(-90 18 ${margin.top + plotHeight / 2})`,
          "text-anchor": "middle",
          class: "axis-title",
        },
        METRICS[yMetric].axis
      )
    );
    chart.append(gridGroup);

    if (fit.slope !== null) {
      const observedMinX = Math.min(...xs);
      const observedMaxX = Math.max(...xs);
      chart.append(
        svgElement("line", {
          x1: scaleX(observedMinX),
          y1: scaleY(fit.intercept + fit.slope * observedMinX),
          x2: scaleX(observedMaxX),
          y2: scaleY(fit.intercept + fit.slope * observedMaxX),
          class: "regression-line",
        })
      );
    }

    const pointGroup = svgElement("g", { "aria-label": "数据点" });
    filtered.forEach((row, rowIndex) => {
      const species = SPECIES[row.species];
      if (!species) return;
      const circle = svgElement("circle", {
        cx: scaleX(row[xMetric]).toFixed(2),
        cy: scaleY(row[yMetric]).toFixed(2),
        r: 4.6,
        fill: species.color,
        opacity: 0.78,
        class: "point",
        "data-index": rowIndex,
      });
      circle.append(
        svgElement(
          "title",
          {},
          `${row.species} · ${METRICS[xMetric].label} ${formatMeasure(
            row[xMetric],
            xMetric
          )} · ${METRICS[yMetric].label} ${formatMeasure(row[yMetric], yMetric)}`
        )
      );
      pointGroup.append(circle);
    });
    chart.append(pointGroup);

    chart.onpointermove = (event) => {
      const target = event.target.closest(".point");
      const tooltip = document.getElementById("chart-tooltip");
      const wrap = chart.parentElement;
      if (!target || !tooltip || !wrap) {
        if (tooltip) tooltip.classList.remove("is-visible");
        return;
      }
      const row = filtered[Number(target.dataset.index)];
      if (!row) return;
      tooltip.innerHTML = `<strong>${row.species} · ${row.island}</strong>${METRICS[xMetric].label}：${formatMeasure(
        row[xMetric],
        xMetric
      )}<br>${METRICS[yMetric].label}：${formatMeasure(
        row[yMetric],
        yMetric
      )}<br>性别：${row.sex || "缺失"} · ${row.year}`;
      const rect = wrap.getBoundingClientRect();
      const left = Math.min(
        Math.max(event.clientX - rect.left, 88),
        rect.width - 88
      );
      const top = event.clientY - rect.top;
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
      tooltip.classList.add("is-visible");
    };
    chart.onpointerleave = () => {
      const tooltip = document.getElementById("chart-tooltip");
      if (tooltip) tooltip.classList.remove("is-visible");
    };

    updateSummary(filtered, xMetric, yMetric, fit);
    renderGroupSummary();
  }

  function renderGroupSummary() {
    const body = document.getElementById("group-summary-body");
    const title = document.getElementById("group-table-title");
    if (!body) return;

    body.replaceChildren();
    const metric = state.y;
    if (title) {
      title.textContent = `当前物种的${METRICS[metric].label}摘要`;
    }

    const speciesList = [...state.activeSpecies].sort();
    if (!speciesList.length) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 5;
      td.textContent = "未选择物种";
      tr.append(td);
      body.append(tr);
      return;
    }

    speciesList.forEach((species) => {
      const values = rows
        .filter(
          (row) =>
            row.species === species && isFiniteNumber(row[metric])
        )
        .map((row) => row[metric]);
      const tr = document.createElement("tr");
      const cells = [
        species,
        String(values.length),
        formatMeasure(mean(values), metric),
        formatMeasure(stdDev(values), metric),
        formatMeasure(median(values), metric),
      ];
      cells.forEach((value, index) => {
        const cell = document.createElement("td");
        if (index === 0) {
          const swatch = document.createElement("i");
          swatch.style.cssText = `display:inline-block;width:7px;height:7px;margin-right:7px;border-radius:50%;background:${
            SPECIES[species].color
          }`;
          cell.append(swatch, document.createTextNode(value));
        } else {
          cell.textContent = value;
        }
        tr.append(cell);
      });
      body.append(tr);
    });
  }

  function syncControls() {
    const xSelect = document.getElementById("x-metric");
    const ySelect = document.getElementById("y-metric");
    if (xSelect) xSelect.value = state.x;
    if (ySelect) ySelect.value = state.y;
    document.querySelectorAll(".species-toggle").forEach((button) => {
      const active = state.activeSpecies.has(button.dataset.species);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function initializeControls() {
    const xSelect = document.getElementById("x-metric");
    const ySelect = document.getElementById("y-metric");
    const resetButton = document.getElementById("reset-lab");
    if (xSelect) {
      xSelect.addEventListener("change", () => {
        state.x = xSelect.value;
        renderScatter();
      });
    }
    if (ySelect) {
      ySelect.addEventListener("change", () => {
        state.y = ySelect.value;
        renderScatter();
      });
    }
    document.querySelectorAll(".species-toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const species = button.dataset.species;
        if (state.activeSpecies.has(species)) {
          state.activeSpecies.delete(species);
        } else {
          state.activeSpecies.add(species);
        }
        syncControls();
        renderScatter();
      });
    });
    if (resetButton) {
      resetButton.addEventListener("click", () => {
        state.x = "flipper_length_mm";
        state.y = "body_mass_g";
        state.activeSpecies = new Set(Object.keys(SPECIES));
        syncControls();
        renderScatter();
      });
    }
  }

  function initializeScrollUI() {
    const bar = document.getElementById("scroll-progress-bar");
    const backToTop = document.querySelector(".back-to-top");
    const update = () => {
      const maximum =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0;
      if (bar) bar.style.transform = `scaleX(${ratio})`;
      if (backToTop) {
        backToTop.classList.toggle("is-visible", window.scrollY > 720);
      }
    };
    window.addEventListener("scroll", update, { passive: true });
    if (backToTop) {
      backToTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      );
    }
    update();
  }

  drawHeroChart();
  syncControls();
  initializeControls();
  renderScatter();
  initializeScrollUI();

  window.PENGUIN_APP_READY = {
    rows: rows.length,
    completeMorphology: results.quality.complete_morphology_rows,
    species: results.counts.species,
  };
})();
