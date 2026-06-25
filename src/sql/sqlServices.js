import { sqlChain,answerChain } from "../chains/sqlChain.js";
import { getTableSchema, } from "../model/getTableSchema.js";
import { runQuery } from "../db/runQuery.js";

export  const askDataBase= async (question)=>{

    // chain for sql generation 
    //1st bring schema string from function
    // 2nd run the chain with placeholder as question and schema
    const schema = await getTableSchema();
    const sql = await sqlChain.invoke({question,schema});
    console.log(`\n📝 Generated SQL:\n${sql}\n`);

    //asnwer chain
    //1st take the sql query generated from above
    // put that query in runQuery function and get result
    //put all placehodler and run 2nd answr chain

    const result = await runQuery(sql);
    console.log(`\n📝 Generated SQL:\n${sql}\n`);

    const answer = await answerChain.invoke({
        question,
        sql,
        results:JSON.stringify(result,null,2)
    })

    return {sql,result,answer};

}