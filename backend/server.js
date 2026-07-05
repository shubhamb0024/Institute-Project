const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const session = require("express-session");

const app = express();

app.use(express.static("public",{
    index:false
}));

const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "institute"
    });

db.connect((err)=>{
    if(err)
        console.log("Can't connect");
    console.log("MySQL Connected Successfully");
});

app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173"
}));

app.post("/students",(req,res)=>{
    const {id,name} = req.body;
    db.query("insert into student values (?,?)",[id,name],(err)=>{
        if(err)
            return res.send(err);
        res.send("Inserted Successfully");
    })
});

app.get("/students",(req,res)=>{
    db.query("select * from student",(err,result)=>{
        if(err)
            return res.send(err);
        res.json(result);
    })
});

app.put("/student/:id",(req,res)=>{
    const id = req.params.id;
    const {name} = req.body;
    db.query("update student set name=? where id=?",[name,id],(err)=>{
        if(err)
            return res.send(err);
        res.send("Updated Successfully");
    })
});
app.delete("/students/:id",(req,res)=>{
    const id = req.params.id;
    db.query("delete from student where id =?",[id],(err)=>{
        if(err)
            return res.send(err);   
        res.send("Deleted Successfully");
    })
});

app.get('/',(req,res)=>{
    res.send("Ready");
});

app.listen(5000,()=>{
    console.log("Server listening at port 5000");
});
