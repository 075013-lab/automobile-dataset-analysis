// Run: mongosh "$MONGODB_URI" --file assignment2/queries.js
const clinicDb=db.getSiblingDB('bdma_075013_clinic');
const analysis={
  "P1_lead_time_no_show": [
    {
      "$match": {
        "appointment_date": {
          "$gte": "2026-10-01",
          "$lte": "2026-10-31"
        }
      }
    },
    {
      "$set": {
        "lead_band": {
          "$switch": {
            "branches": [
              {
                "case": {
                  "$lte": [
                    "$booking_lead_days",
                    2
                  ]
                },
                "then": "0-2 days"
              },
              {
                "case": {
                  "$lte": [
                    "$booking_lead_days",
                    7
                  ]
                },
                "then": "3-7 days"
              }
            ],
            "default": "8-14 days"
          }
        }
      }
    },
    {
      "$group": {
        "_id": "$lead_band",
        "appointments": {
          "$sum": 1
        },
        "no_shows": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$status",
                  "No-show"
                ]
              },
              1,
              0
            ]
          }
        }
      }
    },
    {
      "$set": {
        "no_show_pct": {
          "$round": [
            {
              "$multiply": [
                {
                  "$divide": [
                    "$no_shows",
                    "$appointments"
                  ]
                },
                100
              ]
            },
            2
          ]
        },
        "eligible": {
          "$gte": [
            "$appointments",
            30
          ]
        }
      }
    },
    {
      "$sort": {
        "eligible": -1,
        "no_show_pct": -1,
        "appointments": -1,
        "_id": 1
      }
    }
  ],
  "P2_department_wait": [
    {
      "$match": {
        "appointment_date": {
          "$gte": "2026-10-01",
          "$lte": "2026-10-31"
        },
        "status": "Attended",
        "wait_min": {
          "$type": "number"
        }
      }
    },
    {
      "$lookup": {
        "from": "clinics",
        "localField": "clinic_id",
        "foreignField": "_id",
        "as": "clinic"
      }
    },
    {
      "$unwind": "$clinic"
    },
    {
      "$group": {
        "_id": "$clinic.department",
        "attended": {
          "$sum": 1
        },
        "over_15": {
          "$sum": {
            "$cond": [
              {
                "$gt": [
                  "$wait_min",
                  15
                ]
              },
              1,
              0
            ]
          }
        },
        "mean_wait_min": {
          "$avg": "$wait_min"
        }
      }
    },
    {
      "$set": {
        "long_wait_pct": {
          "$round": [
            {
              "$multiply": [
                100,
                {
                  "$divide": [
                    "$over_15",
                    "$attended"
                  ]
                }
              ]
            },
            2
          ]
        },
        "mean_wait_min": {
          "$round": [
            "$mean_wait_min",
            2
          ]
        },
        "eligible": {
          "$gte": [
            "$attended",
            30
          ]
        }
      }
    },
    {
      "$sort": {
        "eligible": -1,
        "long_wait_pct": -1,
        "attended": -1,
        "_id": 1
      }
    }
  ]
};
for(const [name,pipeline] of Object.entries(analysis)){print(name);printjson(clinicDb.appointments.aggregate(pipeline).toArray());}
