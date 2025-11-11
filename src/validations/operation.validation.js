import {z} from "zod"

const operationValidate = z.object({
    order_id: z.uuid(),
    status_id: z.uuid(),
    admin_id: z.uuid(),
    operation_date: z.date().optional(),
    description: z.string().trim().optional()
})

const updateOperation = z.object({
    order_id: z.uuid().optional(),
    status_id: z.uuid().optional(),
    admin_id: z.uuid().optional(),
    operation_date: z.date().optional(),
    description: z.string().trim().optional()
})


export {operationValidate, updateOperation}