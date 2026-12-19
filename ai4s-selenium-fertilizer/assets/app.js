(() => {
  "use strict";

  const data = window.SELENIUM_DATA;
  if (!data || !Array.isArray(data.rows)) {
    return;
  }

  const results = data;
  const rows = data.rows;
  const profiles = data.fertilizer_profiles || [];

  const DOMAIN_LABELS = {
    uptake_transport: "吸收与转运",
    speciation_conversion: "硒形态转化",
    agronomic_efficiency: "农艺效率与施用策略",
    soil_ecology: "土壤生态效应",
    quality_nutrition: "品质与营养",
    next_generation: "下一代技术",
  };

  const FAMILY_LABELS = {
    inorganic_selenite: "无机硒（亚硒酸盐）",
    inorganic_selenate: "无机硒（硒酸盐）",
    organic_se: "有机硒",
    nano_se: "纳米硒",
    microbial_se: "微生物硒",
  };

  const TYPE_LABELS = {
    meta_analysis: "荟萃分析",
    review: "综述",
    primary: "原始研究",
    primary_field_or_pot: "田间/盆栽",
    primary_glasshouse: "温室",
    primary_greenhouse: "温室",
    primary_hydroponic: "水培",
    primary_long_term: "长期定位",
    primary_pot: "盆栽",
  };

  const FLAG_LABELS = {
    organic_se_assessed: "评估有机硒",
    dose_timing_assessed: "涉及时期或剂量",
    foliar_advantage: "叶面施用优势",
    selenate_uptake_advantage: "硒酸盐总体吸收优势",
    selenite_special_advantage: "亚硒酸盐特定优势",
    dose_nonlinearity: "剂量非线性",
    soil_ecology_effect: "土壤生态效应",
    next_generation_signal: "下一代技术信号",
  };

  const PROFILE_COPY = {
    inorganic_selenite: {
      className: "profile-selenite",
      tradeoff: "成本低、吸收有效；但根部滞留、氧化态与高剂量风险需要管理。",
      boundary: "效率与风险随作物、施用方式和剂量显著变化。",
      fit: "受控剂量富硒与形态转化研究",
    },
    inorganic_selenate: {
      className: "profile-selenate",
      tradeoff: "吸收与移动性强、效率高；也更容易出现淋溶或过量累积。",
      boundary: "小麦叶面施用中，亚硒酸盐的籽粒硒可高于硒酸盐。",
      fit: "谷物与茶树叶面精准低剂量方案",
    },
    organic_se: {
      className: "profile-organic",
      tradeoff: "有利于目标有机硒形态，但成本与供应链可负担性限制推广。",
      boundary: "直接大田对照证据仍少于无机硒研究。",
      fit: "高值农产品与有机硒品质目标",
    },
    nano_se: {
      className: "profile-nano",
      tradeoff: "生长与品质潜力突出；合成成本、稳定性和长期土壤归宿待解。",
      boundary: "多来自受控实验，长期田间与生态毒理数据不足。",
      fit: "精准递送与逆境缓解",
    },
    microbial_se: {
      className: "profile-microbial",
      tradeoff: "有望协同富硒与土壤健康；田间一致性仍不确定。",
      boundary: "菌株定殖、土壤背景、规模化和监管路径需要验证。",
      fit: "富硒与土壤健康协同策略",
    },
  };

  const LEVEL_COPY = {
    low: "低",
    medium: "中",
    medium_to_high: "中—高",
    high: "高",
    dose_dependent_medium_to_high: "剂量相关中—高",
    medium_to_high_mobility: "中—高（迁移性）",
    lower_to_medium: "较低—中",
    medium_to_high_uncertain: "中—高且不确定",
    low_to_medium_uncertain: "低—中且不确定",
    potentially_low: "潜在较低",
    high_growth_and_uptake_potential: "高潜力",
    developing: "发展期",
  };

  function splitMulti(value) {
    return String(value || "")
      .split(";")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function studyGroup(studyType) {
    return ["meta_analysis", "review"].includes(studyType)
      ? "synthesis"
      : "primary_study";
  }

  function element(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function renderDomainBars() {
    const container = document.getElementById("domain-bars");
    if (!container) return;
    const counts = results.corpus.evidence_domains;
    const maximum = Math.max(...Object.values(counts));
    container.replaceChildren();

    Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .forEach(([domain, count], index) => {
        const row = element("div", "bar-row");
        row.append(element("span", "", DOMAIN_LABELS[domain] || domain));
        const track = element("div", "bar-track");
        const fill = element("div", "bar-fill");
        fill.style.transform = "scaleX(0)";
        track.append(fill);
        row.append(track, element("b", "", String(count)));
        container.append(row);
        requestAnimationFrame(() => {
          setTimeout(() => {
            fill.style.transform = `scaleX(${count / maximum})`;
          }, 70 * index);
        });
      });
  }

  function renderDirectionBars() {
    const container = document.getElementById("direction-bars");
    if (!container) return;
    container.replaceChildren();

    Object.keys(FLAG_LABELS).forEach((flag) => {
      const info = results.directional_evidence[flag];
      if (!info) return;
      const item = element("div", "direction-item");
      item.append(element("span", "", FLAG_LABELS[flag]));
      const total = info.yes + info.no + info.unknown || 1;
      item.append(
        element(
          "b",
          "",
          info.yes_share_of_known === null
            ? "—"
            : `${Math.round(info.yes_share_of_known * 100)}%`
        )
      );
      const segments = element("div", "direction-segments");
      [
        ["yes", info.yes],
        ["no", info.no],
        ["unknown", info.unknown],
      ].forEach(([kind, count]) => {
        const segment = document.createElement("i");
        segment.style.width = `${(count / total) * 100}%`;
        segment.title = `${kind}: ${count}`;
        segments.append(segment);
      });
      item.append(segments);
      item.append(
        element(
          "small",
          "",
          `yes ${info.yes} · no ${info.no} · unknown ${info.unknown}；摘要核验 ${info.eligible_n} 篇`
        )
      );
      container.append(item);
    });
  }

  function renderProfiles() {
    const container = document.getElementById("profile-grid");
    if (!container) return;
    container.replaceChildren();

    profiles.forEach((profile) => {
      const copy = PROFILE_COPY[profile.family] || {
        className: "",
        tradeoff: profile.key_tradeoff,
        boundary: profile.evidence_boundary,
        fit: profile.best_fit,
      };
      const card = element("article", `profile-card ${copy.className}`);
      card.append(
        element(
          "span",
          "",
          `${profile.family.replaceAll("_", " ").toUpperCase()}`
        )
      );
      card.append(element("h3", "", FAMILY_LABELS[profile.family] || profile.label));

      const list = document.createElement("dl");
      [
        ["投入成本", LEVEL_COPY[profile.input_cost] || profile.input_cost],
        [
          "农艺效率",
          LEVEL_COPY[profile.agronomic_efficiency] ||
            profile.agronomic_efficiency,
        ],
        [
          "环境风险",
          LEVEL_COPY[profile.environmental_risk] ||
            profile.environmental_risk,
        ],
        [
          "证据成熟度",
          LEVEL_COPY[profile.evidence_maturity] || profile.evidence_maturity,
        ],
        ["适配场景", copy.fit],
      ].forEach(([label, value]) => {
        const pair = document.createElement("div");
        pair.append(element("dt", "", label), element("dd", "", value));
        list.append(pair);
      });
      card.append(list);
      card.append(element("p", "", `${copy.tradeoff} ${copy.boundary}`));
      container.append(card);
    });
  }

  const filterState = {
    domain: "",
    type: "",
    verification: "",
    text: "",
  };

  function filteredRows() {
    return rows.filter((row) => {
      if (
        filterState.domain &&
        !splitMulti(row.evidence_domains).includes(filterState.domain)
      ) {
        return false;
      }
      if (
        filterState.type &&
        studyGroup(row.study_type) !== filterState.type
      ) {
        return false;
      }
      if (
        filterState.verification &&
        row.evidence_verification !== filterState.verification
      ) {
        return false;
      }
      if (filterState.text) {
        const haystack = [
          row.short_citation,
          row.title,
          row.crop_system,
          row.key_finding,
          row.fertilizer_families,
          row.application_methods,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(filterState.text.toLowerCase())) {
          return false;
        }
      }
      return true;
    });
  }

  function addBadge(parent, text, className) {
    parent.append(element("span", `badge ${className}`, text));
  }

  function renderLiterature() {
    const body = document.getElementById("literature-body");
    const count = document.getElementById("result-count");
    const empty = document.getElementById("explorer-empty");
    if (!body) return;

    const filtered = filteredRows();
    body.replaceChildren();
    if (count) {
      count.textContent = `显示 ${filtered.length} / ${rows.length} 篇文献`;
    }
    if (empty) {
      empty.hidden = filtered.length > 0;
    }

    filtered.forEach((row) => {
      const tr = document.createElement("tr");

      const idCell = document.createElement("td");
      const idBlock = element("span", "lit-id");
      idBlock.append(
        document.createTextNode(row.study_id),
        element("span", "", String(row.year))
      );
      idCell.append(idBlock);

      const studyCell = document.createElement("td");
      const title = element("span", "lit-title", row.title);
      const author = element("small", "", row.short_citation);
      const doi = element("a", "lit-doi", `DOI ${row.doi}`);
      doi.href = `https://doi.org/${row.doi}`;
      doi.target = "_blank";
      doi.rel = "noopener";
      studyCell.append(title, author, doi);

      const typeCell = document.createElement("td");
      addBadge(
        typeCell,
        TYPE_LABELS[row.study_type] || row.study_type,
        "badge-type"
      );
      addBadge(
        typeCell,
        row.evidence_verification === "abstract_verified"
          ? "摘要核验"
          : "仅元数据",
        row.evidence_verification === "abstract_verified"
          ? "badge-verify"
          : "badge-meta"
      );
      typeCell.append(element("small", "lit-finding", row.crop_system));

      const fertilizerCell = document.createElement("td");
      splitMulti(row.fertilizer_families).forEach((family) => {
        addBadge(
          fertilizerCell,
          FAMILY_LABELS[family] || family,
          family.includes("microbial")
            ? "badge-verify"
            : family.includes("nano")
              ? "badge-type"
              : "badge-meta"
        );
      });
      fertilizerCell.append(
        element(
          "small",
          "lit-finding",
          splitMulti(row.application_methods).join(" / ")
        )
      );

      const domainCell = document.createElement("td");
      splitMulti(row.evidence_domains).forEach((domain) => {
        addBadge(
          domainCell,
          DOMAIN_LABELS[domain] || domain,
          domain === "soil_ecology" ? "badge-soil" : "badge-domain"
        );
      });

      const findingCell = document.createElement("td");
      findingCell.append(element("span", "lit-finding", row.key_finding));

      tr.append(idCell, studyCell, typeCell, fertilizerCell, domainCell, findingCell);
      body.append(tr);
    });
  }

  function initializeFilters() {
    const domain = document.getElementById("domain-filter");
    const type = document.getElementById("type-filter");
    const verification = document.getElementById("verify-filter");
    const text = document.getElementById("text-filter");

    if (domain) {
      domain.addEventListener("change", () => {
        filterState.domain = domain.value;
        renderLiterature();
      });
    }
    if (type) {
      type.addEventListener("change", () => {
        filterState.type = type.value;
        renderLiterature();
      });
    }
    if (verification) {
      verification.addEventListener("change", () => {
        filterState.verification = verification.value;
        renderLiterature();
      });
    }
    if (text) {
      text.addEventListener("input", () => {
        filterState.text = text.value.trim();
        renderLiterature();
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

  renderDomainBars();
  renderDirectionBars();
  renderProfiles();
  initializeFilters();
  renderLiterature();
  initializeScrollUI();

  window.SELENIUM_APP_READY = {
    studies: rows.length,
    abstractVerified: results.corpus.verification.abstract_verified,
    metadataOnly: results.corpus.verification.metadata_only,
    domainBars: results.corpus.evidence_domains,
  };
})();
