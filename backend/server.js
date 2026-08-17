import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// API route to get weather
app.get('/api/weather', async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ message: 'City is required' });
  }

  const API_KEY = process.env.OPENWEATHER_API_KEY;

  if (!API_KEY || API_KEY === 'your_openweathermap_api_key_here') {
    // Return mock data if no API key is provided so the UI can still be tested
    return res.json({
      name: city,
      main: {
        temp: 22,
        humidity: 60,
      },
      weather: [
        {
          main: 'Clear',
          description: 'clear sky',
          icon: '01d',
        },
      ],
      wind: {
        speed: 3.5,
      },
    });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json({ message: error.response.data.message });
    } else {
      res.status(500).json({ message: 'Server error fetching weather data' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Weather Server running on port ${PORT}`);
});
