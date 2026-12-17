import csv

from fastapi import APIRouter, File, HTTPException, Request, UploadFile
from fastapi.responses import Response

from services.api.app.services.incident_analyzer import (
    analyze_uploaded_csv,
    build_summary,
    render_results_csv,
)


router = APIRouter(prefix="/incidents", tags=["incidents"])


@router.post("/analyze")
async def upload_incidents(request: Request, file: UploadFile = File(...)):
    try:
        content = await file.read()
    finally:
        await file.close()

    if not content.strip():
        raise HTTPException(status_code=400, detail="El archivo CSV está vacío.")

    try:
        results = analyze_uploaded_csv(content)
    except (OSError, UnicodeError, csv.Error, ValueError):
        raise HTTPException(
            status_code=400,
            detail="El CSV tiene un formato incorrecto o no se puede procesar.",
        ) from None

    request.app.state.latest_analysis = results
    return build_summary(results)


@router.get("/results/export")
@router.get("/results.csv")
async def download_latest_results(request: Request):
    results = getattr(request.app.state, "latest_analysis", None)
    if results is None:
        raise HTTPException(
            status_code=404,
            detail="Todavía no hay resultados de análisis disponibles.",
        )

    return Response(
        content=render_results_csv(results),
        media_type="text/csv; charset=utf-8",
        headers={
            "Content-Disposition": 'attachment; filename="incidents-metrics.csv"'
        },
    )