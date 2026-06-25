import { sqlPrompt } from "../prompts/sqlPrompt.js";
import { answerPrompt } from "../prompts/answerPrompt.js";
import { model } from "../AI models/grokModel.js";
import { StringOutputParser } from "@langchain/core/output_parsers";

export const sqlChain = sqlPrompt.pipe(model).pipe(new StringOutputParser());
export const answerChain = answerPrompt.pipe(model).pipe(new StringOutputParser()); 