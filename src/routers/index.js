import { Router } from "express"
import { ClientController } from "../controllers/client.controller.js"
const MainRouter = Router()

MainRouter.use('/client', ClientController.getAll)


export default MainRouter