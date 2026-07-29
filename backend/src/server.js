const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 5000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: FRONTEND_ORIGIN,
  })
);
app.use(express.json());

function trim(value) {
  return typeof value === "string" ? value.trim() : value;
}

function validateAnalysisInput(body) {
  const businessIdea = trim(body.businessIdea);
  const location = trim(body.location);
  const targetCustomer = trim(body.targetCustomer);
  const budget = body.budget;

  if (!businessIdea || !location || !targetCustomer || budget === undefined || budget === "") {
    return { error: "All fields are required." };
  }

  const numericBudget = Number(budget);

  if (!Number.isFinite(numericBudget) || numericBudget <= 0) {
    return { error: "Budget must be a positive number." };
  }

  return {
    businessIdea,
    location,
    targetCustomer,
    numericBudget,
  };
}

app.get("/", (req, res) => {
  res.json({
    message: "BizLens AI Backend is running",
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/analysis", (req, res) => {
  const validation = validateAnalysisInput(req.body);

  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  const { businessIdea, location, targetCustomer, numericBudget } = validation;

  let opportunityScore = 70;
  let marketScore = 75;
  let riskScore = 40;

  if (numericBudget >= 30000) {
    opportunityScore += 10;
  }

  if (numericBudget < 10000) {
    riskScore += 20;
  }

  if (targetCustomer.length > 10) {
    marketScore += 5;
  }

  opportunityScore = Math.min(opportunityScore, 100);
  marketScore = Math.min(marketScore, 100);
  riskScore = Math.min(riskScore, 100);

  let recommendation = "";

  if (opportunityScore >= 80) {
    recommendation =
      "This business idea looks promising. Conduct deeper market research before investing.";
  } else if (opportunityScore >= 60) {
    recommendation =
      "This business idea has potential, but you should validate customer demand and competition.";
  } else {
    recommendation =
      "This business idea has significant challenges. Consider modifying the business model.";
  }

  res.json({
    businessIdea,
    location,
    targetCustomer,
    budget: numericBudget,
    opportunityScore,
    marketScore,
    riskScore,
    recommendation,
    summary: `The ${businessIdea} business in ${location} targeting ${targetCustomer} has been evaluated based on the provided budget of $${numericBudget}.`,
    opportunities: [
      "Targeted marketing can help attract the ideal customer.",
      "A strong online presence could improve customer acquisition.",
      "Differentiating the business from local competitors could increase market share.",
    ],
    risks: [
      "Competition from existing businesses.",
      "Customer acquisition costs may be higher than expected.",
      "Actual startup expenses may exceed initial estimates.",
    ],
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`BizLens AI Backend running on http://localhost:${PORT}`);
});
