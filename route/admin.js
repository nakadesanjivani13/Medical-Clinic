var express = require("express");
var route = express.Router();
var exe = require("./../conection");

// Home page
route.get("/", async (req, res) => {

   let total = await exe("SELECT COUNT(*) as c FROM appointments");
   let pending = await exe("SELECT COUNT(*) as c FROM appointments WHERE status='pending'");
   let approved = await exe("SELECT COUNT(*) as c FROM appointments WHERE status='approved'");
   let completed = await exe("SELECT COUNT(*) as c FROM appointments WHERE status='completed'");
   let cancelled = await exe("SELECT COUNT(*) as c FROM appointments WHERE status='cancelled'");

   let data = await exe("SELECT * FROM appointments ORDER BY id DESC LIMIT 6");

   res.render("admin/index", {
      total: total[0].c,
      pending: pending[0].c,
      approved: approved[0].c,
      completed: completed[0].c,
      cancelled: cancelled[0].c,
      data: data
   });
});


route.post("/review",async function(req,res){
    var d = req.body;
    var sql = `INSERT INTO appointments 
        (name, mobile, age, gender, issue, appointment_date, time_slot, status)
        VALUES ('${d.name}', '${d.mobile}', '${d.age}', '${d.gender}', '${d.issue}', '${d.appointment_date}', '${d.time_slot}', 'pending')`;
    await exe(sql);
    res.redirect("/contact");
})
 
route.get("/appointments",async function(req,res){
    var sql = `SELECT * FROM appointments`
    var data = await exe(sql);
    var obj = {"data":data}
    res.render("admin/appointments.ejs",obj);
})

route.get("/delete/:id",async function(req,res){
    var id = req.params.id;
    var sql = `DELETE  FROM appointments WHERE id ='${id}'`;
    var data = await exe(sql)
    res.redirect("/admin/appointments");
})

// Approve appointment
route.get("/approve/:id", async (req,res)=>{
    var id = req.params.id;
    await exe(`UPDATE appointments SET status='approved' WHERE id='${id}'`);
    res.redirect("/admin/appointments");
});

// Cancel appointment
route.get("/cancel/:id", async (req,res)=>{
    var id = req.params.id;
    await exe(`UPDATE appointments SET status='cancelled' WHERE id='${id}'`);
    res.redirect("/admin/appointments");
});

// Complete appointment
route.get("/complete/:id", async (req,res)=>{
    var id = req.params.id;
    await exe(`UPDATE appointments SET status='completed' WHERE id='${id}'`);
    res.redirect("/admin/appointments");
});

route.get("/doctors",async function (req, res) {
    var sql = `SELECT * FROM doctors `;
    var data = await exe(sql);
    var obj = {"doctors_info":data}
    res.render("admin/doctors.ejs",obj);
});

route.post("/add_doctors",async function(req,res){
    var d = req.body;
    if(req.files){
        var filename = Date.now()+req.files.image.name;
        req.files.image.mv("public/"+filename);
    }
    var sql = `INSERT INTO doctors(doctor_name,position,specialization,experience,qualification,image)
                VALUES('${d.doctor_name}','${d.position}','${d.specialization}','${d.experience}','${d.qualification}','${filename}')`;
    var data = await exe(sql);

    res.redirect("/admin/doctors") ;
});

route.get("/doctor_delete/:id",async function(req,res){
 var id = req.params.id;
 var sql = `DELETE FROM doctors WHERE doctor_id = '${id}'`;
 var data = await exe(sql)
 res.redirect("/admin/doctors")
});

route.get("/doctor_edit/:id",async function(req,res){
    var id = req.params.id;
    var sql = `SELECT * FROM doctors WHERE doctor_id ='${id}'`;
    var data = await exe(sql)
    var obj = {"view_doctors":data}
    res.render("admin/doctor_edit",obj)
});

route.post("/update_doctors",async function(req,res){
    var d = req.body;
    if(req.files){
        var filename = Date.now()+req.files.image.name;
        req.files.image.mv("public/"+filename);
        var sql = `UPDATE doctors SET image ='${filename}' WHERE doctor_id = '${d.doctor_id}'`;
        var data = await exe(sql)
    }
    var sql1 = `UPDATE doctors SET
    doctor_name = '${d.doctor_name}',
    position = '${d.position}',
    specialization = '${d.specialization}',
    experience = '${d.experience}',
     = '${d.qualification}'
    WHERE doctor_id = '${d.doctor_id}'`;
    var data = await exe(sql1);
    res.redirect("/admin/doctors")
})

route.post("/user/add_department",async function(req,res){
    var d = req.body;
    if(req.files){
        var filename = Date.now()+req.files.dept_image.name;
        req.files.dept_image.mv("public/"+filename);
    }
    var sql = `INSERT INTO departments(dept_name,dept_description,dept_image)
                VALUES('${d.dept_name}','${d.dept_description}','${filename}')`;
    var data = await exe(sql);

    res.redirect("/admin/departments") ;
})

route.get("/departments",async function (req, res) {
    var sql = `SELECT * FROM departments `;
    var data = await exe(sql);
    var obj = {"dept_info":data}
    res.render("admin/departments.ejs",obj);
});

route.get("/dept_delete/:id",async function(req,res){
 var id = req.params.id;
 var sql = `DELETE FROM departments WHERE dept_id = '${id}'`;
 var data = await exe(sql)
 res.redirect("/admin/departments")
});

route.get("/dept_edit/:id",async function(req,res){
    var id = req.params.id;
    var sql = `SELECT * FROM departments`;
    var data = await exe(sql)
    var obj = {"view_dept":data}
    res.render("admin/dept_edit",obj)
});

route.post("/update_department",async function(req,res){
    var d = req.body;
    if(req.files){
        var filename = Date.now()+req.files.dept_image.name;
        req.files.dept_image.mv("public/"+filename);
        var sql = `UPDATE departments SET dept_image ='${filename}' WHERE dept_id = '${d.dept_id}'`;
        var data = await exe(sql)
    }
    var sql1 = `UPDATE departments SET
    dept_name = '${d.dept_name}',
    dept_description = '${d.dept_description}'
    WHERE dept_id = '${d.dept_id}'`;
    var data = await exe(sql1);
    res.redirect("/admin/departments")
})

route.get("/contact_us",async function (req, res) {
    var sql = `SELECT * FROM contact_us `;
    var data = await exe(sql);
    var obj = {"contact_info":data}
    res.render("admin/contact_us.ejs",obj);
});

route.post("/update_contact", async function(req,res){
    var d = req.body;

    let check = await exe("SELECT * FROM contact_us WHERE info_id=1");

    if(check.length == 0){
        await exe(`
            INSERT INTO contact_us(info_id, info_mobile, info_email,address, facebook, youtube, linkedin)
            VALUES(1, '${d.info_mobile}', '${d.info_email}','${d.address}', '${d.facebook}', '${d.youtube}', '${d.linkedin}')
        `);
    } else {
        await exe(`
            UPDATE contact_us SET 
                info_mobile='${d.info_mobile}', 
                info_email='${d.info_email}', 
                address ='${d.address}',
                facebook='${d.facebook}', 
                youtube='${d.youtube}', 
                linkedin='${d.linkedin}'
            WHERE info_id=1
        `);
    }

    res.redirect("/admin/contact_us");
});



route.get("/pending",async function (req, res) {
    let sql = `SELECT * FROM appointments WHERE status='pending'`;
   let data = await exe(sql);
   res.render("admin/pending", { data });
});

route.get("/approve",async function (req, res) {
    let sql = `SELECT * FROM appointments WHERE status='approved'`;
   let data = await exe(sql);
   res.render("admin/approve", { data });
});

route.get("/complete",async function (req, res) {
    let sql = `SELECT * FROM appointments WHERE status='completed'`;
   let data = await exe(sql);
   res.render("admin/complete", { data });
});

route.get("/Cancelled", async function (req, res) {
   let sql = `SELECT * FROM appointments WHERE status='Cancelled'`;
   let data = await exe(sql);
   res.render("admin/Cancelled", { data });
});


module.exports = route;