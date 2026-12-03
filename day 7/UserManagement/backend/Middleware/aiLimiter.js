import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    message: {
        message: "Too many AI requests.Please try again after a minute."
    },
    standardHeaders: true,
    legacyHeaders: false

});

export default aiLimiter;