import {z} from "zod"

const orderValidate = z.object({
    client_id: z.uuid(),
    product_link: z.string().trim().url(),
    quantity: z.number().positive(),
    summa: z.number().optional(),
    currency_type_id: z.uuid(),
    truck: z.string().trim().min(5, 'TOO SHORT FOR A TRUCK NAME').max(30, 'TOO LONG FOR A TRUCK NAME'),
    description: z.string().optional().min(10,'TOO SHORT FOR A DESCRIPTION'),
})

const updateOrder = z.object({
    client_id: z.uuid().optional(),
    product_link: z.string().trim().url().optional(),
    quantity: z.number().positive().optional(),
    summa: z.number().optional().optional(),
    currency_type_id: z.uuid().optional(),
    truck: z.string().trim().min(5, 'TOO SHORT FOR A TRUCK NAME').max(30, 'TOO LONG FOR A TRUCK NAME').optional(),
    description: z.string().optional().min(10,'TOO SHORT FOR A DESCRIPTION').optional(),
})

export {orderValidate, updateOrder}