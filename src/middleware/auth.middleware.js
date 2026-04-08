const jwt = require("jsonwebtoken");

const identifyUser = async (req, res) => {
    try {
        const token = req.cookies.access_token;
        if (!token) {
            return res.status(404).json({
                message: "Token Not Provided ! Unauthorized Access"
            })
        }
        let decoded = null;
        try {
            decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN);
        } catch (error) {
            res.status(400).json({
                message: "Token is Not Valid"
            })
        }
        console.log(decoded);
    } catch (error) {
        res.status(400).json({
            message: "Something Went Wrong"
        })
    }
}

module.exports = {
    identifyUser
}