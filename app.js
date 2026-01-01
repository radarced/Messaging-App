const express = require("express");
const app = express();
const PORT = 8000;
const path = require("path");
// Routers :
const IndexRouter = require("./Routers/index")
const NewRouter = require("./Routers/newRouter")

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

app.use(express.urlencoded({extended : true}));

app.use("/",IndexRouter);
app.use("/new",NewRouter);

app.listen(PORT,(err)=>{
    if(err)
    {
        console.log(err);
        return;
    }
    console.log("listening on port : ",PORT);
})