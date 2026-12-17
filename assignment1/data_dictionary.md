# Data dictionary

**Historical source:** one record = one vehicle specification from 1985 (source row ordinal preserved). All fields are required to exist; null is allowed only where stated. IDs are synthetic and not VINs. Units reflect common dataset conventions; vehicle prices are historical nominal USD and not converted to INR.
| Field | Type | Definition / units | Allowed values / missing |
|---|---|---|---|
| automobile_data._id | string | Generated specification ID | V001–V205 unique |
| source_row | integer | 1-based original CSV row (excluding header) | 1–205 unique |
| manufacturer_id | string | Canonical manufacturer reference | Must exist in manufacturers |
| source_make | string | Original normalized label | non-empty; preserves original spelling |
| symboling | integer | Insurance risk index | -3 to +3 |
| normalized_losses | number or null | Source normalized insurance loss measure | positive if known; null valid |
| fuel_type | string | Fuel | gas, diesel |
| aspiration | string | Intake | std, turbo |
| doors | integer or null | Number of doors | 2, 4; null valid |
| body_style | string | Vehicle design | convertible, hardtop, hatchback, sedan, wagon |
| drive_wheels | string | Driven wheels | 4wd, fwd, rwd |
| dimensions | object | Embedded measurements | required |
| dimensions.wheel_base_in | number | Wheelbase, inches | positive |
| dimensions.length_in | number | Length, inches | positive |
| dimensions.width_in | number | Width, inches | positive |
| dimensions.height_in | number | Height, inches | positive |
| dimensions.curb_weight_lb | number | Curb weight, pounds | positive |
| engine | object | Embedded technical specifications | required |
| engine.location | string | Engine position | front, rear |
| engine.type | string | Engine design | dohc,dohcv,l,ohc,ohcf,ohcv,rotor |
| engine.cylinders | integer | Cylinder count | 2,3,4,5,6,8,12 |
| engine.size_cuin | number | Displacement, cubic inches | positive |
| engine.fuel_system | string | Fuel system | 1bbl,2bbl,4bbl,idi,mfi,mpfi,spdi,spfi |
| engine.bore_in | number or null | Bore, inches | positive; null valid |
| engine.stroke_in | number or null | Stroke, inches | positive; null valid |
| engine.compression_ratio | number | Ratio | positive |
| engine.horsepower | number or null | Horsepower | positive; null valid |
| engine.peak_rpm | number or null | Peak speed, rpm | positive; null valid |
| city_mpg | number | City fuel economy, miles per US gallon | positive |
| highway_mpg | number | Highway economy, miles per US gallon | positive |
| price_usd | number or null | Historical nominal USD | positive; null valid |
| manufacturers._id | string | Canonical make key | 22 distinct non-empty labels |
| manufacturers.manufacturer_name | string | Canonical label | equals _id |
| manufacturers.source | string | Derivation description | distinct cleaned make |
| service_records._id | string | Example event key | S###_1 or S###_2 unique |
| service_records.vehicle_id | string | Reference to specification | exists in automobile_data |
| service_records.service_date | string | Fictional date (ISO date-only) | Aug 1–28, 2026 |
| service_records.service_type | string | Fictional category | Inspection, Oil Change, Brake Check |
| service_records.charges_inr | integer | Fictional service charge in INR | 800–4999 |
| service_records.duration_min | integer | Fictional duration in minutes | 30–120 |
| service_records.synthetic | boolean | Marks artificial event | true |

No event contains a real owner, VIN, plate or repair history.
