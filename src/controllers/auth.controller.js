const model = require(".././models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const authRegisterController = async (req, res) => {
    try {
        const data = req.body;
        if (!data.username || data.username.trim() === "") {
            return res.status(409).json({
                message: "Username is Required For Registration"
            })
        } else if (!data.email || data.email.trim() === "") {
            return res.status(409).json({
                message: "Email is Required For Registration"
            })
        } else if (!data.password || data.password.trim() === "") {
            return res.status(409).json({
                message: "Password is Required For Registration"
            })
        } else {
            const { username, email, password } = req.body;
            const isUserAlreadyExists = await model.findOne({
                $or: [
                    { username },
                    { email }
                ]
            });
            if (isUserAlreadyExists) {
                return res.status(409).json({
                    message: "User Already Exists"
                })
            }
            const hash_password = await bcrypt.hash(password, 10);
            const user = await model.create({
                username: username,
                email: email,
                password: hash_password
            });
            const access_token = jwt.sign({
                username: user.username,
                id: user._id,
                email: user.email
            },
                process.env.JWT_ACCESS_TOKEN,
                {
                    expiresIn: "3h"
                }
            )
            const refresh_token = jwt.sign({
                username: user.username,
                id: user._id,
                email: user.email
            },
                process.env.JWT_REFRESH_TOKEN,
                {
                    expiresIn: "7d"
                }
            )
            res.cookie("access_token", access_token, {
                httpOnly: true,
                secure: true,
                sameSite: "strict"
            })
            res.cookie("refresh_token", refresh_token, {
                httpOnly: true,
                secure: true,
                sameSite: "strict"
            })
            res.status(201).json({
                message: "User Created Successfully",
                id: user._id,
                username: user.username,
                email: user.email
            })
        }
    } catch (error) {
        res.status(400).json({
            message: "Something Went Wrong",
            error: error.message
        })
    }
}

const authLoginController = async (req, res) => {
    try {
        const data = req.body;
        if (!data.password || data.password.trim() === "") {
            return res.status(409).json({
                message: "Password is Required For Login"
            })
        } else if ((!data.email || data.email.trim() === "") && (!data.username || data.username.trim() === "")) {
            return res.status(409).json({
                message: "Username or Email is Required For Login"
            })
        }
        const { username, email, password } = req.body;
        const isUserExists = await model.findOne({
            $or: [
                { username },
                { email }
            ]
        });
        if (!isUserExists) {
            return res.status(404).json({
                message: "User Does Not Exists With This Username Or Email"
            })
        }
        const isPasswordCorrect = await bcrypt.compare(password, isUserExists.password);
        if (!isPasswordCorrect) {
            return res.status(409).json({
                message: "Wrong Password ! Please Try Again"
            })
        }
        const access_token = jwt.sign({
            username: isUserExists.username,
            id: isUserExists._id,
            email: isUserExists.email
        },
            process.env.JWT_ACCESS_TOKEN,
            {
                expiresIn: "3h"
            })
        const refresh_token = jwt.sign({
            username: isUserExists.username,
            id: isUserExists._id,
            email: isUserExists.email
        },
            process.env.JWT_REFRESH_TOKEN,
            {
                expiresIn: "7d"
            })
        res.cookie("access_token", access_token,
            {
                httpOnly: true,
                secure: true,
                sameSite: "strict"
            }
        )
        res.cookie("refresh_token", refresh_token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict"
        })
        res.status(200).json({
            message: "User Log in Successfully",
            username: isUserExists.username,
            id: isUserExists._id,
            email: isUserExists.email
        })
    } catch (error) {
        res.status(400).json({
            message: "Something Went Wrong",
            error: error.message
        })
    }
}

const getMeController = async (req, res) => {
    try {
        res.send("ok");
        console.log(req.user);
    } catch (error) {
        res.status(400).json({
            message: "Something Went Wrong",
            error: error.message
        })
    }
}

module.exports = {
    authRegisterController,
    authLoginController,
    getMeController
}