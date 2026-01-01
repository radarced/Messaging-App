const {Router} = require("express");
const newRouter = Router();
let messages = require("../Model/messages")

newRouter.get("/",(req,res)=>{
    res.render("new");
})

newRouter.post("/",(req,res)=>{
    const {text,user} = req.body; // destructure and extract both into an object!;
    messages.push({text : text,user : user,added : new Date()});
    res.redirect("/");
})

module.exports = newRouter;