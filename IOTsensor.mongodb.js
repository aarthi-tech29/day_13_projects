/* global use, db */
// MongoDB Playground
// To disable this template go to Settings | MongoDB | Use Default Template For Playground.
// Make sure you are connected to enable completions and to be able to run a playground.
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.
// The result of the last command run in a playground is shown on the results panel.
// By default the first 20 documents will be returned with a cursor.
// Use 'console.log()' to print to the debug output.
// For more documentation on playgrounds please refer to
// https://www.mongodb.com/docs/mongodb-vscode/playgrounds/

// Select the database to use.
use ("iot_sensor_db");
db.createCollection("sensor_readings");
db.getCollectionNames();

// Insert the data
// ISODate() keeps time in standard format

db.sensor_readings.insertMany([
  {
    device_id: "Sensor_1",
    timestamp: ISODate("2025-10-28T08:05:00Z"),
    temperature: 28.5,
    humidity: 65,
    pressure: 1012
  },
  {
    device_id: "Sensor_1",
    timestamp: ISODate("2025-10-28T08:35:00Z"),
    temperature: 29.1,
    humidity: 64,
    pressure: 1011
  },
  {
    device_id: "Sensor_1",
    timestamp: ISODate("2025-10-28T09:10:00Z"),
    temperature: 30.0,
    humidity: 63,
    pressure: 1010
  },
  {
    device_id: "Sensor_1",
    timestamp: ISODate("2025-10-28T09:40:00Z"),
    temperature: 30.5,
    humidity: 62,
    pressure: 1010
  },
  {
    device_id: "Sensor_1",
    timestamp: ISODate("2025-10-28T10:15:00Z"),
    temperature: 31.2,
    humidity: 60,
    pressure: 1009
  }
]);

db.sensor_readings.find().pretty();

// Find Average Temperature per Hour

db.sensor_readings.aggregate([
  {
    $group: {
      _id: { $dateToString: { format: "%Y-%m-%d %H:00", date: "$timestamp" } },
      avg_temperature: { $avg: "$temperature" },
      total_readings: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
]);

// $group - Groups data together by a field of hour
// _id - group all readings having same hour
// $dateToString - Converts timestamp - readable hour format like "2025-10-28 09:00"
// $avg - Calculates average temperature for that hour
// $sum: 1 - Counts how many readings were in that hour
// $sort - Sorts in ascending order by time
// “Between 8:00–9:00, avg temperature = 28.8°C”
// “Between 9:00–10:00, avg temperature = 30.25°C”

// Find Min and Max Temperature for a Specific Day

db.sensor_readings.aggregate([
  {
    $match: {
      timestamp: {
        $gte: ISODate("2025-10-28T00:00:00Z"),
        $lt: ISODate("2025-10-29T00:00:00Z")
      }
    }
  },
  {
    $group: {
      _id: "2025-10-28",
      min_temperature: { $min: "$temperature" },
      max_temperature: { $max: "$temperature" },
      avg_humidity: { $avg: "$humidity" }
    }
  }
]);

// $match - Filters readings from only October 28, 2025
// $gte - Greater than or equal to — start time - Include everything from this time onward
// $lt - Less than — end time - ending just before October 29, 2025, 00:00
// $group - Combines all readings of that day into one group

