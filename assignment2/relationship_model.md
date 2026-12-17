# Relationship model
```mermaid
erDiagram
 CLINICS ||--o{ APPOINTMENTS : schedules
```
Each appointment has exactly one clinic; a clinic schedules many attempts. Department and site are stable shared clinic properties stored once in a referenced master; appointment status, time and waiting duration are visit-specific facts. The wait time is null when no-show. Use $lookup on clinic_id → clinics._id for the departmental analysis; validate all references.
```json
{
  "clinic": {
    "_id": "CL001",
    "department": "Dental",
    "site": "North Campus"
  },
  "appointment": {
    "appointment_id": "A001",
    "clinic_id": "CL001",
    "appointment_date": "2026-10-09",
    "booking_lead_days": 6,
    "slot": "Afternoon",
    "status": "Attended",
    "wait_min": 20,
    "_id": "A001"
  }
}
```
