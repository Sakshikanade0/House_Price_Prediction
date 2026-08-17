import 'dotenv/config';
import express from 'express';
import { simulatePrediction, PredictionParams } from './predictor';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Simple health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Prediction endpoint
app.post('/api/predict', (req, res) => {
  try {
    const params = req.body as PredictionParams;

    // Basic validation
    if (
      !params ||
      typeof params.sizeSqFt !== 'number' ||
      typeof params.rooms !== 'number' ||
      typeof params.employmentRate !== 'number' ||
      !params.location ||
      !params.sentiment
    ) {
      return res.status(400).json({ error: 'Invalid or missing prediction parameters' });
    }

    const price = simulatePrediction(params);
    res.json({ price });
  } catch (err) {
    console.error('Prediction error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});