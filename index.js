import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import Chart from 'chart.js/auto';

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
const userName = "coalition" ;
const userPassword = "skills-test";
const userAuth = {username: userName, password:userPassword};

//HTTP Requests
app.get("/", async (req, res)=>{
    const result = await axios.get("https://fedskillstest.coalitiontechnologies.workers.dev", {auth: userAuth});
    const userData = result.data;
    res.render("index.ejs", {userData, userData});
});




app.listen(port, ()=>{
    console.log(`Server is running on Port: ${port}`);
})
