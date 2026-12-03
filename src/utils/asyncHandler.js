// asyncHandler: ek Higher-Order Function (HOF) hai
// Ye ek async controller function leta hai aur ek naya function return karta hai,
// jo errors ko automatically catch karke Express ke error middleware ko bhej deta hai.
// Fayda: har controller mein baar baar try/catch nahi likhna padta.

const asyncHandler = (requestHandler) => {
    (req,res,next) => {
       return Promise.resolve(requestHandler(req,res,next)).catch((err) => next(err)) // If Promise is Rejected then catch cathes it and passes it and Passes it to next Aur jo next hai sidha error handling middleware pe jata hai
    }
}

export default asyncHandler


// const asyncHandler = (fn) => async (req,res,next) => {
//     try {
//         await fn(req,res,next)
//     } catch (error) {
//         res.status(error.code || 500).json({
//             success:true,
//             message:error.message
//         })
//     }
// } 