const express = require("express");

const app = express(); //Creates Express application.

const PORT = 5000; //Backend will run on port 5000.

app.get("/", (req, res) => {
    res.send("CareerPilot AI Backend Running"); //Sends text back to browser.
});
//When browser visits:

// http://localhost:5000

// this route runs.

app.listen(PORT, () => {
    console.log(`Server running on port: http://localhost:5000`);
    
     //Starts backend.
});