const {Router} = require("express");
const IndexRouter = Router();
let messages = require("../Model/messages");

IndexRouter.get("/",(req,res)=>{
    res.render("index",{_messages : messages});
});

module.exports = IndexRouter;