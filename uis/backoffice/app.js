"use strict";

// Leave empty for same-origin deployments; set the API origin for local development.
const API_BASE_URL = "https://ideal-meme-r4wrgq46rq9j2pw64-8000.app.github.dev";
const ANALYZE_URL = `${API_BASE_URL.replace(/\/+$/, "")}/api/incidents/analyze`;
const EXPORT_URL = `${API_BASE_URL.replace(/\/+$/, "")}/api/incidents/results/export`;

const fileInput = document.getElementById("csv-file-input");
const dropZone = document.getElementById("csv-dropzone");
const fileStatus = document.getElementById("file-status");
const filePickerLabel = document.getElementById("file-picker-label");
const analyzeButton = document.getElementById("analyze-button");
const analyzeButtonLabel = document.getElementById("analyze-button-label");
const analysisHelp = document.getElementById("analysis-help");
const analysisFeedback = document.getElementById("analysis-feedback");
const analysisMessage = document.getElementById("analysis-message");
const loadingIndicator = document.getElementById("loading-indicator");
const metricElements = document.querySelectorAll("[data-metric]");
const categoryChart = document.getElementById("category-chart");
const categoryEmpty = document.getElementById("category-empty");
const statusChart = document.getElementById("status-chart");
const statusEmpty = document.getElementById("status-empty");
const satisfactionChart = document.getElementById("satisfaction-chart");
const satisfactionEmpty = document.getElementById("satisfaction-empty");
const satisfactionEmptyMessage = document.getElementById("satisfaction-empty-message");
const invalidReasons = document.getElementById("invalid-reasons");
const invalidCountBadge = document.getElementById("invalid-count-badge");
const qualityEmpty = document.getElementById("quality-empty");
const exportButton = document.getElementById("export-button");
const exportHelp = document.getElementById("export-help");
const mobileNavToggle = document.getElementById("mobile-nav-toggle");
const mobileNav = document.getElementById("mobile-nav");
const mobileNavLink = document.getElementById("mobile-nav-link");

if (
  !fileInput ||
  !dropZone ||
  !fileStatus ||
  !filePickerLabel ||
  !analyzeButton ||
  !analyzeButtonLabel ||
  !analysisHelp ||
  !analysisFeedback ||
  !analysisMessage ||
  !loadingIndicator ||
  metricElements.length !== 6 ||
  !categoryChart ||
  !categoryEmpty ||
  !statusChart ||
  !statusEmpty ||
  !satisfactionChart ||
  !satisfactionEmpty ||
  !satisfactionEmptyMessage ||
  !invalidReasons ||
  !invalidCountBadge ||
  !qualityEmpty ||
  !exportButton ||
  !exportHelp ||
  !mobileNavToggle ||
  !mobileNav ||
  !mobileNavLink
) {
  throw new Error("No se encontraron los contenedores de resultados del análisis.");
}

let selectedFile = null;
let isHandlingFile = false;
let isAnalyzing = false;
let isDownloading = false;
let hasCurrentAnalysis = false;

const invalidReasonLabels = {
  missing_client_company: "Empresa cliente no indicada",
  invalid_category: "Categoría inválida o no indicada",
  invalid_description: "Descripción vacía o demasiado corta",
  invalid_agent_id: "Identificador de agente inválido o no indicado",
  invalid_email: "Email inválido o no indicado",
  closed_without_score: "Ticket cerrado sin puntuación",
  invalid_score: "Puntuación inválida o fuera de rango",
};

function setMobileNavExpanded(expanded) {
  mobileNav.hidden = !expanded;
  mobileNavToggle.setAttribute("aria-expanded", String(expanded));
  mobileNavToggle.setAttribute(
    "aria-label",
    expanded ? "Cerrar navegación de Backoffice" : "Abrir navegación de Backoffice",
  );
}

mobileNavToggle.addEventListener("click", () => {
  const isExpanded = mobileNavToggle.getAttribute("aria-expanded") === "true";
  setMobileNavExpanded(!isExpanded);
});

mobileNavLink.addEventListener("click", () => {
  setMobileNavExpanded(false);
});

document.addEventListener("keydown", (event) => {
  const isExpanded = mobileNavToggle.getAttribute("aria-expanded") === "true";
  if (event.key === "Escape" && isExpanded) {
    setMobileNavExpanded(false);
    mobileNavToggle.focus();
  }
});

function updateFileStatus(state, message, isInvalid = false) {
  fileStatus.dataset.state = state;
  fileStatus.textContent = message;
  fileStatus.setAttribute("role", isInvalid ? "alert" : "status");
  fileStatus.setAttribute("aria-live", isInvalid ? "assertive" : "polite");
  dropZone.dataset.state = state;
}

function clearSelectedFile() {
  selectedFile = null;
  fileInput.value = "";
  filePickerLabel.textContent = "Seleccionar archivo";
  analyzeButton.disabled = true;
  analysisHelp.textContent = "Selecciona un archivo CSV válido para habilitar el análisis.";
  analysisFeedback.hidden = true;
}

function rejectFile(message) {
  clearSelectedFile();
  updateFileStatus("invalid", message, true);
}

function selectFile(file) {
  if (isHandlingFile || isAnalyzing || isDownloading) return;
  isHandlingFile = true;

  try {
    if (!file.name.toLowerCase().endsWith(".csv")) {
      rejectFile("El archivo debe tener extensión .csv. Selecciona otro archivo.");
      return;
    }

    selectedFile = file;
    filePickerLabel.textContent = "Cambiar archivo";
    analyzeButton.disabled = false;
    analysisFeedback.hidden = true;
    analysisHelp.textContent = "El archivo está listo para analizar.";
    updateFileStatus("selected", `Archivo listo para iniciar el análisis: ${selectedFile.name}.`);
  } finally {
    isHandlingFile = false;
  }
}

function handleFiles(files) {
  if (isAnalyzing || isDownloading) return;
  if (files.length === 0) return;
  if (files.length > 1) {
    rejectFile("Selecciona un solo archivo CSV.");
    return;
  }

  selectFile(files[0]);
}

function containsFiles(event) {
  return Array.from(event.dataTransfer?.types ?? []).includes("Files");
}

fileInput.addEventListener("change", () => {
  if (fileInput.files) handleFiles(fileInput.files);
});

dropZone.addEventListener("dragenter", (event) => {
  if (!containsFiles(event)) return;
  event.preventDefault();
  dropZone.classList.add("is-dragging");
});

dropZone.addEventListener("dragover", (event) => {
  if (!containsFiles(event)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
  dropZone.classList.add("is-dragging");
});

dropZone.addEventListener("dragleave", (event) => {
  if (event.relatedTarget && dropZone.contains(event.relatedTarget)) return;
  dropZone.classList.remove("is-dragging");
});

dropZone.addEventListener("drop", (event) => {
  dropZone.classList.remove("is-dragging");
  if (!event.dataTransfer?.files.length) return;
  event.preventDefault();
  handleFiles(event.dataTransfer.files);
});

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function isCountMap(value) {
  return (
    isRecord(value) &&
    Object.keys(value).length > 0 &&
    Object.values(value).every(isNonNegativeInteger)
  );
}

function isAnalysisSummary(value) {
  return (
    isRecord(value) &&
    isNonNegativeInteger(value.total_records) &&
    isNonNegativeInteger(value.valid_records) &&
    isNonNegativeInteger(value.invalid_records) &&
    isCountMap(value.invalid_counts) &&
    isCountMap(value.category_counts) &&
    isCountMap(value.status_counts) &&
    isNonNegativeInteger(value.scored_tickets) &&
    isNonNegativeInteger(value.closed_tickets) &&
    typeof value.average_score === "number" &&
    Number.isFinite(value.average_score) &&
    value.average_score >= 0 &&
    value.average_score <= 5 &&
    isRecord(value.satisfaction_counts) &&
    ["1", "2", "3", "4", "5"].every((score) =>
      isNonNegativeInteger(value.satisfaction_counts[score]),
    )
  );
}

function formatCount(value) {
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 }).format(value);
}

function formatScore(value) {
  return new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function setMetric(key, value, label, formatter = formatCount) {
  const element = Array.from(metricElements).find((metric) => metric.dataset.metric === key);
  if (!element) {
    throw new Error(`No se encontró el indicador ${key}.`);
  }

  const formattedValue = formatter(value);
  element.textContent = formattedValue;
  element.setAttribute("aria-label", `${label}: ${formattedValue}`);
}

function renderDistribution(container, emptyState, counts, series) {
  container.replaceChildren();
  const entries = Object.entries(counts);
  const maximum = Math.max(1, ...entries.map(([, count]) => count));

  for (const [label, count] of entries) {
    const row = document.createElement("div");
    row.className = "distribution-row";
    row.setAttribute("role", "listitem");

    const header = document.createElement("div");
    header.className = "distribution-row__header";

    const name = document.createElement("span");
    name.className = "distribution-row__label";
    name.textContent = label;

    const value = document.createElement("span");
    value.className = "distribution-row__count";
    value.textContent = formatCount(count);

    const track = document.createElement("div");
    track.className = "distribution-row__track";
    track.setAttribute("aria-hidden", "true");

    const bar = document.createElement("span");
    bar.className = "distribution-row__bar";
    bar.style.width = `${(count / maximum) * 100}%`;

    header.append(name, value);
    track.append(bar);
    row.append(header, track);
    container.append(row);
  }

  container.dataset.series = series;
  container.hidden = entries.length === 0;
  emptyState.hidden = entries.length > 0;
}

function renderSatisfaction(summary) {
  satisfactionChart.replaceChildren();
  const scores = [1, 2, 3, 4, 5].map((score) => [
    score,
    summary.satisfaction_counts[String(score)],
  ]);
  const maximum = Math.max(1, ...scores.map(([, count]) => count));

  for (const [score, count] of scores) {
    const item = document.createElement("div");
    item.className = "satisfaction-chart__item";
    item.setAttribute("role", "listitem");
    item.setAttribute(
      "aria-label",
      `${score} de 5: ${formatCount(count)} tickets`,
    );

    const countLabel = document.createElement("span");
    countLabel.className = "satisfaction-chart__count";
    countLabel.textContent = formatCount(count);

    const track = document.createElement("div");
    track.className = "satisfaction-chart__track";
    track.setAttribute("aria-hidden", "true");

    const bar = document.createElement("span");
    bar.className = "satisfaction-chart__bar";
    bar.style.height = `${(count / maximum) * 100}%`;
    track.append(bar);

    const scoreLabel = document.createElement("span");
    scoreLabel.className = "satisfaction-chart__label";
    scoreLabel.textContent = `${score} ★`;

    item.append(countLabel, track, scoreLabel);
    satisfactionChart.append(item);
  }

  satisfactionChart.hidden = false;
  const noScores = summary.scored_tickets === 0;
  satisfactionEmpty.hidden = !noScores;
  satisfactionEmptyMessage.textContent = noScores
    ? "No hay tickets puntuados en este análisis."
    : "";
}

function renderInvalidReasons(summary) {
  invalidReasons.replaceChildren();
  const entries = Object.entries(summary.invalid_counts);

  for (const [reason, count] of entries) {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.className = "invalid-reason-list__label";
    label.textContent = invalidReasonLabels[reason] ?? "Otro motivo de invalidez";

    const value = document.createElement("span");
    value.className = "invalid-reason-list__count";
    value.textContent = formatCount(count);

    item.append(label, value);
    invalidReasons.append(item);
  }

  invalidReasons.hidden = entries.length === 0;
  qualityEmpty.hidden = entries.length > 0;
  invalidCountBadge.textContent = `${formatCount(summary.invalid_records)} inválidos`;
}

function renderAnalysisSummary(summary) {
  setMetric("total_records", summary.total_records, "Total Records");
  setMetric("valid_records", summary.valid_records, "Valid Records");
  setMetric("invalid_records", summary.invalid_records, "Invalid Records");
  setMetric("average_score", summary.average_score, "Average Satisfaction", formatScore);
  setMetric("closed_tickets", summary.closed_tickets, "Tickets cerrados");
  setMetric("scored_tickets", summary.scored_tickets, "Tickets puntuados");
  renderDistribution(categoryChart, categoryEmpty, summary.category_counts, "category");
  renderDistribution(statusChart, statusEmpty, summary.status_counts, "status");
  renderSatisfaction(summary);
  renderInvalidReasons(summary);
}

function clearAnalysisResults() {
  hasCurrentAnalysis = false;
  exportButton.disabled = true;
  exportHelp.textContent = "Disponible después de un análisis correcto.";
  for (const element of metricElements) {
    element.textContent = "—";
    element.removeAttribute("aria-label");
  }
  categoryChart.replaceChildren();
  categoryChart.hidden = true;
  categoryEmpty.hidden = false;
  statusChart.replaceChildren();
  statusChart.hidden = true;
  statusEmpty.hidden = false;
  satisfactionChart.replaceChildren();
  satisfactionChart.hidden = true;
  satisfactionEmpty.hidden = false;
  satisfactionEmptyMessage.textContent = "Las puntuaciones de satisfacción aparecerán aquí después de un análisis.";
  invalidReasons.replaceChildren();
  invalidReasons.hidden = true;
  invalidCountBadge.textContent = "Sin análisis";
  qualityEmpty.hidden = false;
}

function showAnalysisFeedback(state, message) {
  analysisFeedback.dataset.state = state;
  analysisFeedback.hidden = false;
  analysisFeedback.setAttribute("role", state === "error" ? "alert" : "status");
  analysisFeedback.setAttribute("aria-live", state === "error" ? "assertive" : "polite");
  analysisMessage.textContent = message;
  loadingIndicator.hidden = state !== "loading";
}

function getAnalysisError(status, payload) {
  if (status === 400) {
    const detail = typeof payload?.detail === "string" ? payload.detail.toLowerCase() : "";
    if (detail.includes("vacío") || detail.includes("vacio")) {
      return "El archivo CSV está vacío.";
    }
    if (detail.includes("formato") || detail.includes("procesar")) {
      return "El CSV tiene un formato incorrecto o no se puede procesar.";
    }
    return "No se pudo analizar el archivo CSV. Comprueba su formato e inténtalo de nuevo.";
  }

  return "El backend no pudo completar el análisis. Inténtalo de nuevo.";
}

async function analyzeSelectedFile() {
  if (isAnalyzing || isDownloading || !selectedFile) return;

  isAnalyzing = true;
  clearAnalysisResults();
  analyzeButton.disabled = true;
  fileInput.disabled = true;
  dropZone.setAttribute("aria-busy", "true");
  analyzeButtonLabel.textContent = "Analizando…";
  analysisHelp.textContent = "El análisis está en curso.";
  showAnalysisFeedback("loading", "Analizando archivo CSV…");

  try {
    const formData = new FormData();
    formData.append("file", selectedFile);

    let response;
    try {
      response = await fetch(ANALYZE_URL, {
        method: "POST",
        body: formData,
      });
    } catch {
      showAnalysisFeedback("error", "No ha sido posible comunicarse con el backend.");
      return;
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      showAnalysisFeedback("error", "El backend devolvió una respuesta no interpretable.");
      return;
    }

    if (!response.ok) {
      showAnalysisFeedback("error", getAnalysisError(response.status, payload));
      return;
    }

    if (!isAnalysisSummary(payload)) {
      showAnalysisFeedback("error", "La respuesta del backend no contiene un resumen de análisis válido.");
      return;
    }

    renderAnalysisSummary(payload);
    hasCurrentAnalysis = true;
    exportButton.disabled = false;
    exportHelp.textContent = "Descarga las métricas agregadas del análisis actual.";
    showAnalysisFeedback("success", "Análisis completado correctamente.");
  } finally {
    isAnalyzing = false;
    fileInput.disabled = false;
    analyzeButton.disabled = !selectedFile;
    dropZone.removeAttribute("aria-busy");
    analyzeButtonLabel.textContent = "Analizar archivo";
    analysisHelp.textContent = selectedFile
      ? "El archivo está listo para analizar."
      : "Selecciona un archivo CSV válido para habilitar el análisis.";
  }
}

analyzeButton.addEventListener("click", () => {
  void analyzeSelectedFile();
});

async function getDownloadError(response) {
  if (response.status !== 404) {
    return "No se pudo descargar el archivo de métricas.";
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    return "No se pudo descargar el archivo de métricas.";
  }

  const detail = typeof payload?.detail === "string" ? payload.detail.toLowerCase() : "";
  if (detail.includes("no hay") || detail.includes("todavía")) {
    return "No hay un análisis disponible para descargar. Analiza un archivo CSV primero.";
  }
  return "No se pudo descargar el archivo de métricas.";
}

function saveCsvFile(blob) {
  let objectUrl;
  let link;
  try {
    objectUrl = URL.createObjectURL(blob);
    link = document.createElement("a");
    link.href = objectUrl;
    link.download = "incidents-metrics.csv";
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
  } catch {
    link?.remove();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    return false;
  }

  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  return true;
}

async function downloadAnalysisCsv() {
  if (isDownloading || isAnalyzing || !hasCurrentAnalysis) return;

  isDownloading = true;
  exportButton.disabled = true;
  analyzeButton.disabled = true;
  fileInput.disabled = true;
  dropZone.setAttribute("aria-busy", "true");
  showAnalysisFeedback("loading", "Descargando métricas agregadas…");

  try {
    let response;
    try {
      response = await fetch(EXPORT_URL, { method: "GET" });
    } catch {
      showAnalysisFeedback("error", "No se pudo descargar el archivo de métricas.");
      return;
    }

    if (!response.ok) {
      showAnalysisFeedback("error", await getDownloadError(response));
      return;
    }

    const contentType = response.headers?.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("text/csv")) {
      showAnalysisFeedback("error", "No se pudo descargar el archivo de métricas.");
      return;
    }

    let blob;
    try {
      blob = await response.blob();
    } catch {
      showAnalysisFeedback("error", "No se pudo descargar el archivo de métricas.");
      return;
    }

    if (blob.size === 0 || !saveCsvFile(blob)) {
      showAnalysisFeedback("error", "No se pudo descargar el archivo de métricas.");
      return;
    }

    showAnalysisFeedback("success", "Descarga de métricas iniciada.");
  } finally {
    isDownloading = false;
    exportButton.disabled = !hasCurrentAnalysis;
    analyzeButton.disabled = !selectedFile;
    fileInput.disabled = false;
    dropZone.removeAttribute("aria-busy");
  }
}

exportButton.addEventListener("click", () => {
  void downloadAnalysisCsv();
});
