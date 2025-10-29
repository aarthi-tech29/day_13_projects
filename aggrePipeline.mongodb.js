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
use("blogDB");

db.createCollection("posts");

db.getCollectionNames();


// Insert

db.posts.insertMany([
  { author: "Arjun", tags: ["tech", "ai"], views: 120 },
  { author: "Priya", tags: ["travel", "food"], views: 200 },
  { author: "Arjun", tags: ["tech", "ml"], views: 180 },
  { author: "Sarah", tags: ["health", "wellness"], views: 90 },
  { author: "Priya", tags: ["travel"], views: 300 },
  { author: "Arjun", tags: ["coding"], views: 100 }
]);

db.posts.find().pretty();

// Aggregation Pipeline

db.posts.aggregate([
  // Stage 1: Group by author and sum views
  { 
    $group: { 
      _id: "$author", 
      total_views: { $sum: "$views" } 
    } 
  },

  // Stage 2: Sort by total_views descending
  { 
    $sort: { 
      total_views: -1 
    } 
  }
]);

