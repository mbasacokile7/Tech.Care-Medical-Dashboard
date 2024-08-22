import express from "express";
import axios from "axios";
import bodyParser from "body-parser";


const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
const userName = "coalition" ;
const userPassword = "skills-test";
const userAuth = {username: userName, password:userPassword};
// create an array with the systolic data points
let systolicData = [];
// Create an array with the diastolic data points
let diastolicData = [];
//X-Label-Data
let xlabelData = ["Oct, 2023", "Nov, 2023", "Dec, 2023", "Jan, 2024", "Feb, 2024", "Mar, 2024" ]

async function getData() {
    const result = await axios.get("https://fedskillstest.coalitiontechnologies.workers.dev", {auth: userAuth});
    const data = result.data;
    return data;
}

//HTTP Requests
app.get("/", async (req, res)=>{
    const apiData = await getData();
    const userData = apiData;
    const userData_2 = apiData[3].diagnosis_history;
    //Use for loop to capture data from last 6 months
    for(let datapoint = 0; datapoint < 6; datapoint++){
        const sysData = userData_2[datapoint].blood_pressure.systolic.value;
        const diasData = userData_2[datapoint].blood_pressure.diastolic.value;
        systolicData.push(sysData);
        diastolicData.push(diasData);
    };
    //Reverse Arrays
    let new_systolicData = systolicData.reverse() ;
    let new_diastolicData = diastolicData.reverse();
    res.render("index.ejs", {userData, userData, new_systolicData:new_systolicData, new_diastolicData: new_diastolicData, xlabelData:xlabelData});
});



app.listen(port, ()=>{
    console.log(`Server is running on Port: ${port}`);
})
