# Assignment 2 — Clinic Appointment Operations
**Arunabh Sulochan Karmakar | 075013 | FORE PGDM BDA**

## Dataset and objective
A completely synthetic outpatient scheduling scenario unrelated to the automobile dataset. One document is one scheduled appointment attempt; no real patient identities, symptoms, treatments or health records. Period is October 2026 (generated days 1–28). Four fictional clinic departments and 320 unique scheduled appointments plus one duplicate. The seeded generator uses a fixed xorshift state (338181622), lead-day range 0–14, slot selection, stylized no-show probability increasing by lead band and stylized waiting-time distribution by clinic. This is shareable educational data, not actual healthcare data. Data cleaning produces 316 validated attempts.

## Execute
From repository root, use Node.js and mongosh, with your local MONGODB_URI environment variable.
1. `node assignment2/prepare_data.js` — optional repeatable generation; inputs and cleaned JSON already included.
2. `mongosh "$MONGODB_URI" --file assignment2/load.js` — database bdma_075013_clinic (4 clinics, 316 attempts).
3. `mongosh "$MONGODB_URI" --file assignment2/validation.js`
4. `mongosh "$MONGODB_URI" --file assignment2/queries.js`
5. Compare [actual Atlas results](results/atlas_outputs.json).

## Deliverables
- [Data dictionary](data_dictionary.md)
- [Model and examples](relationship_model.md)
- [Quality checklist and cleaning log](cleaning_log.md)
- [Business problem framing](problem_statements.md)
- [Results, reconciliation and recommendations](business_analysis.md)

## Summary
P1: The 8–14 day lead-time band has highest no-show rate, 61/154 = 39.61%. Pilot reminders in that band first.
P2: General Medicine has the highest long-wait share: 39/60 attended = 65.00%, with mean wait 22.65 minutes. Review front-desk scheduling and capacity as hypotheses.
All eligible groups have at least 30 observations. Recommendations are educational hypotheses, not real staffing or clinical decisions. No-show visits are intentionally excluded from mean wait because waiting duration is not defined for an absent appointment.
AI disclosure: ChatGPT assisted with simulation design, validation, runnable analysis pipelines, Atlas execution and documentation. Student must understand and be able to explain the analysis.
