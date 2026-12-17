# Data dictionary
Dates intentionally date-only ISO strings, not timestamps. All fields present; missing time valid only when no-show.
| Field | Type | Meaning / unit | Allowed values | Missing? |
|---|---|---|---|---|
| clinics._id | string | Fictional clinic identifier | CL001–CL004 unique | No |
| clinics.department | string | Service type | Dental, General Medicine, Physiotherapy, Eye Care | No |
| clinics.site | string | Fictional site | North Campus, South Campus | No |
| appointments._id | string | MongoDB primary key | equals appointment_id | No |
| appointments.appointment_id | string | Appointment attempt ID | A001–A320 unique after cleaning | No |
| appointments.clinic_id | string | Clinic reference | exists in clinics._id | No |
| appointments.appointment_date | ISO string | Calendar day | 1–31 Oct 2026 | No |
| appointments.booking_lead_days | integer | Number of days between scheduling and appointment | 0–14 | No |
| appointments.slot | string | Scheduled daypart | Morning, Afternoon, Evening | No |
| appointments.status | string | Terminal outcome | Attended, No-show | No |
| appointments.wait_min | integer or null | Wait after arrival to service, minutes | 0–50 attended; null no-show | Conditional |

Lead band is derived in the query (0–2, 3–7, 8–14 calendar days). No-show rate uses scheduled attempts; long wait proportion uses attended appointments only.
