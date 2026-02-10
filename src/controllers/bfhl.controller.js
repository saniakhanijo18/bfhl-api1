const { askAI } = require("../services/ai.service");

// helper functions
const fibonacciSeries = (n) => {
  const result = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
};

const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

exports.handleBFHL = async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: process.env.OFFICIAL_EMAIL
      });
    }

    // 🔹 Fibonacci
    if (body.fibonacci !== undefined) {
      if (!Number.isInteger(body.fibonacci) || body.fibonacci < 0) {
        return res.status(400).json({
          is_success: false,
          official_email: process.env.OFFICIAL_EMAIL
        });
      }

      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: fibonacciSeries(body.fibonacci)
      });
    }

    // 🔹 Prime
    if (Array.isArray(body.prime)) {
      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: body.prime.filter(isPrime)
      });
    }

    // 🔹 LCM
    if (Array.isArray(body.lcm)) {
      const result = body.lcm.reduce((a, b) => lcm(a, b));
      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: result
      });
    }

    // 🔹 HCF
    if (Array.isArray(body.hcf)) {
      const result = body.hcf.reduce((a, b) => gcd(a, b));
      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: result
      });
    }

    // 🔹 AI
    if (typeof body.AI === "string") {
      const answer = await askAI(body.AI);
      return res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: answer
      });
    }

    // ❌ invalid key
    return res.status(400).json({
      is_success: false,
      official_email: process.env.OFFICIAL_EMAIL
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      is_success: false,
      official_email: process.env.OFFICIAL_EMAIL
    });
  }
};
