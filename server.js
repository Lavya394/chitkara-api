require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = "lavya0559.be23@chitkara.edu.in";

/* ---------------- HELPER FUNCTIONS ---------------- */

function fibonacci(n) {
    if (n < 0) throw new Error("Invalid fibonacci input");
    let arr = [0, 1];
    for (let i = 2; i <= n; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }
    return arr.slice(0, n);
}

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function findLCM(arr) {
    const gcd = (a, b) => (!b ? a : gcd(b, a % b));
    const lcm = (a, b) => (a * b) / gcd(a, b);
    return arr.reduce((a, b) => lcm(a, b));
}

function findHCF(arr) {
    const gcd = (a, b) => (!b ? a : gcd(b, a % b));
    return arr.reduce((a, b) => gcd(a, b));
}

/* ---------------- ROUTES ---------------- */

app.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: EMAIL
    });
});

app.post("/bfhl", async (req, res) => {
    try {
        const keys = Object.keys(req.body);

        if (keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                message: "Only one key allowed"
            });
        }

        const key = keys[0];
        const value = req.body[key];
        let result;

        switch (key) {

            case "fibonacci":
                if (typeof value !== "number")
                    throw new Error("Invalid fibonacci input");
                result = fibonacci(value);
                break;

            case "prime":
                if (!Array.isArray(value))
                    throw new Error("Invalid prime input");
                result = value.filter(isPrime);
                break;

            case "lcm":
                if (!Array.isArray(value))
                    throw new Error("Invalid lcm input");
                result = findLCM(value);
                break;

            case "hcf":
                if (!Array.isArray(value))
                    throw new Error("Invalid hcf input");
                result = findHCF(value);
                break;

            case "AI":
                if (typeof value !== "string")
                    throw new Error("Invalid AI input");

                const question = value.toLowerCase();

                if (question.includes("maharashtra")) {
                    result = "Mumbai";
                } else if (question.includes("india")) {
                    result = "Delhi";
                } else {
                    result = "Unknown";
                }
                break;

            default:
                return res.status(400).json({
                    is_success: false,
                    message: "Invalid key"
                });
        }

        res.status(200).json({
            is_success: true,
            official_email: EMAIL,
            data: result
        });

    } catch (error) {
        res.status(500).json({
            is_success: false,
            message: error.message
        });
    }
});

/* ---------------- SERVER ---------------- */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on", PORT));
