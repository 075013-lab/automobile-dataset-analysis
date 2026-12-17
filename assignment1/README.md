# Assignment 1 — Automobile Management Database
**Arunabh Sulochan Karmakar | 075013 | FORE PGDM BDA**

## Objective and data provenance
The existing automobile dataset contains 205 historical automobile **specifications**, not individual registrations, sales or live inventories. The CSV is retained unchanged in data/raw/ and at the root. Its 26-column schema and row count match the UCI Automobile (1985) dataset, based on Ward's Automotive Yearbook. The original README names Kaggle as a mirror but gives no exact listing; cite the original UCI source: Jeffrey Schlimmer (1985), [Automobile dataset](https://archive.ics.uci.edu/dataset/10/automobile), DOI [10.24432/C5B01C](https://doi.org/10.24432/C5B01C), CC BY 4.0. Attribution retained. Historical price is interpreted as nominal USD, not current vehicle price.

To demonstrate MongoDB relationships, generate 22 manufacturer records from canonical make values and 129 explicitly synthetic service events referencing 103 specification IDs. Those 2026 examples are fictional; they are not maintenance history for historical automobiles. The preparation code documents reproducible generation rules.

## Setup
Run from repository root. Install Node.js and mongosh. Use your own Atlas/local URI via a private environment variable MONGODB_URI. Never commit an Atlas URI or password.
1. `node assignment1/prepare_data.js` — parse CSV, normalize types and brand spelling, produce five JSON chunks plus manufacturers and service records.
2. `mongosh "$MONGODB_URI" --file assignment1/load.js` — upsert into `bdma_075013_auto`; no database drop. In Atlas this database has 205 specs, 22 manufacturers, 129 synthetic events.
3. `mongosh "$MONGODB_URI" --file assignment1/validation.js`
4. `mongosh "$MONGODB_URI" --file assignment1/queries.js`
5. Compare outputs to [executed Atlas output](results/atlas_outputs.json). The original screenshots were retained in [screenshots](screenshots/README.md); recorded output text documents new execution.

## Documents
- [Data dictionary](data_dictionary.md)
- [Relationship model with examples](relationship_model.md)
- [Cleaning and validation log](cleaning_log.md)
- [Cleaning audit](results/cleaning_audit.json)
- [Runnable MongoDB commands](queries.js)

## Verified queries
| Query | Technique | Result and interpretation |
|---|---|---|
| Q1 | find: filter, project, sort, limit | 13 diesel specs with highway MPG ≥30; top 8 displayed. V091 (Nissan) is highest at 50 MPG. |
| Q2 | Count | 80 specifications have known historical price ≤$10,000 and city MPG ≥25. Excludes unknown prices, so this is not a market-share measure. |
| Q3 | Embedded engine fields | V130 has 288 HP and eight cylinders; historical price is unknown, preserved as null. |
| Q4 | $lookup and group | Toyota has the most represented specs (32), followed by Nissan (18); count measures dataset coverage, not sales. |
| Q5 | One-to-many $lookup | V001 has two fictional events; demonstrates how to attach service history without flattening arrays. |

The results are limited by historical sample coverage, missing original data and the synthetic maintenance extension. No business prediction, real maintenance conclusion or current pricing is supported.

AI disclosure: ChatGPT assisted with completing documentation, reproducible data preparation, MongoDB queries, live Atlas execution and validation. The submitting student should verify and explain each query and result.
