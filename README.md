# Trading View Backend - WebSocket Server

A real-time WebSocket server built with Node.js that provides live candlestick data for the Flutter Trading View application. This server generates and streams realistic market data with real-time updates.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![WebSocket](https://img.shields.io/badge/WebSocket-010101?style=for-the-badge&logo=websocket&logoColor=white)

## ✨ Features

- **Real-time Data Streaming**: WebSocket server for live candlestick data
- **Realistic Market Simulation**: Generates realistic OHLCV (Open, High, Low, Close, Volume) data
- **Multiple Update Types**: Supports seed data, candle updates, and new candle creation
- **Auto-reconnection**: Robust connection handling with automatic reconnection
- **CORS Enabled**: Cross-origin resource sharing for web compatibility

## 🏗 Project Structure

```text
trading-view-backend/
├── server.js # Main server file
├── package.json # Dependencies and scripts
├── package-lock.json # Lock file for consistent installs
├── services/
│ └── candleService.js # Candle data generation logic
└── models/
└── candle.js # Candle data model
```
