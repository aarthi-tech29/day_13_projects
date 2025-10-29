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
use ("user_profile_db");
db.createCollection("users");
db.getCollectionNames();

// Insert

db.users.insertMany([
  {
    name: "Advika",
    age: 25,
    gender: "Female",
    social_media: {
      instagram: "@advika25",
      linkedin: "linkedin.com/in/advika25"
    },
    interests: ["music", "travel", "reading"]
  },
  {
    name: "Arjun",
    age: 30,
    gender: "Male",
    skills: ["JavaScript", "Python", "MongoDB"],
    location: "New York",
    interests: ["coding", "gaming"]
  },
  {
    name: "Sarah",
    age: 28,
    gender: "Female",
    social_media: {
      twitter: "@cat_world"
    },
    interests: ["photography", "travel"]
  },
  {
    name: "Ramesh",
    age: 22,
    gender: "Male",
    skills: ["HTML", "CSS"],
    location: "London",
    interests: ["music", "sports"]
  },
  {
    name: "Akshara",
    age: 35,
    gender: "Female",
    skills: ["Python", "Data Analysis"],
    social_media: {
      linkedin: "linkedin.com/in/akshara-data"
    },
    interests: ["reading", "fitness"]
  }
]);

// View All User Data
db.users.find().pretty();

// Find Users Interested in "travel"

db.users.find({ interests: "travel" });

// Find Users Who Have a LinkedIn Profile
//check whether a field exists in a document.

db.users.find({ "social_media.linkedin": { $exists: true } });

// Find Users with Skill “Python”

db.users.find({ skills: "Python" });

// Find Users Who Live in “New York”
//$unwind — breaks every user's interests array into separate documents.
// { name: "Advika", interests: "music" }
// { name: "Advika", interests: "travel" }
// { name: "Advika", interests: "reading" }
// sort by descending 

db.users.aggregate([
  { $unwind: "$interests" },
  { $group: { _id: "$interests", total_users: { $sum: 1 } } },
  { $sort: { total_users: -1 } }
]);

// Find Average Age of All Users
// group by null

db.users.aggregate([
  { $group: { _id: null, average_age: { $avg: "$age" } } }
]);

// Find Users Who Have Both “Python” and “MongoDB” Skills
// $all - Checks that an array contains all listed values

db.users.find({ skills: { $all: ["Python", "MongoDB"] } });

// Find Users Having Instagram Account
db.users.find({ "social_media.instagram": { $exists: true } });



