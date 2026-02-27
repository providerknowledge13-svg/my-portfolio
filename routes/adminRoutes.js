const router = require("express").Router();
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Register default admin if not exists
(async ()=>{
    const admin = await Admin.findOne({email:process.env.ADMIN_EMAIL});
    if(!admin){
        const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
        await Admin.create({email:process.env.ADMIN_EMAIL,password:hashed});
        console.log("Default Admin Created");
    }
})();

// Login
router.post("/login", async (req,res)=> {
    const admin = await Admin.findOne({email:req.body.email});
    if(!admin) return res.status(400).json("Invalid Email");

    const valid = await bcrypt.compare(req.body.password, admin.password);
    if(!valid) return res.status(400).json("Invalid Password");

    const token = jwt.sign({id:admin._id}, process.env.JWT_SECRET);
    res.json({ token });
});

module.exports = router;