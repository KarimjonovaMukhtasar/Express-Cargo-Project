import {z} from "zod"

const statusValidate = z.object({
    name: z.string().trim(),
    description: z.string().trim()
})

const updateStatus = z.object({
     name: z.string().trim().optional(),
    description: z.string().trim().optional()
})

export {statusValidate, updateStatus}