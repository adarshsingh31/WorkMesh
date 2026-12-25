import "dotenv/config";
import express from "express";
import cors from "cors";
import redis from "./config/redis.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to WorkMesh API",
        status: "running"
    });
});

async function testRedis() {
    try {
        const response = await redis.ping();
        console.log("Redis connection:", response);
    } catch (error) {
        console.error("Redis connection failed:", error.message);
    }
}

testRedis();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`WorkMesh API running on port ${PORT}`);
});
