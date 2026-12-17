# Cleaning, scope and validation
| Check | Original | Action | Final |
|---|---:|---|---:|
| Source rows | 205 | Keep historical specifications | 205 |
| Exact full-row duplicates | 0 | None removed; distinct specs can look similar | 0 |
| Numeric/type markers | All CSV columns represented as strings at ingestion | Convert measurement and price to numbers; parse number words for doors/cylinders | Consistent numeric values or explicit null |
| Original normalized-losses missing | 41 | '?' → null, no fabricated loss | 41 null |
| Price missing | 4 | '?' → null, exclude from price comparisons | 4 null |
| Doors missing | 2 | '?' → null | 2 null |
| Bore / stroke missing | 4 each | '?' → null | 4 each |
| Horsepower / peak RPM missing | 2 each | '?' → null | 2 each |
| Brand spelling variants | 3 alfa-romero, 11 peugot | Normalize references to alfa-romeo, peugeot; retain source_make | 14 standardized references |
| Invalid core range/category | 0 | No outlier deletion | 0 |
| Orphan manufacturer references | not applicable in flat CSV | derive canonical manufacturer master; $lookup validation | 0 |
| Synthetic service event references | not in source | deterministic examples; separate synthetic flag | 129 events, 0 orphans |
| Record counts | 205 specs | 205 - 0 duplicates - 0 invalid | 205; 22 manufacturer records; 129 synthetic events |

Original missing-value cells total 59 across 7 fields (overlap possible). Keeping null avoids pretending data was observed; 201 known prices. Live Atlas validation confirms all missing counts above, no duplicate source row IDs, no core range exceptions, zero missing manufacturer matches, and 129 service events linked across 103 specs. Distinct historical prices should not be confused with current market value. Service generation: every second spec gets one event; every fourth selected spec gets a second event. Predetermined service types, dates, costs, duration vary by index. Synthetic examples are separate from original observations and should never appear as real repair evidence. See JSON audit and live query output.
