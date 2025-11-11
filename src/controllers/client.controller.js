import {PrismaClient} from "@prisma/client"
const client = new PrismaClient()
export const ClientController = {
    getAll: async (req, res, next) =>{
        try {
           const data = await client.client.findMany()
           return res.status(200).json({success: true, message: `SUCCESSFULLY RETRIEVED THE DATA`, data})
        } catch (error) {
            next(error)
            throw new Error(error.message);
        }
    },
    getOne: async (req,res,next) =>{
        try{
            const {id} = req.params
            const client = await client.client.findUnique({where: {id}})
            if(!client){
                return res.status(404).json({ success: false, message: `NOT FOUND SUCH A CLIENT ID! CHECK THE ID PLEASE`, id})
            }
            return res.status(200).json({success: true, message: `SUCCESSFULLY RETRIEVED THE DATA`, data: client})
        }catch(error){
            next(error)
            throw new Error(error.message)
        }
    },
    updateOne: async(req,res,next) => {
        try {
            const {id} = req.params
            const client = await client.client.findUnique({where: {id}})
            if(!client){
                return res.status(404).json({success: false, message: `NOT FOUND SUCH AN ID OF A CLIENT!`, id})
            }
            const newClient = await client.client.findByIdAndUpdate({data: req.validatedData, where: {id}, new: true})
            return res.status(200).json({success: true, message:`SUCCESSFULLY UPDATED THE DATA`, data: newClient})
        } catch (error) {
            next(error)
            throw new Error(error.message)
        }
    },
    deleteOne: async(req,res,next) => {
         try {
            const {id} = req.params
            const client = await client.client.findUnique({where: {id}})
            if(!client){
                return res.status(404).json({success: false, message: `NOT FOUND SUCH AN ID OF A CLIENT!`, id})
            }
            const deletedClient = await client.client.findByIdAndDelete({ where: {id}})
            return res.status(200).json({success: true, message:`SUCCESSFULLY DELETED THE DATA`, data: deletedClient})
        } catch (error) {
            next(error)
            throw new Error(error.message)
        }
    }
}