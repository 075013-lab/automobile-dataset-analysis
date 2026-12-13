# Automobile Management Database | MongoDB Basics & Data Preparation

## Project Overview

This project focuses on designing and implementing an Automobile Management Database using **MongoDB**. It demonstrates fundamental NoSQL database concepts, data organization, synthetic data generation, relationships between collections, data cleaning, validation, and MongoDB queries.

The project uses an automobile dataset downloaded from Kaggle as its foundation and extends it with synthetic data to demonstrate real-world database management concepts.

## Objectives

- Create and organize an automobile database using MongoDB.
- Import and manage automobile-related data.
- Generate synthetic records and document their generation rules.
- Identify entities, unique identifiers, and relationships between collections.
- Develop a data dictionary describing fields, data types, and valid values.
- Perform data cleaning and validation.
- Execute MongoDB queries using filters, projections, sorting, and aggregation.
- Demonstrate embedded and referenced document relationships.

## Technology Stack

- **Database:** MongoDB
- **Interface:** MongoDB Compass
- **Query Language:** MongoDB Query Language (MQL)
- **Dataset Source:** Kaggle
- **Data Format:** CSV / JSON

## Database Structure

**Database Name:** `AutomobileDB`

The database is organized into three collections:

| Collection | Description |
|---|---|
| `automobile_data` | Stores automobile specifications and vehicle information. |
| `manufacturers` | Stores automobile manufacturer details. |
| `service_records` | Stores vehicle servicing and maintenance information. |

## Dataset Information

The project uses an automobile dataset obtained from Kaggle.

The original dataset serves as the foundation for the project, while additional synthetic records are introduced to demonstrate database relationships and data management.

**Note:** Synthetic records are identified separately from original dataset records.

## Database Relationships

The project follows a reference-based document structure:

1. **Manufacturers to Automobiles:** One manufacturer can be associated with multiple vehicles.
2. **Automobiles to Service Records:** One vehicle can have multiple service records.

References are used to maintain relationships between collections and reduce unnecessary duplication.

## Data Preparation and Cleaning

The following data quality checks are included in the project:

- Identification and removal of duplicate records.
- Detection and treatment of missing values.
- Standardization of field names and data types.
- Identification of inconsistent categorical values.
- Validation of numerical ranges.
- Verification of document references and relationships.

Before-and-after record counts and cleaning observations are documented as part of the data preparation process.

## MongoDB Operations

The project demonstrates the following MongoDB operations:

- Database and collection creation.
- Document insertion.
- Data retrieval using `find()`.
- Filtering using query operators.
- Field selection using projections.
- Sorting and limiting records.
- Counting documents.
- Aggregation pipelines.
- Relationship-aware queries using references.

## Project Structure

```text
Automobile-Management-Database/
│
├── README.md
│
├── dataset/
│   └── automobile.csv
│
├── data/
│   ├── manufacturers.json
│   └── service_records.json
│
├── queries/
│   └── mongodb_queries.js
│
├── documentation/
│   ├── data_dictionary.md
│   ├── data_cleaning.md
│   └── relationships.md
│
└── screenshots/
    └── mongodb_compass.png
```

*This is the proposed repository structure. Add files as you create them.*

## How to Run the Project

1. Install MongoDB Community Server.
2. Install MongoDB Compass.
3. Connect to your local MongoDB instance.
4. Create a database named `AutomobileDB`.
5. Create the collections:
   - `automobile_data`
   - `manufacturers`
   - `service_records`
6. Import the original automobile dataset into `automobile_data`.
7. Insert the synthetic records into the respective collections.
8. Execute the MongoDB queries provided in the `queries` folder.

## Expected Learning Outcomes

- Understanding MongoDB databases, collections, and documents.
- Practical experience with NoSQL database design.
- Understanding embedded and referenced relationships.
- Learning data cleaning and validation techniques.
- Developing skills in MongoDB querying and aggregation.
- Applying database concepts to a real-world automobile domain.

## Academic Information

**Assignment:** Assignment 1 – MongoDB Basics & Data Preparation  
**Program:** PGDM – Big Data Analytics  
**Institution:** FORE School of Management

---

**Project Domain:** Automobile Management System

*This project is developed for academic learning and demonstration of MongoDB database management concepts.*