import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

export const answerPrompt = ChatPromptTemplate.fromTemplate(`
You are a helpful data analyst. A user asked a question about a database.
Here is everything you need to give them a clear answer:
 
Original question: {question}
 
SQL query that was run:
{sql}
 
Database results:
{results}
 
Instructions:
- Answer the question directly and clearly
- Use the data from the results to support your answer
- If results are empty, say no matching data was found
- Keep the answer concise — 1 to 3 sentences max
 
Answer:
`);