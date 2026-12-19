#!/usr/bin/env python3
"""Evidence-map analysis for selenium fertilizer agricultural AI4S project."""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Iterable


REQUIRED_EVIDENCE_COLUMNS = [
    "study_id",
    "year",
    "first_author",
    "short_citation",
    "title",
    "doi",
    "study_type",
    "evidence_verification",
    "crop_system",
    "fertilizer_families",
    "application_methods",
    "evidence_domains",
    "organic_se_assessed",
    "dose_timing_assessed",
    "foliar_advantage",
    "selenate_uptake_advantage",
    "selenite_special_advantage",
    "dose_nonlinearity",
    "soil_ecology_effect",
    "next_generation_signal",
    "key_finding",
]
FLAGS = [
    "organic_se_assessed",
    "dose_timing_assessed",
    "foliar_advantage",
    "selenate_uptake_advantage",
    "selenite_special_advantage",
    "dose_nonlinearity",
    "soil_ecology_effect",
    "next_generation_signal",
]
ALLOWED_FLAGS = {"yes", "no", "unknown"}
ALLOWED_VERIFICATION = {"abstract_verified", "metadata_only"}
DOMAIN_LABELS = {
    "uptake_transport": "吸收与转运",
    "speciation_conversion": "硒形态转化",
    "agronomic_efficiency": "农艺效率与施用策略",
    "soil_ecology": "土壤生态效应",
    "quality_nutrition": "品质与营养",
    "next_generation": "下一代技术",
}
FAMILY_LABELS = {
    "inorganic_selenite": "无机硒·亚硒酸盐",
    "inorganic_selenate": "无机硒·硒酸盐",
    "inorganic_both": "无机硒·亚硒酸盐/硒酸盐",
    "organic_se": "有机硒",
    "nano_se": "纳米硒",
    "nano_se_vs_inorganic": "纳米硒 vs 无机硒",
    "microbial_se": "微生物硒",
    "multiple": "多类型综合",
}


def read_csv(path: Path) -> tuple[list[dict[str, str]], list[str], str]:
    raw = path.read_bytes()
    checksum = hashlib.sha256(raw).hexdigest()
    reader = csv.DictReader(raw.decode("utf-8-sig").splitlines())
    rows = list(reader)
    return rows, reader.fieldnames or [], checksum


def split_multi(value: str) -> list[str]:
    return [item.strip() for item in value.split(";") if item.strip()]


def count_iter(values: Iterable[str]) -> dict[str, int]:
    return dict(sorted(Counter(values).items()))


def count_multi(rows: list[dict[str, str]], column: str) -> dict[str, int]:
    counter: Counter[str] = Counter()
    for row in rows:
        counter.update(split_multi(row[column]))
    return dict(sorted(counter.items()))


def study_type_group(study_type: str) -> str:
    if study_type in {"meta_analysis", "review"}:
        return "synthesis"
    return "primary_study"


def flag_summary(rows: list[dict[str, str]], flag: str) -> dict[str, Any]:
    eligible = [
        row
        for row in rows
        if row["evidence_verification"] == "abstract_verified"
    ]
    counts = Counter(row[flag] for row in eligible)
    known = counts["yes"] + counts["no"]
    return {
        "eligible_n": len(eligible),
        "yes": counts["yes"],
        "no": counts["no"],
        "unknown": counts["unknown"],
        "yes_share_of_known": round(counts["yes"] / known, 4) if known else None,
        "interpretation": "Count of reviewed records reporting this pattern; not an effect size.",
    }


def validate_evidence(
    rows: list[dict[str, str]], columns: list[str]
) -> dict[str, Any]:
    missing_columns = [
        column for column in REQUIRED_EVIDENCE_COLUMNS if column not in columns
    ]
    study_ids = [row["study_id"] for row in rows]
    dois = [row["doi"].strip().lower() for row in rows]
    invalid_verification = [
        row["study_id"]
        for row in rows
        if row["evidence_verification"] not in ALLOWED_VERIFICATION
    ]
    invalid_flags = [
        {
            "study_id": row["study_id"],
            "flag": flag,
            "value": row[flag],
        }
        for row in rows
        for flag in FLAGS
        if row[flag] not in ALLOWED_FLAGS
    ]
    missing_domains = [
        row["study_id"]
        for row in rows
        if not split_multi(row["evidence_domains"])
    ]
    metadata_directional = [
        {
            "study_id": row["study_id"],
            "flag": flag,
            "value": row[flag],
        }
        for row in rows
        if row["evidence_verification"] == "metadata_only"
        for flag in [
            "foliar_advantage",
            "selenate_uptake_advantage",
            "selenite_special_advantage",
            "dose_nonlinearity",
            "soil_ecology_effect",
            "next_generation_signal",
        ]
        if row[flag] != "unknown"
    ]
    return {
        "missing_columns": missing_columns,
        "duplicate_study_ids": sorted(
            key for key, count in Counter(study_ids).items() if count > 1
        ),
        "duplicate_dois": sorted(
            key for key, count in Counter(dois).items() if count > 1
        ),
        "invalid_verification": invalid_verification,
        "invalid_flags": invalid_flags,
        "missing_evidence_domains": missing_domains,
        "metadata_only_directional_flags": metadata_directional,
    }


def analyze(
    evidence_path: Path,
    profiles_path: Path,
    benchmarks_path: Path,
) -> dict[str, Any]:
    rows, columns, evidence_sha = read_csv(evidence_path)
    profiles, profile_columns, profile_sha = read_csv(profiles_path)
    benchmarks, benchmark_columns, benchmark_sha = read_csv(benchmarks_path)
    validation = validate_evidence(rows, columns)

    domain_by_family: dict[str, dict[str, int]] = {}
    for row in rows:
        for family in split_multi(row["fertilizer_families"]):
            domain_by_family.setdefault(family, {})
            for domain in split_multi(row["evidence_domains"]):
                domain_by_family[family][domain] = (
                    domain_by_family[family].get(domain, 0) + 1
                )
    for family in domain_by_family:
        domain_by_family[family] = dict(sorted(domain_by_family[family].items()))

    abstract_verified = [
        row for row in rows if row["evidence_verification"] == "abstract_verified"
    ]
    metadata_only = [
        row for row in rows if row["evidence_verification"] == "metadata_only"
    ]
    synthesis_studies = [
        row
        for row in abstract_verified
        if study_type_group(row["study_type"]) == "synthesis"
    ]
    soil_rows = [
        row
        for row in rows
        if "soil_ecology" in split_multi(row["evidence_domains"])
    ]
    next_gen_rows = [
        row
        for row in rows
        if any(
            family in {"nano_se", "nano_se_vs_inorganic", "microbial_se"}
            for family in split_multi(row["fertilizer_families"])
        )
        or "next_generation" in split_multi(row["evidence_domains"])
    ]

    flag_counts = {flag: flag_summary(rows, flag) for flag in FLAGS}
    soil_effect_records = [
        row["study_id"]
        for row in abstract_verified
        if row["soil_ecology_effect"] == "yes"
    ]
    primary_soil_effect = [
        row["study_id"]
        for row in abstract_verified
        if row["soil_ecology_effect"] == "yes"
        and study_type_group(row["study_type"]) == "primary_study"
    ]
    long_term_soil_verified = [
        row["study_id"]
        for row in abstract_verified
        if "long_term" in row["study_type"]
        and "soil_ecology" in split_multi(row["evidence_domains"])
    ]

    return {
        "meta": {
            "title": "外源硒肥农艺效率、形态转化与土壤生态证据图谱",
            "evidence_file": evidence_path.name,
            "evidence_sha256": evidence_sha,
            "profiles_file": profiles_path.name,
            "profiles_sha256": profile_sha,
            "benchmarks_file": benchmarks_path.name,
            "benchmarks_sha256": benchmark_sha,
            "generated_by": "skills/selenium-fertilizer-evidence/scripts/analyze_selenium_evidence.py",
            "evidence_domain_labels": DOMAIN_LABELS,
            "fertilizer_family_labels": FAMILY_LABELS,
        },
        "validation": validation,
        "corpus": {
            "studies": len(rows),
            "year_range": [
                min(int(row["year"]) for row in rows),
                max(int(row["year"]) for row in rows),
            ],
            "unique_dois": len({row["doi"].strip().lower() for row in rows}),
            "verification": count_iter(
                row["evidence_verification"] for row in rows
            ),
            "study_type": count_iter(row["study_type"] for row in rows),
            "study_group": count_iter(
                study_type_group(row["study_type"]) for row in rows
            ),
            "year": count_iter(row["year"] for row in rows),
            "evidence_domains": count_multi(rows, "evidence_domains"),
            "fertilizer_families": count_multi(rows, "fertilizer_families"),
            "application_methods": count_multi(rows, "application_methods"),
            "crops": count_iter(row["crop_system"] for row in rows),
        },
        "directional_evidence": flag_counts,
        "domain_by_family": dict(sorted(domain_by_family.items())),
        "highlights": {
            "abstract_verified_synthesis": [
                {
                    "study_id": row["study_id"],
                    "citation": row["short_citation"],
                    "doi": row["doi"],
                    "finding": row["key_finding"],
                }
                for row in synthesis_studies
            ],
            "metadata_only": [
                {
                    "study_id": row["study_id"],
                    "citation": row["short_citation"],
                    "doi": row["doi"],
                    "title": row["title"],
                    "note": row["key_finding"],
                }
                for row in metadata_only
            ],
            "soil_ecology_records": [
                {
                    "study_id": row["study_id"],
                    "citation": row["short_citation"],
                    "doi": row["doi"],
                    "verification": row["evidence_verification"],
                    "study_type": row["study_type"],
                    "direct_effect_flag": row["soil_ecology_effect"],
                    "finding": row["key_finding"],
                }
                for row in soil_rows
            ],
            "next_generation_records": [
                {
                    "study_id": row["study_id"],
                    "citation": row["short_citation"],
                    "doi": row["doi"],
                    "verification": row["evidence_verification"],
                    "finding": row["key_finding"],
                }
                for row in next_gen_rows
            ],
        },
        "gaps": {
            "metadata_only_count": len(metadata_only),
            "metadata_only_study_ids": [row["study_id"] for row in metadata_only],
            "soil_effect_abstract_verified_record_count": len(
                soil_effect_records
            ),
            "soil_effect_abstract_verified_record_ids": soil_effect_records,
            "primary_soil_effect_abstract_verified_count": len(
                primary_soil_effect
            ),
            "primary_soil_effect_abstract_verified_ids": primary_soil_effect,
            "long_term_soil_effect_abstract_verified_count": len(
                long_term_soil_verified
            ),
            "long_term_soil_effect_abstract_verified_ids": long_term_soil_verified,
            "soil_ecology_study_count": len(soil_rows),
            "nano_microbial_or_next_gen_study_count": len(next_gen_rows),
            "interpretation": "Direct short-term soil ecological evidence exists, but open abstract-verified long-term field evidence remains a major gap.",
        },
        "fertilizer_profiles": profiles,
        "quantitative_benchmarks": benchmarks,
        "rows": rows,
    }


def markdown_table(headers: list[str], rows: list[list[Any]]) -> str:
    lines = [
        "| " + " | ".join(headers) + " |",
        "| " + " | ".join("---" for _ in headers) + " |",
    ]
    for row in rows:
        lines.append("| " + " | ".join(str(cell) for cell in row) + " |")
    return "\n".join(lines)


def build_summary(result: dict[str, Any]) -> str:
    corpus = result["corpus"]
    flags = result["directional_evidence"]
    gaps = result["gaps"]

    study_rows = [
        ["文献总数", corpus["studies"]],
        ["年份跨度", f"{corpus['year_range'][0]}–{corpus['year_range'][1]}"],
        ["DOI 数", corpus["unique_dois"]],
        ["摘要核验", corpus["verification"].get("abstract_verified", 0)],
        ["仅元数据核验", corpus["verification"].get("metadata_only", 0)],
        ["荟萃分析", corpus["study_type"].get("meta_analysis", 0)],
        ["综述", corpus["study_type"].get("review", 0)],
    ]
    domain_rows = [
        [DOMAIN_LABELS.get(domain, domain), count]
        for domain, count in sorted(
            corpus["evidence_domains"].items(),
            key=lambda item: (-item[1], item[0]),
        )
    ]
    family_rows = [
        [FAMILY_LABELS.get(family, family), count]
        for family, count in sorted(
            corpus["fertilizer_families"].items(),
            key=lambda item: (-item[1], item[0]),
        )
    ]
    flag_rows = [
        [
            flag,
            info["yes"],
            info["no"],
            info["unknown"],
            "—" if info["yes_share_of_known"] is None else f"{info['yes_share_of_known']:.1%}",
        ]
        for flag, info in flags.items()
    ]
    profile_rows = [
        [
            row["label"],
            row["input_cost"],
            row["agronomic_efficiency"],
            row["environmental_risk"],
            row["evidence_maturity"],
            row["best_fit"],
        ]
        for row in result["fertilizer_profiles"]
    ]
    benchmark_rows = [
        [
            row["study_id"],
            row["metric"],
            row["value"],
            row["unit"],
            row["comparison_context"],
        ]
        for row in result["quantitative_benchmarks"]
    ]

    return "\n\n".join(
        [
            "# 外源硒肥文献证据图谱摘要",
            "由 `skills/selenium-fertilizer-evidence/scripts/analyze_selenium_evidence.py` 自动生成。",
            "## 语料概况",
            markdown_table(["指标", "结果"], study_rows),
            "## 研究主题覆盖",
            markdown_table(["证据主题", "文献数（可多选）"], domain_rows),
            "## 硒肥类型覆盖",
            markdown_table(["硒肥类型", "文献数（可多选）"], family_rows),
            "## 方向性证据编码",
            markdown_table(
                ["编码", "yes", "no", "unknown", "yes / (yes+no)"], flag_rows
            ),
            "> 上述计数只表示已核验摘要中的方向性报告数量，不是效应量。",
            "## 硒肥类型综合研判（非统计估计）",
            markdown_table(
                ["类型", "投入成本", "农艺效率", "环境风险", "证据成熟度", "适配场景"],
                profile_rows,
            ),
            "## 可量化基准",
            markdown_table(
                ["研究", "指标", "数值", "单位", "比较背景"], benchmark_rows
            ),
            "## 证据缺口",
            f"- 仅完成元数据核验的文献：**{gaps['metadata_only_count']}** 篇（{', '.join(gaps['metadata_only_study_ids'])}）。",
            f"- 摘要核验且报告土壤生态效应记录：**{gaps['soil_effect_abstract_verified_record_count']}** 篇。",
            f"- 其中原始研究直接报告土壤生态效应：**{gaps['primary_soil_effect_abstract_verified_count']}** 篇。",
            f"- 摘要核验的长期土壤效应研究：**{gaps['long_term_soil_effect_abstract_verified_count']}** 篇。",
            f"- 涉及纳米硒、微生物硒或下一代策略的研究：**{gaps['nano_microbial_or_next_gen_study_count']}** 篇。",
            "> 土壤生态证据以短期盆栽/受控试验和综述为主；长期田间效应仍需全文与长期定位试验验证。",
        ]
    )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--evidence", required=True, type=Path)
    parser.add_argument("--profiles", required=True, type=Path)
    parser.add_argument("--benchmarks", required=True, type=Path)
    parser.add_argument("--json-output", required=True, type=Path)
    parser.add_argument("--summary-output", required=True, type=Path)
    parser.add_argument("--js-output", required=True, type=Path)
    args = parser.parse_args()

    result = analyze(args.evidence, args.profiles, args.benchmarks)
    args.json_output.parent.mkdir(parents=True, exist_ok=True)
    args.summary_output.parent.mkdir(parents=True, exist_ok=True)
    args.js_output.parent.mkdir(parents=True, exist_ok=True)

    args.json_output.write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    args.summary_output.write_text(
        build_summary(result) + "\n",
        encoding="utf-8",
    )
    args.js_output.write_text(
        "window.SELENIUM_DATA = "
        + json.dumps(result, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )
    print(
        json.dumps(
            {
                "studies": result["corpus"]["studies"],
                "abstract_verified": result["corpus"]["verification"].get(
                    "abstract_verified", 0
                ),
                "metadata_only": result["corpus"]["verification"].get(
                    "metadata_only", 0
                ),
                "json_output": str(args.json_output),
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
