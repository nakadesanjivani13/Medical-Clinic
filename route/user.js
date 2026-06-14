var express = require("express");
var route = express.Router();
var exe = require("./../conection");

route.get("/",async function(req,res){
    var sql = `SELECT * FROM departments LIMIT 4`;
    var sql1 = `SELECT * FROM doctors LIMIT 3`;
     var data = await exe(sql);
    var data1 = await exe(sql1);
    var contact_us = await exe(`SELECT * FROM contact_us `)
    var obj = {"contact_us":contact_us, "departments":data ,"doctors":data1}
    res.render("user/index",obj);
});

route.get("/about",async function(req,res){
    var contact_us = await exe(`SELECT * FROM contact_us `)
    var obj = {"contact_us":contact_us}
    res.render("user/about.ejs",obj);
})

route.get("/departments",async function(req,res){
    var sql = `SELECT * FROM departments`;
    var contact_us = await exe(`SELECT * FROM contact_us `)
    var data = await exe(sql);
    var obj = {"departments":data,"contact_us":contact_us}
    res.render("user/departments.ejs",obj);
})

route.get("/doctors",async function(req,res){
    var sql = `SELECT * FROM doctors`;
    var contact_us = await exe(`SELECT * FROM contact_us `)
    var data = await exe(sql);
    var obj = {"doctors":data,"contact_us":contact_us}
    res.render("user/doctors.ejs",obj);
})

route.get("/contact",async function(req,res){
    var contact_us = await exe(`SELECT * FROM contact_us `)
    var obj = {"contact_us":contact_us}
    res.render("user/contact.ejs",obj);
})


module.exports = route ;