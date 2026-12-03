import express from 'express';
import User from '../models/UserModel.js';

const router = express.Router();

// CREATE - POST
router.post("/", async (req, res) => {
    try {
        const user = new User(req.body);

        await user.save();

        res.status(201).json({
            message: "User added successfully",
            data: user
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// READ ALL - GET
router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// READ BY ID - GET
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// UPDATE - PUT
router.put("/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Updated successfully",
            data: user
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// DELETE - DELETE
router.delete("/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Deleted successfully",
            data: user
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

export default router;