
const { response } = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://saniya:saniya123@cluster0.azkfdts.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);
const express= require('express')
const { request } = require('http')
const app=express()
app.use(express.json())
app.post("/professor",async (request,response)=>{
    const {name, email,age,salary,dept,phone}=request.body;
     const database=client.db("college")
 const profCollection=database.collection("professors")
 await profCollection
 .insertOne({
    name:"kavya",
    email:"kavya@gmail.com",
    age:40,
    salary:50000,
    dept:"CSE",
    phone:9106951234
 })
 .then(()=>{
    console.log("Executed");
     return response.send("Added");
 })
 .catch((error)=>{
    console.log(error);
 });
});
app.listen(3000,(request,response)=>{
    console.log("Server started")
});
// async function addProfessor() {
//  const database=client.db("college")
//  const profCollection=database.collection("professors")
//  await profCollection
//  .insertOne({
//     name:"kavya",
//     email:"kavya@gmail.com",
//     age:40,
//     salary:50000,
//     dept:"CSE",
//     phone:9106951234
//  })
//  .then(()=>{
//         console.log("Executed");
//     })
//     .catch((error)=>{
//         console.log(error)
//     })
// }
// addProfessor()

// async function professorlist() {
//   try {
//     // Connect to MongoDB
//     await client.connect();
//     console.log(" Connected to MongoDB");

//     // Select database and collection
//     const database = client.db("college");
//     const profCollection = database.collection("professors");

//     // Query: salary > 10000 AND age < 30
//     const data = await profCollection.find({
//       $and: [
//         { salary: { $gt: 10000 } },
//         { age: { $lt: 30 } }
//       ]
//     }).toArray();

//     console.log("Query successful. Found:", data.length, "records");
//     console.log(data);
//   } catch (error) {
//     console.error("Error occurred:", error);
//   } finally {
//     // Always close connection
//     await client.close();
//     console.log("MongoDB connection closed");
//   }
// }

// professorlist();
// async function updateProfessor(){
//     const database=client.db("college");
//     const profCollection=database.collection("professors");
//     await profCollection.updateOne(
//         {name:"saniya"},
//         {
//             $set:{salary:"60000"},
//         }
//     );
// }
// updateProfessor();
// async function deleteProfessor(){
//     const database=client.db("college");
//     const profCollection=database.collection("professors");
//     await profCollection.deleteOne(
//         {name:"kavya"},
//     );
// }
// deleteProfessor();