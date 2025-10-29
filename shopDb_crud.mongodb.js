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
use("shopDB");

db.createCollection("products");

db.getCollectionNames();



// //Create

db.products.insertOne({
  name: "Pen",
  price: 25,
  category: "Stationery"
});

db.products.insertMany([
  { name: "Notebook", price: 80, category: "Stationery" },
  { name: "Headphones", price: 1500, category: "Electronics" },
  { name: "Water Bottle", price: 120, category: "Accessories" }
]);

//Read

db.products.find().pretty();

// Find
db.products.find({ price: { $gt: 50 } });

//Update

db.products.updateOne(
  { name: "Pen" },              
  { $set: { price: 30 } }       
);

db.products.find().pretty();

// Delete
db.products.deleteOne({ name: "Notebook" });

db.products.find().pretty();





