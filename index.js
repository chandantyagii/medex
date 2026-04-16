require('dotenv').config();
const PORT = process.env.PORT || 4000;// ager env me sa port na aya to 4000 chala jayega
const express = require("express");
const cors = require("cors");
const dbConnectFunction = require("./config/db");
 const authRoute = require("./routes/authRoute");
const app =express();

async function main(){
    await dbConnectFunction();// Connect first

    app.get("/", (req, resp) => {
        resp.send("server running at port " + PORT);
    })

    // auth route


    app.listen(PORT, () => {

        console.log(`port runing at ${PORT}`);
    });

}

main();
