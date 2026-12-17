# Relationship model and sample documents
```mermaid
erDiagram
 MANUFACTURERS ||--o{ AUTOMOBILE_DATA : describes
 AUTOMOBILE_DATA ||--o{ SERVICE_RECORDS : simulated_events
 AUTOMOBILE_DATA ||--|| ENGINE : embeds
 AUTOMOBILE_DATA ||--|| DIMENSIONS : embeds
```
| Relationship | Type | Reason |
|---|---|---|
| manufacturers._id → automobile_data.manufacturer_id | 1:M reference | Canonical make shared by many specs; avoid repeated label variants. |
| automobile_data._id → service_records.vehicle_id | 1:M reference | Maintenance examples are a potentially growing series, kept separately. |
| automobile_data.engine, dimensions | embedded objects | Each specification owns exactly one engine and measurement set; retrieve in one document and query dot paths. |

Sample retained and derived documents:
```json
{
  "automobile_data": {
    "_id": "V001",
    "source_row": 1,
    "manufacturer_id": "alfa-romeo",
    "source_make": "alfa-romero",
    "symboling": 3,
    "normalized_losses": null,
    "fuel_type": "gas",
    "aspiration": "std",
    "doors": 2,
    "body_style": "convertible",
    "drive_wheels": "rwd",
    "dimensions": {
      "wheel_base_in": 88.6,
      "length_in": 168.8,
      "width_in": 64.1,
      "height_in": 48.8,
      "curb_weight_lb": 2548
    },
    "engine": {
      "location": "front",
      "type": "dohc",
      "cylinders": 4,
      "size_cuin": 130,
      "fuel_system": "mpfi",
      "bore_in": 3.47,
      "stroke_in": 2.68,
      "compression_ratio": 9,
      "horsepower": 111,
      "peak_rpm": 5000
    },
    "city_mpg": 21,
    "highway_mpg": 27,
    "price_usd": 13495
  },
  "manufacturer": {
    "_id": "alfa-romeo",
    "manufacturer_name": "alfa-romeo",
    "source": "distinct cleaned make"
  },
  "service_records": [
    {
      "_id": "S001_1",
      "vehicle_id": "V001",
      "service_date": "2026-08-01",
      "service_type": "Inspection",
      "charges_inr": 800,
      "duration_min": 30,
      "synthetic": true
    },
    {
      "_id": "S001_2",
      "vehicle_id": "V001",
      "service_date": "2026-08-08",
      "service_type": "Oil Change",
      "charges_inr": 899,
      "duration_min": 41,
      "synthetic": true
    }
  ]
}
```
The service examples are fictional and not real service history. A source row ID maps to a specification rather than a unique physical vehicle.
