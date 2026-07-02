import dotenv from "dotenv";
dotenv.config();

if(!process.env.mongo_url){
  throw new Error("mongo_url is not defined in the environment variables");
}
const config={
  mongo_url:process.env.mongo_url
}

export default config;