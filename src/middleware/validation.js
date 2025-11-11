export function validate(schema){
    return (req,res,next) =>{
        try {
            const result = schema.safeParse(req.body)
            if(!result.success){
                return res.status(400).json({
                    success: false,
                    message: `VALIDATION FAILED`,
                    errors: result.error.issues.map(e => ({
                        field: e.path.join('.'),
                        message: e.message
                    }))
                })
            }
        } catch (error) {
            next(error)
        }
    }
}