import {askDataBase} from "../sql/sqlServices.js";
import asyncHandler from "my-async-handler";
import {ApiResponse} from "../utility/apiResponse.js"

const chatContoller=asyncHandler(async (req,res)=>{
  const {question}= req.body;

  const {sql,result,answer}= await askDataBase(question);

  res.status(200).json(new ApiResponse(200,{sql,result,answer},"success"));


})

export {chatContoller}