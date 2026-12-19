#!/usr/bin/env python3
"""Reproducible Palmer Penguins analysis for the AI4S course project."""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
import math
import statistics
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Iterable


REQUIRED_COLUMNS = [
    "species",
    "island",
    "bill_length_mm",
    "bill_depth_mm",
    "flipper_length_mm",
    "body_mass_g",
    "sex",
    "year",
]
NUMERIC_COLUMNS = [
    "bill_length_mm",
    "bill_depth_mm",
    "flipper_length_mm",
    "body_mass_g",
]
VALID_SPECIES = {"Adelie", "Chinstrap", "Gentoo"}
VALID_ISLANDS = {"Biscoe", "Dream", "Torgersen"}
VALID_SEXES = {"female", "male"}
CORRELATION_PAIRS = [
    ("flipper_length_mm", "body_mass_g"),
    ("bill_length_mm", "bill_depth_mm"),
    ("bill_length_mm", "body_mass_g"),
    ("bill_depth_mm", "body_mass_g"),
]


def parse_float(value: str) -> float | None:
    value = value.strip()
    if value == "" or value.upper() in {"NA", "N/A", "NAN", "NULL"}:
        return None
    parsed = float(value)
    if not math.isfinite(parsed):
        return None
    return parsed


def parse_category(value: str) -> str | None:
    value = value.strip()
    if value == "" or value.upper() in {"NA", "N/A", "NULL"}:
        return None
    return value


def round_value(value: float | None, digits: int = 4) -> float | None:
    if value is None:
        return None
    return round(value, digits)


def mean(values: list[float]) -> float | None:
    return statistics.fmean(values) if values else None


def median(values: list[float]) -> float | None:
    return statistics.median(values) if values else None


def std_dev(values: list[float]) -> float | None:
    return statistics.stdev(values) if len(values) > 1 else None


def pearson(xs: list[float], ys: list[float]) -> dict[str, Any]:
    if len(xs) != len(ys):
        raise ValueError("Pearson inputs must have equal length.")
    n = len(xs)
    if n < 2:
        return {"n": n, "r": None}
    mean_x = statistics.fmean(xs)
    mean_y = statistics.fmean(ys)
    dx = [x - mean_x for x in xs]
    dy = [y - mean_y for y in ys]
    denominator = math.sqrt(sum(x * x for x in dx) * sum(y * y for y in dy))
    if denominator == 0:
        return {"n": n, "r": None}
    return {"n": n, "r": round_value(sum(x * y for x, y in zip(dx, dy)) / denominator)}


def summarize(values: list[float], missing: int) -> dict[str, Any]:
    return {
        "n": len(values),
        "missing": missing,
        "mean": round_value(mean(values)),
        "std_dev": round_value(std_dev(values)),
        "min": round_value(min(values) if values else None),
        "median": round_value(median(values)),
        "max": round_value(max(values) if values else None),
    }


def complete_rows(
    rows: Iterable[dict[str, Any]], columns: list[str]
) -> list[dict[str, Any]]:
    return [row for row in rows if all(row[column] is not None for column in columns)]


def correlation_result(
    rows: list[dict[str, Any]], x_column: str, y_column: str
) -> dict[str, Any]:
    pairs = complete_rows(rows, [x_column, y_column])
    xs = [row[x_column] for row in pairs]
    ys = [row[y_column] for row in pairs]
    return {
        "x": x_column,
        "y": y_column,
        **pearson(xs, ys),
    }


def linear_regression(
    rows: list[dict[str, Any]], x_column: str, y_column: str
) -> dict[str, Any]:
    pairs = complete_rows(rows, [x_column, y_column])
    xs = [row[x_column] for row in pairs]
    ys = [row[y_column] for row in pairs]
    correlation = pearson(xs, ys)["r"]
    n = len(pairs)
    if n < 3 or correlation is None:
        return {
            "x": x_column,
            "y": y_column,
            "n": n,
            "slope": None,
            "intercept": None,
            "r_squared": None,
        }
    sx = std_dev(xs)
    sy = std_dev(ys)
    if not sx or not sy:
        return {
            "x": x_column,
            "y": y_column,
            "n": n,
            "slope": None,
            "intercept": None,
            "r_squared": None,
        }
    slope = correlation * sy / sx
    intercept = statistics.fmean(ys) - slope * statistics.fmean(xs)
    return {
        "x": x_column,
        "y": y_column,
        "n": n,
        "slope": round_value(slope, 6),
        "intercept": round_value(intercept, 4),
        "r_squared": round_value(correlation * correlation),
    }


def count_dict(values: Iterable[Any]) -> dict[str, int]:
    return dict(sorted(Counter("未知" if value is None else str(value) for value in values).items()))


def format_value(value: Any, digits: int = 2) -> str:
    if value is None:
        return "—"
    if isinstance(value, float):
        return f"{value:.{digits}f}"
    return str(value)


def markdown_table(headers: list[str], rows: list[list[Any]]) -> str:
    lines = [
        "| " + " | ".join(headers) + " |",
        "| " + " | ".join("---" for _ in headers) + " |",
    ]
    for row in rows:
        lines.append("| " + " | ".join(str(cell) for cell in row) + " |")
    return "\n".join(lines)


def analyze(input_path: Path, source_url: str, license_name: str) -> dict[str, Any]:
    raw_bytes = input_path.read_bytes()
    checksum = hashlib.sha256(raw_bytes).hexdigest()
    reader = csv.DictReader(raw_bytes.decode("utf-8-sig").splitlines())
    source_columns = reader.fieldnames or []
    missing_columns = [column for column in REQUIRED_COLUMNS if column not in source_columns]
    if missing_columns:
        raise ValueError(f"Missing required columns: {', '.join(missing_columns)}")

    rows: list[dict[str, Any]] = []
    malformed_numeric: list[dict[str, Any]] = []
    raw_tuples: list[tuple[str, ...]] = []
    for line_number, raw_row in enumerate(reader, start=2):
        raw_tuples.append(tuple(raw_row.get(column, "") for column in REQUIRED_COLUMNS))
        row: dict[str, Any] = {
            "species": parse_category(raw_row["species"]),
            "island": parse_category(raw_row["island"]),
            "sex": parse_category(raw_row["sex"]),
            "year": None,
        }
        for column in NUMERIC_COLUMNS:
            try:
                row[column] = parse_float(raw_row.get(column, ""))
            except ValueError:
                row[column] = None
                malformed_numeric.append(
                    {
                        "line": line_number,
                        "column": column,
                        "value": raw_row.get(column, ""),
                    }
                )
        try:
            year_value = parse_float(raw_row.get("year", ""))
            row["year"] = int(year_value) if year_value is not None else None
        except ValueError:
            malformed_numeric.append(
                {
                    "line": line_number,
                    "column": "year",
                    "value": raw_row.get("year", ""),
                }
            )
        rows.append(row)

    duplicate_count = sum(count - 1 for count in Counter(raw_tuples).values() if count > 1)
    missing_by_column = {
        column: sum(1 for row in rows if row[column] is None)
        for column in REQUIRED_COLUMNS
    }
    species_order = sorted({row["species"] for row in rows if row["species"]})
    island_order = sorted({row["island"] for row in rows if row["island"]})
    sex_order = sorted({row["sex"] for row in rows if row["sex"]})

    species_summary: dict[str, Any] = {}
    for species in species_order:
        subset = [row for row in rows if row["species"] == species]
        measurements: dict[str, Any] = {}
        for column in NUMERIC_COLUMNS:
            values = [row[column] for row in subset if row[column] is not None]
            measurements[column] = summarize(
                values, sum(1 for row in subset if row[column] is None)
            )
        species_summary[species] = {
            "n": len(subset),
            "islands": count_dict(row["island"] for row in subset),
            "sex": count_dict(row["sex"] for row in subset),
            "measurements": measurements,
        }

    sex_summary: dict[str, Any] = {}
    for species in species_order:
        sex_summary[species] = {}
        for sex in sex_order:
            subset = [
                row
                for row in rows
                if row["species"] == species and row["sex"] == sex
            ]
            sex_summary[species][sex] = {
                "n": len(subset),
                "measurements": {
                    column: summarize(
                        [row[column] for row in subset if row[column] is not None],
                        sum(1 for row in subset if row[column] is None),
                    )
                    for column in NUMERIC_COLUMNS
                },
            }

    dimorphism: dict[str, Any] = {}
    for species in species_order:
        species_values: dict[str, Any] = {}
        for column in NUMERIC_COLUMNS:
            female = sex_summary[species].get("female", {}).get(
                "measurements", {}
            ).get(column, {})
            male = sex_summary[species].get("male", {}).get(
                "measurements", {}
            ).get(column, {})
            mean_difference = (
                male.get("mean") - female.get("mean")
                if male.get("mean") is not None and female.get("mean") is not None
                else None
            )
            median_difference = (
                male.get("median") - female.get("median")
                if male.get("median") is not None and female.get("median") is not None
                else None
            )
            species_values[column] = {
                "male_minus_female_mean": round_value(mean_difference),
                "male_minus_female_median": round_value(median_difference),
            }
        dimorphism[species] = species_values

    correlations = {
        "all": {
            f"{x}__{y}": correlation_result(rows, x, y)
            for x, y in CORRELATION_PAIRS
        }
    }
    for species in species_order:
        subset = [row for row in rows if row["species"] == species]
        correlations[species] = {
            f"{x}__{y}": correlation_result(subset, x, y)
            for x, y in CORRELATION_PAIRS
        }

    regressions = {
        "all": linear_regression(rows, "flipper_length_mm", "body_mass_g"),
    }
    for species in species_order:
        subset = [row for row in rows if row["species"] == species]
        regressions[species] = linear_regression(
            subset, "flipper_length_mm", "body_mass_g"
        )

    overall_measurements = {
        column: summarize(
            [row[column] for row in rows if row[column] is not None],
            missing_by_column[column],
        )
        for column in NUMERIC_COLUMNS
    }
    complete_morphology = complete_rows(rows, NUMERIC_COLUMNS)
    complete_all = complete_rows(rows, REQUIRED_COLUMNS)

    return {
        "meta": {
            "title": "Palmer Penguins AI4S Analysis",
            "source_url": source_url,
            "source_file": input_path.name,
            "source_sha256": checksum,
            "license": license_name,
            "paper_doi": "10.1371/journal.pone.0090081",
            "dataset_doi": "10.5281/zenodo.3960218",
            "generated_by": "skills/ai4s-penguin-analysis/scripts/analyze_penguins.py",
        },
        "quality": {
            "schema_ok": True,
            "columns": source_columns,
            "rows": len(rows),
            "duplicate_rows": duplicate_count,
            "malformed_numeric": malformed_numeric,
            "missing_by_column": missing_by_column,
            "complete_morphology_rows": len(complete_morphology),
            "complete_all_required_rows": len(complete_all),
            "species_values_valid": set(species_order).issubset(VALID_SPECIES),
            "island_values_valid": set(island_order).issubset(VALID_ISLANDS),
            "sex_values_valid": set(sex_order).issubset(VALID_SEXES),
            "year_range": [
                min(row["year"] for row in rows if row["year"] is not None),
                max(row["year"] for row in rows if row["year"] is not None),
            ],
        },
        "counts": {
            "species": count_dict(row["species"] for row in rows),
            "island": count_dict(row["island"] for row in rows),
            "sex": count_dict(row["sex"] for row in rows),
            "year": count_dict(row["year"] for row in rows),
        },
        "overall_measurements": overall_measurements,
        "species_summary": species_summary,
        "sex_summary": sex_summary,
        "dimorphism": dimorphism,
        "correlations": correlations,
        "regressions": regressions,
        "rows_export": [
            {
                **row,
                "year": row["year"],
            }
            for row in rows
        ],
    }


def build_summary_markdown(result: dict[str, Any]) -> str:
    quality = result["quality"]
    species = result["species_summary"]
    correlations = result["correlations"]["all"]
    regressions = result["regressions"]

    overview_rows = [
        [
            name,
            info["n"],
            format_value(info["measurements"]["flipper_length_mm"]["mean"], 1),
            format_value(info["measurements"]["body_mass_g"]["mean"], 1),
            format_value(info["measurements"]["bill_length_mm"]["mean"], 1),
            format_value(info["measurements"]["bill_depth_mm"]["mean"], 1),
        ]
        for name, info in species.items()
    ]

    quality_rows = [
        ["总记录数", quality["rows"]],
        ["形态指标完整记录", quality["complete_morphology_rows"]],
        ["全字段完整记录", quality["complete_all_required_rows"]],
        ["重复记录", quality["duplicate_rows"]],
        ["数值解析失败", len(quality["malformed_numeric"])],
        ["来源年份", f"{quality['year_range'][0]}–{quality['year_range'][1]}"],
    ]

    correlation_rows = []
    for label, details in correlations.items():
        x_name, y_name = label.split("__")
        correlation_rows.append(
            [x_name, y_name, details["n"], format_value(details["r"], 3)]
        )

    regression_rows = [
        [
            name,
            details["n"],
            format_value(details["slope"], 3),
            format_value(details["intercept"], 1),
            format_value(details["r_squared"], 3),
        ]
        for name, details in regressions.items()
    ]

    dimorphism_rows = []
    for name in species:
        info = result["dimorphism"][name]["body_mass_g"]
        dimorphism_rows.append(
            [
                name,
                format_value(info["male_minus_female_mean"], 1),
                format_value(info["male_minus_female_median"], 1),
            ]
        )

    return "\n\n".join(
        [
            "# Palmer Penguins 分析摘要",
            "由 `skills/ai4s-penguin-analysis/scripts/analyze_penguins.py` 自动生成。",
            "## 数据质量",
            markdown_table(["检查项", "结果"], quality_rows),
            "## 物种形态均值",
            markdown_table(
                [
                    "物种",
                    "n",
                    "鳍长均值 (mm)",
                    "体重均值 (g)",
                    "喙长均值 (mm)",
                    "喙深均值 (mm)",
                ],
                overview_rows,
            ),
            "## 性别差异（雄性 − 雌性）",
            markdown_table(
                ["物种", "体重均值差 (g)", "体重中位数差 (g)"], dimorphism_rows
            ),
            "## 相关系数",
            markdown_table(["变量 X", "变量 Y", "n", "Pearson r"], correlation_rows),
            "## 体重 ~ 鳍长简单线性回归",
            markdown_table(
                ["样本", "n", "斜率", "截距", "R²"], regression_rows
            ),
            "> 以上结果描述观测关系，不代表因果关系。",
        ]
    )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--json-output", required=True, type=Path)
    parser.add_argument("--summary-output", required=True, type=Path)
    parser.add_argument("--js-output", required=True, type=Path)
    parser.add_argument(
        "--source-url",
        default="https://github.com/allisonhorst/palmerpenguins",
    )
    parser.add_argument("--license", default="CC0-1.0")
    args = parser.parse_args()

    result = analyze(args.input, args.source_url, args.license)
    args.json_output.parent.mkdir(parents=True, exist_ok=True)
    args.summary_output.parent.mkdir(parents=True, exist_ok=True)
    args.js_output.parent.mkdir(parents=True, exist_ok=True)

    serializable = {key: value for key, value in result.items() if key != "rows_export"}
    args.json_output.write_text(
        json.dumps(serializable, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    args.summary_output.write_text(
        build_summary_markdown(result) + "\n", encoding="utf-8"
    )

    browser_payload = {
        "results": serializable,
        "rows": result["rows_export"],
    }
    args.js_output.write_text(
        "window.PENGUIN_DATA = "
        + json.dumps(browser_payload, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )

    print(
        json.dumps(
            {
                "rows": result["quality"]["rows"],
                "complete_morphology_rows": result["quality"][
                    "complete_morphology_rows"
                ],
                "species": result["counts"]["species"],
                "json_output": str(args.json_output),
                "summary_output": str(args.summary_output),
                "js_output": str(args.js_output),
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
