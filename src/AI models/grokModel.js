import { ChatGroq } from "@langchain/groq";
import { config } from "../constant.js";

export const model = new ChatGroq({
    apiKey:config.model.apikey,
    model:config.model.name,
    temperature:config.model.temp,
});