#!/usr/bin/env python3
"""Analiza un CSV de incidencias de Nexova sin exponer datos personales."""

import argparse
import csv
import re
from collections import Counter
from pathlib import Path


CATEGORIES = ("TECHNICAL", "BILLING", "ACCESS", "HR_QUERY", "COMPLAINT")
STATUSES = ("OPEN", "CLOSED", "DISCARDED")

INVALID_LABELS = {
    "missing_client_company": "Missing client_company",
    "invalid_category": "Invalid or missing category",
    "invalid_description": "Empty or short description",
    "invalid_agent_id": "Invalid or missing agent_id",
    "invalid_email": "Invalid or missing email",
    "closed_without_score": "Closed ticket, no score",
    "invalid_score": "Satisfaction score outside range / invalid",
}

# Estas dos columnas aparecen como requeridas en el esquema del briefing,
# pero no figuran en su tabla explícita de reglas de registros inválidos.
# Por eso este script no las usa para descartar registros.
REQUIRED_COLUMNS = (
    "ticket_id",
    "date",
    "client_company",
    "category",
    "description",
    "agent_id",
    "status",
    "customer_email",
    "satisfaction_score",
)


def validate_record(row):
    """Devuelve los motivos de invalidez y la puntuación, sin revelar valores."""
    issues = []

    if not (row.get("client_company") or "").strip():
        issues.append("missing_client_company")

    category = (row.get("category") or "").strip()
    if category not in CATEGORIES:
        issues.append("invalid_category")

    description = (row.get("description") or "").strip()
    if len(description) < 5:
        issues.append("invalid_description")

    agent_id = (row.get("agent_id") or "").strip()
    if not re.fullmatch(r"AGT-\d{2}", agent_id):
        issues.append("invalid_agent_id")

    email = (row.get("customer_email") or "").strip()
    if not email or "@" not in email:
        issues.append("invalid_email")

    status = (row.get("status") or "").strip()
    raw_score = (row.get("satisfaction_score") or "").strip()
    score = None

    if status == "CLOSED" and not raw_score:
        issues.append("closed_without_score")
    elif raw_score:
        try:
            # Rechaza decimales, texto y otros valores no enteros.
            if not re.fullmatch(r"[+-]?\d+", raw_score):
                raise ValueError
            score = int(raw_score)
            if not 1 <= score <= 5:
                issues.append("invalid_score")
                score = None
        except ValueError:
            issues.append("invalid_score")

    return issues, category, status, score


def analyze_csv_stream(file):
    """Analiza un flujo CSV y calcula métricas sin conservar datos personales."""
    reader = csv.DictReader(file, strict=True)

    if reader.fieldnames is None:
        raise ValueError("El CSV está vacío o no contiene encabezado.")
    if len(reader.fieldnames) != len(set(reader.fieldnames)):
        raise ValueError("El encabezado CSV contiene columnas duplicadas.")

    missing_columns = [
        column for column in REQUIRED_COLUMNS
        if column not in reader.fieldnames
    ]
    if missing_columns:
        raise ValueError(
            "Faltan columnas requeridas en el encabezado: "
            + ", ".join(missing_columns)
        )

    total_records = 0
    valid_records = 0
    invalid_records = 0
    invalid_counts = Counter()
    invalid_details = []
    category_counts = Counter()
    status_counts = Counter()
    score_counts = Counter()
    closed_scored = 0
    score_sum = 0

    for row in reader:
        if not row:
            continue
        if None in row or any(value is None for value in row.values()):
            raise ValueError("El CSV contiene filas con un número incorrecto de columnas.")
        if all(not value.strip() for value in row.values()):
            continue

        total_records += 1
        issues, category, status, score = validate_record(row)

        if issues:
            invalid_records += 1
            invalid_counts.update(issues)
            invalid_details.append({
                "ticket_id": row.get("ticket_id", ""),
                "issues": issues,
            })
            continue

        valid_records += 1
        category_counts[category] += 1
        status_counts[status] += 1

        if status == "CLOSED" and score is not None:
            closed_scored += 1
            score_sum += score
            score_counts[score] += 1

    average_score = score_sum / closed_scored if closed_scored else 0.0

    return {
        "total_records": total_records,
        "valid_records": valid_records,
        "invalid_records": invalid_records,
        "invalid_counts": invalid_counts,
        "invalid_details": invalid_details,
        "category_counts": category_counts,
        "status_counts": status_counts,
        "closed_scored": closed_scored,
        "score_counts": score_counts,
        "average_score": average_score,
    }


def analyze_csv(csv_path):
    """Lee un CSV desde disco usando la misma lógica que el analizador en memoria."""
    with csv_path.open("r", encoding="utf-8-sig", newline="") as file:
        return analyze_csv_stream(file)


def print_section(title):
    print(f"\n{title}")
    print("-" * 60)


def print_report(results, source_name):
    """Imprime el resumen sin mostrar filas ni datos personales."""
    total = results["total_records"]
    valid = results["valid_records"]
    invalid = results["invalid_records"]

    print("=" * 60)
    print("  NEXOVA — SUPPORT TICKET ANALYSIS")
    print(f"  Source file: {source_name}")
    print("=" * 60)

    print(f"\nTOTAL RECORDS IN FILE .......... {total:>5}")
    print(f"  ├─ Valid records .............. {valid:>5}")
    print(f"  └─ Invalid / incomplete ....... {invalid:>5}")

    print_section("INVALID RECORDS BREAKDOWN")
    for key, label in INVALID_LABELS.items():
        count = results["invalid_counts"].get(key, 0)
        if count:
            print(f"  ├─ {label:<34} {count:>3}")

    print_section("INVALID TICKETS DETAILS")

    if results["invalid_details"]:
        for record in results["invalid_details"]:
            ticket_id = record["ticket_id"]
            issues = ", ".join(record["issues"])
            print(f"  {ticket_id}: {issues}")
    else:
        print("  No invalid records found.")

    print_section("BREAKDOWN BY CATEGORY (valid records)")
    
    for category in CATEGORIES:
        count = results["category_counts"].get(category, 0)
        percentage = (count / valid * 100) if valid else 0
        print(f"  ├─ {category:<25} {count:>3}  ({percentage:>5.1f}%)")

    print_section("BREAKDOWN BY STATUS (valid records)")
    for status in STATUSES:
        count = results["status_counts"].get(status, 0)
        percentage = (count / valid * 100) if valid else 0
        print(f"  ├─ {status:<25} {count:>3}  ({percentage:>5.1f}%)")

    closed_count = results["status_counts"].get("CLOSED", 0)
    print_section("SATISFACTION INDEX (closed tickets)")
    print(
        f"  Scored tickets: {results['closed_scored']} "
        f"of {closed_count}"
    )
    print(f"  Average score: {results['average_score']:.2f} / 5.00")

    score_labels = {
        1: "Very dissatisfied",
        2: "Dissatisfied",
        3: "Neutral",
        4: "Satisfied",
        5: "Very satisfied",
    }
    for score, label in score_labels.items():
        count = results["score_counts"].get(score, 0)
        print(f"  ├─ Score {score} ({label:<18}) ... {count:>3}")

    print("\n" + "=" * 60)


def write_results_csv(results, output_file):
    """Escribe métricas en un flujo CSV, sin datos de tickets o emails."""
    rows = [
        ("total_records", results["total_records"]),
        ("valid_records", results["valid_records"]),
        ("invalid_records", results["invalid_records"]),
    ]

    for key, label in INVALID_LABELS.items():
        rows.append((f"invalid_{key}", results["invalid_counts"].get(key, 0)))

    for category in CATEGORIES:
        rows.append((
            f"category_{category}",
            results["category_counts"].get(category, 0),
        ))

    for status in STATUSES:
        rows.append((
            f"status_{status}",
            results["status_counts"].get(status, 0),
        ))

    rows.extend([
        ("closed_scored_tickets", results["closed_scored"]),
        ("average_satisfaction_score", f"{results['average_score']:.2f}"),
    ])

    for score in range(1, 6):
        rows.append((
            f"satisfaction_score_{score}",
            results["score_counts"].get(score, 0),
        ))

    writer = csv.writer(output_file)
    writer.writerow(("metric", "value"))
    writer.writerows(rows)


def export_results(results, output_path):
    """Exporta métricas a un archivo CSV."""
    with output_path.open("w", encoding="utf-8", newline="") as file:
        write_results_csv(results, file)


def main():
    parser = argparse.ArgumentParser(
        description="Analiza incidencias de soporte de Nexova."
    )
    parser.add_argument(
        "csv_file",
        help="Ruta al fichero CSV que se va a analizar.",
    )
    args = parser.parse_args()

    csv_path = Path(args.csv_file)

    if not csv_path.is_file():
        parser.error("No se encuentra el fichero CSV indicado.")

    try:
        results = analyze_csv(csv_path)
    except (OSError, UnicodeError, csv.Error, ValueError) as error:
        # Los mensajes de error no incluyen contenido de filas ni emails.
        print(f"Error al procesar el CSV: {error}")
        raise SystemExit(1)

    print_report(results, csv_path.name)

    answer = input("\nExport results to CSV? [y / n]: ").strip().lower()
    if answer in ("y", "s"):
        output_path = Path("results.csv")
        try:
            export_results(results, output_path)
            print(f"Resultados exportados a {output_path}")
        except OSError:
            print("No se pudo escribir results.csv.")
            raise SystemExit(1)
    else:
        print("Exportación cancelada.")


if __name__ == "__main__":
    main()
