const clinicDb=db.getSiblingDB('bdma_075013_clinic');
const integrity={
  "V_status": [
    {
      "$match": {
        "appointment_date": {
          "$gte": "2026-10-01",
          "$lte": "2026-10-31"
        }
      }
    },
    {
      "$group": {
        "_id": "$status",
        "n": {
          "$sum": 1
        }
      }
    },
    {
      "$sort": {
        "_id": 1
      }
    }
  ],
  "V_direct_long_wait": [
    {
      "$match": {
        "appointment_date": {
          "$gte": "2026-10-01",
          "$lte": "2026-10-31"
        },
        "status": "Attended",
        "wait_min": {
          "$gt": 15
        }
      }
    },
    {
      "$count": "over_15"
    }
  ],
  "V_count": [
    {
      "$count": "total"
    }
  ],
  "V_duplicate": [
    {
      "$group": {
        "_id": "$appointment_id",
        "n": {
          "$sum": 1
        }
      }
    },
    {
      "$match": {
        "n": {
          "$gt": 1
        }
      }
    }
  ],
  "V_orphan": [
    {
      "$lookup": {
        "from": "clinics",
        "localField": "clinic_id",
        "foreignField": "_id",
        "as": "clinic"
      }
    },
    {
      "$match": {
        "clinic": {
          "$size": 0
        }
      }
    },
    {
      "$count": "exceptions"
    }
  ],
  "V_invalid": [
    {
      "$match": {
        "$or": [
          {
            "clinic_id": null
          },
          {
            "slot": {
              "$nin": [
                "Morning",
                "Afternoon",
                "Evening"
              ]
            }
          },
          {
            "status": {
              "$nin": [
                "Attended",
                "No-show"
              ]
            }
          },
          {
            "appointment_date": {
              "$nin": [
                "2026-10-01",
                "2026-10-02",
                "2026-10-03",
                "2026-10-04",
                "2026-10-05",
                "2026-10-06",
                "2026-10-07",
                "2026-10-08",
                "2026-10-09",
                "2026-10-10",
                "2026-10-11",
                "2026-10-12",
                "2026-10-13",
                "2026-10-14",
                "2026-10-15",
                "2026-10-16",
                "2026-10-17",
                "2026-10-18",
                "2026-10-19",
                "2026-10-20",
                "2026-10-21",
                "2026-10-22",
                "2026-10-23",
                "2026-10-24",
                "2026-10-25",
                "2026-10-26",
                "2026-10-27",
                "2026-10-28",
                "2026-10-29",
                "2026-10-30",
                "2026-10-31"
              ]
            }
          },
          {
            "booking_lead_days": {
              "$not": {
                "$type": "number"
              }
            }
          },
          {
            "booking_lead_days": {
              "$lt": 0
            }
          },
          {
            "booking_lead_days": {
              "$gt": 14
            }
          },
          {
            "$and": [
              {
                "status": "Attended"
              },
              {
                "$or": [
                  {
                    "wait_min": {
                      "$not": {
                        "$type": "number"
                      }
                    }
                  },
                  {
                    "wait_min": {
                      "$lt": 0
                    }
                  },
                  {
                    "wait_min": {
                      "$gt": 50
                    }
                  }
                ]
              }
            ]
          },
          {
            "$and": [
              {
                "status": "No-show"
              },
              {
                "wait_min": {
                  "$ne": null
                }
              }
            ]
          }
        ]
      }
    },
    {
      "$count": "exceptions"
    }
  ]
};
const evidence=clinicDb.appointments.aggregate([{$facet:integrity}]).toArray()[0];printjson(evidence);
for(const [name,expected] of Object.entries({clinics:4,appointments:316})){const actual=clinicDb.getCollection(name).countDocuments({});printjson({name,actual,expected});if(actual!==expected)throw Error('Count mismatch');}
if(evidence.V_duplicate.length||evidence.V_orphan.length||evidence.V_invalid.length)throw Error('Validation failure');
