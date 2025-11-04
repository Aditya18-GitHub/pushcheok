import mysql from "mysql2/promise"
import express from 'express'

//1 : to connect to mysql server
let db;

async function callDB() {
    db = await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Aditya@1800",
    database:"library"
});
}

console.log("mysql connected");

// db.query("create database king")
// console.log(await db.query("show databases"));

// await db.query(`create table student(
//         id int primary key,
//         name varchar(50),
//         email varchar(50) unique);`)

// console.log("tabel created");


// const user = await db.query(`insert into student(id,name,email)
//                 values
//                 (1,"aditya","aditya@gmail.com"),
//                 (2,"pankaj","pankaj@gmail.com"),
//                 (3,"sachin","sachin@gmail.com"),
//                 (4,"nilesh","nilesh@gmail.com");
//     `);

// const [user] = await db.query(`select * from student`);
// console.log("data inserted",user);

// const [data] = await db.query(`select * from student where name="aditya"`);
// console.log("data inserted",data[0]);



// const [row] = await db.query(`
//   UPDATE student
//   SET name = "virat"
//   WHERE name = "ms"
// `);

// console.log("data updated", row);

// const [row] = await db.query(`
//   UPDATE student
//   SET name = ?
//   WHERE name = ?;
// `, ["ms", "pankaj"]);

// console.log("data updated", row);


// await db.q8ery(`delete from student where name="sachin"`)
// console.log("deleted");

// const server = express();
// const port = 8000;


// server.get("/user",async(req,res)=>{
//     try{
//         let [data] = await db.query(`select * from student`);
//         res.json(data)

//     }catch(error){
//         console.log(error);
//         res.json({
//             message:"users is not found"
//         })
//     }     
// })


server.listen(port,()=>{
    callDB();
    console.log("server is started");
})




