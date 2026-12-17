# Revised query execution evidence

These commands and structured results were executed through MongoDB Atlas for database `bdma_075013_auto`. These are actual returned results, not a simulated UI screenshot. The original Compass screenshots are kept separately.

## Q1_diesel_economy
```js
db.automobile_data.aggregate([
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
])
```
```json
[
  {
    "_id": "V091",
    "manufacturer_id": "nissan",
    "body_style": "sedan",
    "city_mpg": 45,
    "highway_mpg": 50,
    "price_usd": 7099
  },
  {
    "_id": "V160",
    "manufacturer_id": "toyota",
    "body_style": "hatchback",
    "city_mpg": 38,
    "highway_mpg": 47,
    "price_usd": 7788
  },
  {
    "_id": "V183",
    "manufacturer_id": "volkswagen",
    "body_style": "sedan",
    "city_mpg": 37,
    "highway_mpg": 46,
    "price_usd": 7775
  },
  {
    "_id": "V185",
    "manufacturer_id": "volkswagen",
    "body_style": "sedan",
    "city_mpg": 37,
    "highway_mpg": 46,
    "price_usd": 7995
  },
  {
    "_id": "V064",
    "manufacturer_id": "mazda",
    "body_style": "sedan",
    "city_mpg": 36,
    "highway_mpg": 42,
    "price_usd": 10795
  },
  {
    "_id": "V188",
    "manufacturer_id": "volkswagen",
    "body_style": "sedan",
    "city_mpg": 37,
    "highway_mpg": 42,
    "price_usd": 9495
  },
  {
    "_id": "V067",
    "manufacturer_id": "mazda",
    "body_style": "sedan",
    "city_mpg": 31,
    "highway_mpg": 39,
    "price_usd": 18344
  },
  {
    "_id": "V193",
    "manufacturer_id": "volkswagen",
    "body_style": "sedan",
    "city_mpg": 33,
    "highway_mpg": 38,
    "price_usd": 13845
  }
]
```

## Q2_budget_count
```js
db.automobile_data.aggregate([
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
])
```
```json
[
  {
    "matching_specs": 80
  }
]
```

## Q3_embedded_engine
```js
db.automobile_data.aggregate([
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
])
```
```json
[
  {
    "_id": "V130",
    "manufacturer_id": "porsche",
    "engine": {
      "cylinders": 8,
      "horsepower": 288
    },
    "price_usd": null
  },
  {
    "_id": "V050",
    "manufacturer_id": "jaguar",
    "engine": {
      "cylinders": 12,
      "horsepower": 262
    },
    "price_usd": 36000
  },
  {
    "_id": "V127",
    "manufacturer_id": "porsche",
    "engine": {
      "cylinders": 6,
      "horsepower": 207
    },
    "price_usd": 32528
  },
  {
    "_id": "V128",
    "manufacturer_id": "porsche",
    "engine": {
      "cylinders": 6,
      "horsepower": 207
    },
    "price_usd": 34028
  },
  {
    "_id": "V129",
    "manufacturer_id": "porsche",
    "engine": {
      "cylinders": 6,
      "horsepower": 207
    },
    "price_usd": 37028
  }
]
```

## Q4_manufacturer_join
```js
db.automobile_data.aggregate([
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
])
```
```json
[
  {
    "_id": "toyota",
    "specs": 32
  },
  {
    "_id": "nissan",
    "specs": 18
  },
  {
    "_id": "mazda",
    "specs": 17
  },
  {
    "_id": "honda",
    "specs": 13
  },
  {
    "_id": "mitsubishi",
    "specs": 13
  },
  {
    "_id": "subaru",
    "specs": 12
  },
  {
    "_id": "volkswagen",
    "specs": 12
  },
  {
    "_id": "peugeot",
    "specs": 11
  }
]
```

## Q5_service_relationship
```js
db.automobile_data.aggregate([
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
])
```
```json
[
  {
    "_id": "V001",
    "manufacturer_id": "alfa-romeo",
    "services": [
      {
        "service_type": "Inspection",
        "charges_inr": 800
      },
      {
        "service_type": "Oil Change",
        "charges_inr": 899
      }
    ],
    "synthetic_service_count": 2
  },
  {
    "_id": "V009",
    "manufacturer_id": "audi",
    "services": [
      {
        "service_type": "Brake Check",
        "charges_inr": 1447
      },
      {
        "service_type": "Oil Change",
        "charges_inr": 1348
      }
    ],
    "synthetic_service_count": 2
  },
  {
    "_id": "V017",
    "manufacturer_id": "bmw",
    "services": [
      {
        "service_type": "Inspection",
        "charges_inr": 1995
      },
      {
        "service_type": "Brake Check",
        "charges_inr": 1896
      }
    ],
    "synthetic_service_count": 2
  },
  {
    "_id": "V025",
    "manufacturer_id": "dodge",
    "services": [
      {
        "service_type": "Inspection",
        "charges_inr": 2444
      },
      {
        "service_type": "Oil Change",
        "charges_inr": 2543
      }
    ],
    "synthetic_service_count": 2
  },
  {
    "_id": "V033",
    "manufacturer_id": "honda",
    "services": [
      {
        "service_type": "Oil Change",
        "charges_inr": 2992
      },
      {
        "service_type": "Brake Check",
        "charges_inr": 3091
      }
    ],
    "synthetic_service_count": 2
  }
]
```
