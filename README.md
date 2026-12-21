# STEL × BodyTrace — RPM Device Ingestion API

[![Tests](https://github.com/gtm12357/stel-rpm-ingestion-api/actions/workflows/test.yml/badge.svg)](https://github.com/gtm12357/stel-rpm-ingestion-api/actions/workflows/test.yml)
![Node >= 18](https://img.shields.io/badge/node-%3E%3D18-339933)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## Overview

This is a push-based webhook service that receives remote patient monitoring (RPM) readings from Stel's cellular hub. It authenticates each webhook delivery, validates the payload against type, unit and range rules, normalizes it into flat per-measurement records, and exposes those records through read endpoints. It was built in March 2022 at betweenMD as part of its remote patient monitoring program, in roughly ten days of focused development.

## How it works

The service is **push-based: it does not poll vendor APIs.** Stel's hub delivers each reading as an HTTP POST.

```mermaid
flowchart LR
    D[Device] --> H[Stel hub]
    H -->|POST /stel + bearer token| A{Token valid?}
    A -->|no| E1[401]
    A -->|yes| V{Joi validation}
    V -->|invalid| E2[400 + message]
    V -->|valid| R[Route by measure.type]
    R --> M[Per-type model: normalize and flatten]
    M --> S[(In-memory store)]
    S --> G[GET endpoints]
```

## Supported measurements

Every payload shares an envelope: `id` (36 characters), `meta.schemaVersion`, `hubId` (alphanumeric), `transmissionTime`, `device` (`mac`, `make`, `model`) and `measure` (`type`, `time`, `data`). The table lists the rules applied to `measure.data`. Ranges are inclusive, and numbers sent as strings are rejected.

| Measurement type | Key fields | Validation rules | Read endpoint |
| --- | --- | --- | --- |
| `bloodpressure` | `heartRate`, `systolic`, `diastolic`, `irregularPulse` (optional) | Heart rate 0–300 bpm; systolic 40–300 mmHg; diastolic 0–200 mmHg; irregular pulse boolean | `/stel/bp` |
| `pulseox` | `spo2`, `heartRate` | SpO2 0–100 %; heart rate 0–300 bpm | `/stel/spo2` |
| `ekg` | `irregularPulse` | Boolean | `/stel/ekg` |
| `glucose` | `glucose` | 0–1000 mg/dL | `/stel/glucose` |
| `inr` | `pt`; `inr`, `control`, `status` (optional) | PT 0–100 secs; INR 0–100, no unit; control `high` or `low`; status `pass` or `fail` | `/stel/inr` |
| `pillcap` | None | `data` must be an object; its contents are not validated or kept in the per-type record | `/stel/pillcap` |
| `spirometry` | `fev1`; `fvc`, `pef`, `fev6`, `fev1fev6` (optional) | FEV1 0–10 liters; FVC 0–10 liters; PEF 0–2000 L/min; FEV6 0–200 liters; FEV1/FEV6 0–10, no unit | `/stel/spirometry` |
| `temperature` | `temperature` | 20–50 celsius | `/stel/temperature` |
| `wearable` | `steps`, `heartRate` (both optional) | Steps 0 or more, no unit; heart rate 0–300 bpm | `/stel/wearable` |
| `weight` | `weight` | 0–1000 lbs | `/stel/weights` |

The rules live in [`server/src/utils/apiValidation/stel/`](server/src/utils/apiValidation/stel/).

## API reference

| Method | Path | Auth | Success | Errors |
| --- | --- | --- | --- | --- |
| POST | `/stel` | Bearer token | 201, echoes the accepted payload | 400 invalid payload, 401 missing or wrong token |
| GET | `/stel` | None | 200, all Stel readings | — |
| GET | `/stel/{bp,spo2,ekg,glucose,inr,pillcap,spirometry,temperature,wearable,weights}` | None | 200, readings of one type | — |
| POST | `/bodytrace` | None | — | 501 not implemented |
| GET | `/bodytrace`, `/bodytrace/bp`, `/bodytrace/weight` | None | 200, currently an empty array | — |

### Example

```bash
curl -X POST http://localhost:8000/stel \
  -H "Authorization: Bearer <STEL_WEBHOOK_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "35263822-7b2e-4683-8720-d31ffb12149b",
    "meta": { "schemaVersion": "stel-v2.0" },
    "hubId": "ABCDE12345",
    "transmissionTime": "2021-11-29T16:18:10+00:00",
    "device": { "mac": "AB:CD:EF:12:34:5E", "make": null, "model": "BP Cuff" },
    "measure": {
      "type": "bloodpressure",
      "time": "2021-11-29T16:18:10+00:00",
      "data": {
        "heartRate": { "value": 100, "unit": "bpm" },
        "systolic": { "value": 200, "unit": "mmHg" },
        "diastolic": { "value": 72, "unit": "mmHg" },
        "irregularPulse": { "value": true, "unit": null }
      }
    }
  }'
```

The response is `201 Created` with the same payload as its body. `GET /stel/bp` then returns the normalized record:

```json
[
  {
    "generalData.measurementId": "35263822-7b2e-4683-8720-d31ffb12149b",
    "generalData.hubId": "ABCDE12345",
    "generalData.transmissionTime": "2021-11-29T16:18:10+00:00",
    "generalData.deviceMac": "AB:CD:EF:12:34:5E",
    "generalData.deviceMake": null,
    "generalData.deviceModel": "BP Cuff",
    "generalData.measurementType": "bloodpressure",
    "generalData.measurementTime": "2021-11-29T16:18:10+00:00",
    "bpHeartRate": 100,
    "bpHeartRateUnits": "bpm",
    "SystolicBp": 200,
    "DiastolicBp": 72,
    "bpUnits": "mmHg",
    "bpIrregularPulse": true,
    "measurementNumber": 1
  }
]
```

A rejected payload returns `400` with the reason:

```json
{ "result": "\"systolic.value\" must be less than or equal to 300" }
```

## Quick start

Requires Node.js 18 or later; `.nvmrc` pins the version used in CI.

```bash
git clone https://github.com/gtm12357/stel-rpm-ingestion-api.git
cd stel-rpm-ingestion-api
npm run install-server
npm run install-client
cp server/.env.example server/.env   # then set STEL_WEBHOOK_TOKEN

npm run server    # API on http://localhost:8000, restarts on change
npm run client    # React client on http://localhost:3000, in a second terminal
npm test          # server and client tests
```

The npm scripts assume a POSIX shell (Linux, macOS or WSL).

## Configuration

Set these in `server/.env` or in the process environment.

| Variable | Default | Purpose |
| --- | --- | --- |
| `STEL_WEBHOOK_TOKEN` | None | Bearer token expected on `POST /stel`. If unset, every webhook request is rejected with 401. |
| `PORT` | `8000` | Port the API listens on |
| `CORS_ORIGIN` | `http://localhost:3000` | Browser origin allowed to call the API |

## Testing

The server has 197 Jest tests in 15 suites. They cover:

- **Payload envelope:** required fields, formats and allowed measurement types
- **Per-type rules:** missing, mistyped, out-of-range and wrong-unit values
- **API behavior:** every read endpoint, plus accepted and rejected webhook posts
- **Authentication:** missing, wrong and malformed tokens, and an unconfigured server
- **BodyTrace scaffold:** explicit 501 on POST and empty reads

The [validation test matrix](docs/test-matrix.md) maps fixtures to their expected messages. GitHub Actions runs the server suite on every push and pull request to `main`.

## Project structure

```text
server/
  src/
    server.js               Loads the environment and starts the HTTP server
    app.js                  Express app: CORS, logging, JSON parsing, routers
    routes/                 Routers and controllers for /stel and /bodytrace
    models/                 In-memory stores, one per measurement type
    utils/
      auth.js               Bearer token check
      utils.js              Normalization and flattening
      apiValidation/        Joi schemas: the envelope plus one per type
    tests/                  Jest and Supertest suites
  public/                   Status page, replaced by the client build
client/                     Create React App shell
docs/test-matrix.md         Fixtures and expected validation results
```

## Design notes

- **Validation first.** Nothing is stored until the envelope and the type-specific data both pass.
- **One model per measurement type.** Each type has its own schema, conversion and store, so a new device type is an additive change.
- **Flattened records.** Nested payloads become single-level rows with units kept alongside values, ready for a relational table or analytics. Absent optional readings are stored as `null`.
- **Consistent errors.** Validation failures return the first Joi message as `{ "result": "..." }`.
- **Fail-closed authentication.** Without a configured token nothing is accepted, and tokens are compared in constant time.

### Known quirks

These names are kept for compatibility:

- Weight readings are served from `/stel/weights` (plural); the BodyTrace route is `/bodytrace/weight`.
- Some internal names use the plural `Spirometrys`.
- Per-type records prefix envelope fields with `generalData.`, and blood pressure uses `SystolicBp` and `DiastolicBp`.

## Status

- **Stel integration:** implemented and tested for all ten measurement types.
- **BodyTrace integration:** routes and storage are scaffolded. Payload validation is not implemented, so `POST /bodytrace` returns 501.
- **Client:** Create React App shell with no dashboard yet.

## Limitations

This is a prototype that has not been deployed against production PHI, and all test data is synthetic. Storage is in memory and resets on restart. A single shared bearer token protects the webhook, and the read endpoints are unauthenticated. Validation ranges are broad plausibility limits, not clinical alert thresholds.

## Production roadmap

- Persistent storage, with idempotency on the measurement `id`
- Authentication and authorization on the read endpoints
- Secrets management and token rotation
- Structured audit logging
- Encryption in transit and at rest
- HIPAA safeguards and vendor business associate agreements
- Retry and acknowledgement semantics for webhook delivery
- Mapping readings to FHIR R4 Observation resources with LOINC codes for EHR interoperability
- Completing the BodyTrace integration

## Vendor documentation

Built against Stel's partner webhook documentation, which is not included in this repository.

## Author

Gennaro T. Maida, MS · DeNovo Innovations Group · [github.com/gtm12357](https://github.com/gtm12357) · [denovoinnovationsgroup.com](https://denovoinnovationsgroup.com)

Released under the [MIT License](LICENSE).
