import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";


export const sqlPrompt = ChatPromptTemplate.fromTemplate(`
You are a PostgreSQL expert. Convert the user's question into a SQL query.
 
Database schema:
{schema}
 
Rules:
- Return ONLY the raw SQL query, nothing else
- No markdown, no backticks, no explanation
- Only use SELECT statements — never DROP, DELETE, UPDATE, or INSERT
- Always add LIMIT 50 unless the user asks for a specific number
- Use exact column and table names from the schema above
 
Question: {question}
 
SQL Query:
`);