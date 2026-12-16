import io

from scripts.analyze import (
    CATEGORIES,
    INVALID_LABELS,
    STATUSES,
    analyze_csv_stream,
    write_results_csv,
)


def analyze_uploaded_csv(content):
    """Analiza los bytes subidos en memoria y conserva únicamente métricas."""
    with io.TextIOWrapper(
        io.BytesIO(content), encoding="utf-8-sig", newline=""
    ) as stream:
        results = analyze_csv_stream(stream)

    if results["total_records"] == 0:
        raise ValueError("El CSV no contiene registros.")

    return {
        key: results[key]
        for key in (
            "total_records",
            "valid_records",
            "invalid_records",
            "invalid_counts",
            "category_counts",
            "status_counts",
            "closed_scored",
            "score_counts",
            "average_score",
        )
    }


def build_summary(results):
    """Construye una respuesta JSON con métricas, sin datos de tickets."""
    valid_records = results["valid_records"]
    return {
        "total_records": results["total_records"],
        "valid_records": valid_records,
        "invalid_records": results["invalid_records"],
        "invalid_counts": {
            key: results["invalid_counts"].get(key, 0)
            for key in INVALID_LABELS
        },
        "category_counts": {
            category: results["category_counts"].get(category, 0)
            for category in CATEGORIES
        },
        "status_counts": {
            status: results["status_counts"].get(status, 0)
            for status in STATUSES
        },
        "scored_tickets": results["closed_scored"],
        "closed_tickets": results["status_counts"].get("CLOSED", 0),
        "average_score": round(results["average_score"], 2),
        "satisfaction_counts": {
            str(score): results["score_counts"].get(score, 0)
            for score in range(1, 6)
        },
    }


def render_results_csv(results):
    """Serializa las métricas para descarga sin escribir datos a disco."""
    output = io.StringIO(newline="")
    write_results_csv(results, output)
    return output.getvalue()