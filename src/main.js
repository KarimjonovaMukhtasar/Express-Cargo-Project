import express from 'express';
import  MainRouter  from './routers/index.js';
import { config } from './config/index.js';
import { dbconnect } from './config/db.js';
import "dotenv/config"

const app = express();
app.use(express.json());
const PORT = config.app.port;
app.use('/', MainRouter)
async function bootstrap() {
  try {
    await dbconnect();
    console.log(`CONNECTED TO THE DATABASE SUCCESSFULLY!`);
    app.listen(PORT, () => {
      console.log(`SERVER IS RUNNING SUCCESSFULLY ON PORT ${PORT}`);
    });
  } catch (error) {
    throw new Error(`ERROR IN THE CONNECTION OF DATABASE!`, error.message);
  }
}
bootstrap()