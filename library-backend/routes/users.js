const express = require("express")
const router = express.Router()
const db = require("../db")


// GET MEMBERS
router.get("/", (req,res)=>{

db.query("SELECT * FROM members",(err,result)=>{

if(err) throw err
res.json(result)

})

})


// ADD MEMBER
router.post("/",(req,res)=>{

const {member_id,name,email,phone} = req.body

db.query(

"INSERT INTO members(member_id,name,email,phone) VALUES (?,?,?,?)",

[member_id,name,email,phone],

(err,result)=>{

if(err) throw err
res.json({message:"Member added"})

})

})


module.exports = router