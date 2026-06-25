import { app } from "./app.js";
import "dotenv/config";
import { connectDb } from "./db/db_connection.js";



connectDb()
.then(()=>{
    app.on("error",(error)=>{
        console.error("Error in DB connection",error);
        throw error;
    });
    app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port http://localhost:${process.env.PORT}`);
    });
})
.catch((error)=>{
    console.error("Error in DB connection", error);
    process.exit(1);
});

