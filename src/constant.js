import "dotenv/config";

if(!process.env.GROQ_API_KEY) console.log("GROQ_API_KEY is not defined");
if(!process.env.DATABASE_URL) console.log("database string is not defined");

const config={
    server:{
        port:process.env.port || 3000,
    },

    model:{
        name:process.env.MODEL_NAME || "llama-3.3-70b-versatile",
        temp:0,
        apikey:process.env.GROQ_API_KEY,
    },

    db:{
        connectionString:process.env.DATABASE_URL,
    }
}

export {config}