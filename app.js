
const express = require("express");
const bodyparser = require("body-parser");
const nodemailer = require("nodemailer");
const path = require("path")
let app = express();

app.use("/static", express.static("static"))
app.use(bodyparser.urlencoded({ extended: true }));

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')

app.get("/",function(req,res){
    res.status(200).render("index");
})


app.post("/",async function(req,res){
    var name = req.body.name;
    var phone = req.body.phone;
    var email = req.body.email;
    var comment = req.body.comment;

    try {
        

        var transporter = await nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: " priyankarpadwal0710@gmail.com",
                pass: "cmap pzyb ixdc utox"  //app password of gmail 
    
            }
    
        })
    
        var mailOpetions = {
            from: email,
            //below is you dom input email name
            to: "priyankarpadwal0710@gmail.com",
    
            subject: name,
            html: "name:-"+name+ " <br>phone number:- " + phone + "<br> email :-" +email + "<br> comment :-"+ comment,
        };
    
        await transporter.sendMail(mailOpetions, function (error, info) {
    
            if (error) {
    
                res.status(200).send("<h2>email is not Send...</h2> <br> <p>something went wrong </p>"  + error)
            } else {
    
                res.status(200).render("last");
            }
        });
    


    } catch (error) {
        res.status(500).send(error);
    }

   
})

app.get("/last",(req,res)=>{
    res.status(200).render("last")

})

app.listen(4000,function(){
    console.log("Server is started " + 4000);
})