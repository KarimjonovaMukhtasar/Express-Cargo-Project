import {z} from "zod"

const currencyValidate = z.object({
    name: z.string().trim().min(5, 'TOO SHORT FOR A CURRENCY NAME').max(30, 'TOO LONG FOR A CURRENCY NAME'),
    description: z.string().trim()
})

const updateCurrency = z.object({
    name: z.string().trim().min(5, 'TOO SHORT FOR A CURRENCY NAME').max(30, 'TOO LONG FOR A CURRENCY NAME').optional(),
    description: z.string().trim().optional()
})

export {currencyValidate, updateCurrency}