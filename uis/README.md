# `uis` folder

This folder contains Nexova's user-interface applications, separated by purpose.

## Public website: `uis/website/`

Nexova's corporate website has two pages:

- `index.html`: Home.
- `application.html`: Talent.

Both footers include an “Acceso interno” link with `href="../backoffice/index.html"`. It is a regular HTML link; no JavaScript or integration-specific CSS was added, and it reuses the existing footer-link styling.

The relative path resolves to `uis/backoffice/index.html` when the server serves both `uis/website/` and `uis/backoffice/` from a shared root. The repository has no confirmed serving or deployment configuration, nor a documented local or production URL or port.

## Backoffice: `uis/backoffice/`

Internal CSV incident analytics application built with HTML5, CSS3, and vanilla JavaScript. It consumes the FastAPI API in `services/api/`:

- `POST /api/incidents/analyze` to analyze a CSV file.
- `GET /api/incidents/results/export` to download aggregated metrics.

The implemented flow supports selecting or dragging a CSV, validating the file, analyzing it through the API, and displaying indicators, category and status distributions, satisfaction scores, and invalid-record reasons. It also exports aggregated metrics and handles interface states and errors. The layout is responsive and includes accessibility support.

Frontend phases 1–8 are complete. Analysis and export were tested from the Backoffice; no automated test suite for this flow has been confirmed.

## Access and security

The Backoffice and its endpoints do not require authentication or authorization; this is a deliberate decision for the 4Geeks educational demonstration. The “Acceso interno” link only provides navigation and does not protect the application. Access-control mechanisms must be evaluated before production use with real or sensitive data.

> _Spanish version: [README.es.md](./README.es.md)._
