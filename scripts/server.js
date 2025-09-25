const path = require('path');
const express = require('express');
const compression = require('compression');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(compression());
app.use(cors());
app.use(express.json());

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
app.use(express.static(PUBLIC_DIR));

app.get('/api/config', (req, res) => {
  res.json({
    mapboxToken: process.env.MAPBOX_TOKEN || '',
    cesiumIonToken: process.env.CESIUM_ION_TOKEN || '',
    hasMobilityToken: Boolean(process.env.MTB_API_TOKEN),
    tiles: {
      urlTemplate: 'https://tile.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
      attribution: '© OpenStreetMap contributors'
    }
  });
});

app.get('/api/vehicle-position', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const timestamp = req.query.timestamp;
    const url = new URL('https://api.mobilitytwin.brussels/stib/vehicle-position');
    if (timestamp) {
      url.searchParams.set('timestamp', String(timestamp));
    }
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 15000
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('/api/sncb/vehicle-position', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const { timestamp, start_timestamp, end_timestamp, limit, offset } = req.query;
    const url = new URL('https://api.mobilitytwin.brussels/sncb/vehicle-position');
    if (timestamp) url.searchParams.set('timestamp', String(timestamp));
    if (start_timestamp) url.searchParams.set('start_timestamp', String(start_timestamp));
    if (end_timestamp) url.searchParams.set('end_timestamp', String(end_timestamp));
    if (limit) url.searchParams.set('limit', String(limit));
    if (offset) url.searchParams.set('offset', String(offset));
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 20000
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('/api/bolt/vehicle-position', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const { timestamp } = req.query;
    const url = new URL('https://api.mobilitytwin.brussels/bolt/vehicle-position');
    if (timestamp) url.searchParams.set('timestamp', String(timestamp));
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 15000
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('/api/dott/vehicle-position', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const { timestamp } = req.query;
    const url = new URL('https://api.mobilitytwin.brussels/dott/vehicle-position');
    if (timestamp) url.searchParams.set('timestamp', String(timestamp));
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 15000
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('/api/traffic/telraam', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const { timestamp } = req.query;
    const url = new URL('https://api.mobilitytwin.brussels/traffic/telraam');
    if (timestamp) url.searchParams.set('timestamp', String(timestamp));
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 20000
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('/api/traffic/tunnels', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const { timestamp } = req.query;
    const url = new URL('https://api.mobilitytwin.brussels/traffic/tunnels');
    if (timestamp) url.searchParams.set('timestamp', String(timestamp));
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 20000
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('/api/traffic/tunnel-devices', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const { timestamp } = req.query;
    const url = new URL('https://api.mobilitytwin.brussels/traffic/tunnel-devices');
    if (timestamp) url.searchParams.set('timestamp', String(timestamp));
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 20000
    });
    res.status(response.status).json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('/api/environment/air-quality', async (req, res) => {
  try {
    if (!process.env.MTB_API_TOKEN) {
      return res.status(401).json({ error: 'Missing MTB_API_TOKEN' });
    }
    const { timestamp } = req.query;
    const url = new URL('https://api.mobilitytwin.brussels/environment/air-quality');
    if (timestamp) url.searchParams.set('timestamp', String(timestamp));
    const response = await axios.get(url.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.MTB_API_TOKEN}`,
        Accept: 'application/json'
      },
      timeout: 20000
    });
    res.status(response.status).json(response.data);
    console.log(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json(error.response.data);
    } else {
      res.status(500).json({ error: 'Upstream fetch failed' });
    }
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
}); 