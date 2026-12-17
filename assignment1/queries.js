// From repo root: mongosh "$MONGODB_URI" --file assignment1/queries.js
const autoDb=db.getSiblingDB('bdma_075013_auto'), specs=autoDb.automobile_data;
print('Q1: economical diesel specification list (find)');printjson(specs.find({fuel_type:'diesel',highway_mpg:{$gte:30}},{_id:1,manufacturer_id:1,body_style:1,city_mpg:1,highway_mpg:1,price_usd:1}).sort({highway_mpg:-1,_id:1}).limit(8).toArray());
print('Q2: count affordable economical specs');printjson(specs.countDocuments({price_usd:{$type:'number',$lte:10000},city_mpg:{$gte:25}}));
const queryMap={
  "Q1_diesel_economy": [
    {
      "$match": {
        "fuel_type": "diesel",
        "highway_mpg": {
          "$gte": 30
        }
      }
    },
    {
      "$sort": {
        "highway_mpg": -1,
        "_id": 1
      }
    },
    {
      "$project": {
        "_id": 1,
        "manufacturer_id": 1,
        "body_style": 1,
        "city_mpg": 1,
        "highway_mpg": 1,
        "price_usd": 1
      }
    },
    {
      "$limit": 8
    }
  ],
  "Q2_budget_count": [
    {
      "$match": {
        "price_usd": {
          "$type": "number",
          "$lte": 10000
        },
        "city_mpg": {
          "$gte": 25
        }
      }
    },
    {
      "$count": "matching_specs"
    }
  ],
  "Q3_embedded_engine": [
    {
      "$match": {
        "engine.horsepower": {
          "$gte": 120
        },
        "engine.cylinders": {
          "$gte": 6
        }
      }
    },
    {
      "$sort": {
        "engine.horsepower": -1,
        "_id": 1
      }
    },
    {
      "$project": {
        "manufacturer_id": 1,
        "engine.horsepower": 1,
        "engine.cylinders": 1,
        "price_usd": 1
      }
    },
    {
      "$limit": 5
    }
  ],
  "Q4_manufacturer_join": [
    {
      "$lookup": {
        "from": "manufacturers",
        "localField": "manufacturer_id",
        "foreignField": "_id",
        "as": "maker"
      }
    },
    {
      "$unwind": "$maker"
    },
    {
      "$group": {
        "_id": "$maker.manufacturer_name",
        "specs": {
          "$sum": 1
        }
      }
    },
    {
      "$sort": {
        "specs": -1,
        "_id": 1
      }
    },
    {
      "$limit": 8
    }
  ],
  "Q5_service_relationship": [
    {
      "$lookup": {
        "from": "service_records",
        "localField": "_id",
        "foreignField": "vehicle_id",
        "as": "services"
      }
    },
    {
      "$set": {
        "synthetic_service_count": {
          "$size": "$services"
        }
      }
    },
    {
      "$match": {
        "synthetic_service_count": {
          "$gt": 0
        }
      }
    },
    {
      "$sort": {
        "synthetic_service_count": -1,
        "_id": 1
      }
    },
    {
      "$project": {
        "manufacturer_id": 1,
        "synthetic_service_count": 1,
        "services.service_type": 1,
        "services.charges_inr": 1
      }
    },
    {
      "$limit": 5
    }
  ]
};
for(const [name,stages] of Object.entries(queryMap)){print(name);printjson(specs.aggregate(stages).toArray());}
