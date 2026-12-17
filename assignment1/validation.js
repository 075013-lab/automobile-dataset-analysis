const autoDb=db.getSiblingDB('bdma_075013_auto');
const checks={
  "V_count": [
    {
      "$count": "vehicle_specs"
    }
  ],
  "V_orphan_manufacturer": [
    {
      "$lookup": {
        "from": "manufacturers",
        "localField": "manufacturer_id",
        "foreignField": "_id",
        "as": "maker"
      }
    },
    {
      "$match": {
        "maker": {
          "$size": 0
        }
      }
    },
    {
      "$count": "orphan"
    }
  ],
  "V_duplicate": [
    {
      "$group": {
        "_id": "$source_row",
        "count": {
          "$sum": 1
        }
      }
    },
    {
      "$match": {
        "count": {
          "$gt": 1
        }
      }
    }
  ],
  "V_range": [
    {
      "$match": {
        "$or": [
          {
            "symboling": {
              "$lt": -3
            }
          },
          {
            "symboling": {
              "$gt": 3
            }
          },
          {
            "city_mpg": {
              "$lte": 0
            }
          },
          {
            "highway_mpg": {
              "$lte": 0
            }
          },
          {
            "price_usd": {
              "$lte": 0
            }
          },
          {
            "manufacturer_id": null
          },
          {
            "dimensions.wheel_base_in": {
              "$lte": 0
            }
          },
          {
            "dimensions.length_in": {
              "$lte": 0
            }
          },
          {
            "dimensions.width_in": {
              "$lte": 0
            }
          },
          {
            "dimensions.height_in": {
              "$lte": 0
            }
          },
          {
            "dimensions.curb_weight_lb": {
              "$lte": 0
            }
          },
          {
            "engine.size_cuin": {
              "$lte": 0
            }
          },
          {
            "fuel_type": {
              "$nin": [
                "gas",
                "diesel"
              ]
            }
          },
          {
            "body_style": {
              "$nin": [
                "convertible",
                "hardtop",
                "hatchback",
                "sedan",
                "wagon"
              ]
            }
          }
        ]
      }
    },
    {
      "$count": "exceptions"
    }
  ],
  "V_missing": [
    {
      "$group": {
        "_id": null,
        "normalized_losses": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$normalized_losses",
                  null
                ]
              },
              1,
              0
            ]
          }
        },
        "price": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$price_usd",
                  null
                ]
              },
              1,
              0
            ]
          }
        },
        "doors": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$doors",
                  null
                ]
              },
              1,
              0
            ]
          }
        },
        "bore": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$engine.bore_in",
                  null
                ]
              },
              1,
              0
            ]
          }
        },
        "stroke": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$engine.stroke_in",
                  null
                ]
              },
              1,
              0
            ]
          }
        },
        "horsepower": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$engine.horsepower",
                  null
                ]
              },
              1,
              0
            ]
          }
        },
        "peak_rpm": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  "$engine.peak_rpm",
                  null
                ]
              },
              1,
              0
            ]
          }
        }
      }
    }
  ],
  "V_service_reconcile": [
    {
      "$lookup": {
        "from": "service_records",
        "localField": "_id",
        "foreignField": "vehicle_id",
        "as": "s"
      }
    },
    {
      "$group": {
        "_id": null,
        "total_linked_events": {
          "$sum": {
            "$size": "$s"
          }
        },
        "specs_with_service": {
          "$sum": {
            "$cond": [
              {
                "$gt": [
                  {
                    "$size": "$s"
                  },
                  0
                ]
              },
              1,
              0
            ]
          }
        }
      }
    }
  ]
};
const output=autoDb.automobile_data.aggregate([{$facet:checks}]).toArray()[0];
printjson(output);
const svc=autoDb.service_records.aggregate([
  {
    "$lookup": {
      "from": "automobile_data",
      "localField": "vehicle_id",
      "foreignField": "_id",
      "as": "vehicle"
    }
  },
  {
    "$group": {
      "_id": null,
      "event_count": {
        "$sum": 1
      },
      "orphan_events": {
        "$sum": {
          "$cond": [
            {
              "$eq": [
                {
                  "$size": "$vehicle"
                },
                0
              ]
            },
            1,
            0
          ]
        }
      },
      "invalid_events": {
        "$sum": {
          "$cond": [
            {
              "$or": [
                {
                  "$eq": [
                    "$synthetic",
                    false
                  ]
                },
                {
                  "$lt": [
                    "$charges_inr",
                    0
                  ]
                },
                {
                  "$lt": [
                    "$duration_min",
                    1
                  ]
                }
              ]
            },
            1,
            0
          ]
        }
      }
    }
  }
]).toArray()[0];printjson(svc);
for(const [name,expected] of Object.entries({automobile_data:205,manufacturers:22,service_records:129})){
 const actual=autoDb.getCollection(name).countDocuments({});printjson({name,actual,expected});if(actual!==expected)throw Error('Count mismatch');
}
if(output.V_duplicate.length||output.V_orphan_manufacturer.length||output.V_range.length||svc.orphan_events||svc.invalid_events||output.V_service_reconcile[0].total_linked_events!==129)throw Error('Validation failure');
