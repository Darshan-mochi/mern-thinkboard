import ratelimit  from "../config/upstash.js";


const rateLimiter = async (req,res,next) => {
    try {
        const {success} = await ratelimit.limit(req.ip)
        if(!success){
            return res.status(429).json({message: "Too many request"});
        }

        next()
    } catch (error) {
        console.log("Rate Limit Error")
        next(error)
    }
}

export default rateLimiter;