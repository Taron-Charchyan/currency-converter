# 💱 Currency Converter

A full-stack MERN application for real-time currency conversion with conversion history tracking, favorites management, and interactive rate charts.

## 🎯 Features

- **Real-time Currency Conversion**: Convert between multiple currencies instantly with debounced input
- **Currency Selector**: Searchable dropdown with keyboard navigation for selecting currencies
- **Favorites Management**: Save and quickly access favorite currency pairs (stored in localStorage)
- **Conversion History**: Track all conversions with timestamps, stored in MongoDB with clear functionality
- **Rate Charts**: Interactive line charts displaying exchange rate trends (currently using mock data)
- **Currency Swap**: Easily swap from and to currencies
- **Toast Notifications**: User-friendly error and success messages
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Debounced Conversion**: Optimized API calls with 300ms debounce on input changes

## 🛠️ Tech Stack

### Frontend
- **React** 19.2.0 - UI framework
- **Vite** 7.3.1 - Build tool and dev server
- **React Router** 7.13.1 - Client-side routing
- **Zustand** 5.0.11 - State management
- **Recharts** 3.7.0 - Interactive charts
- **Tailwind CSS** 3.4.19 - Styling framework
- **Axios** 1.13.6 - HTTP client
- **React Hot Toast** 2.6.0 - Notification system
- **Lodash.debounce** 4.0.8 - Input debouncing utility

### Backend
- **Express.js** 4.16.1 - Web server framework
- **MongoDB** - NoSQL database
- **Mongoose** 7.8.9 - ODM for MongoDB
- **Node.js** - Runtime environment
- **Node Cron** 3.0.3 - Scheduled tasks for rate updates
- **Axios** 1.13.6 - HTTP client for external API calls
- **CORS** 2.8.6 - Cross-origin resource sharing
- **Dotenv** 16.6.1 - Environment variable management
- **Morgan** 1.9.1 - HTTP request logger
- **Cookie-parser** 1.4.4 - Cookie parsing middleware
- **Debug** 2.6.9 - Debugging utility
- **EJS** 2.6.1 - Template engine
- **HTTP-errors** 1.6.3 - Error handling

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB instance (local or cloud)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Taron-Charchyan/currency-converter.git
   cd currency-converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   cd ..
   ```

3. **Configure environment variables**
   - Create `.env` file in the `server` directory
   - Create `.env` file in the `client` directory (if needed)

4. **Start the application**
   ```bash
   npm run dev
   ```
   This will start both the client (Vite dev server on port 5173) and server (Express on port 5000) concurrently.

## 🔐 Environment Variables

### Server `.env`
```
MONGO_URI=mongodb://localhost:27017/currency-converter
PORT=5000
RATES_API_URL=https://api.exchangerate-api.com/v4/latest
```

### Client `.env`
```
VITE_API_URL=http://localhost:5000
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rates?base=USD` | Get all exchange rates for a base currency |
| GET | `/api/rates/pair?from=USD&to=EUR` | Get exchange rate for a specific currency pair |
| POST | `/api/convert` | Convert currency and save to conversion history |
| GET | `/api/history?limit=20` | Retrieve conversion history (default limit 20) |
| DELETE | `/api/history` | Clear all conversion history |

**Query Parameters:**
- `base` - Base currency code (e.g., USD, EUR)
- `from` - Source currency for pair endpoint
- `to` - Target currency for pair endpoint
- `limit` - Number of history records to fetch (default 20)

## 📁 Project Structure

```
currency-converter/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConverterCard.jsx        # Main conversion input component
│   │   │   ├── CurrencySelector.jsx     # Currency dropdown selector
│   │   │   ├── FavoritesPair.jsx        # Favorite pair display component
│   │   │   ├── HistoryTable.jsx         # Conversion history table
│   │   │   └── RateChart.jsx            # Exchange rate chart component
│   │   ├── pages/
│   │   │   ├── Home.jsx                 # Main page with converter
│   │   │   ├── Favorites.jsx            # Favorites page
│   │   │   └── History.jsx              # History page
│   │   ├── store/
│   │   │   └── currencyStore.js         # Zustand state management
│   │   ├── services/
│   │   │   └── api.js                   # API service functions
│   │   ├── constants/
│   │   │   └── currencies.js            # Currency list constants
│   │   ├── App.jsx                      # Main app component
│   │   ├── main.jsx                     # App entry point
│   │   └── index.css                    # Global styles
│   ├── package.json
│   ├── vite.config.js                   # Vite configuration
│   ├── tailwind.config.js               # Tailwind configuration
│   ├── postcss.config.js                # PostCSS configuration
│   └── eslint.config.js                 # ESLint configuration
├── server/
│   ├── controllers/
│   │   ├── ratesController.js           # Exchange rates logic
│   │   └── historyController.js         # Conversion history logic
│   │   ├── models/
│   │   │   ├── Rate.js                  # Rate model schema
│   │   │   └── ConversionHistory.js     # History model schema
│   │   ├── routes/
│   │   │   ├── rates.js                 # Rates API routes
│   │   │   ├── history.js               # History API routes
│   │   │   ├── index.js                 # Index routes
│   │   │   └── users.js                 # Users routes (unused)
│   │   ├── services/
│   │   │   └── fetchRates.js            # Rate fetching service
│   │   ├── middleware/
│   │   │   └── errorHandler.js          # Error handling middleware
│   │   ├── config/
│   │   │   └── db.js                    # Database configuration
│   │   ├── app.js                       # Express app setup
│   │   ├── package.json
│   │   └── bin/www                      # Server startup script
├── package.json                         # Root package.json for scripts
├── .gitignore                           # Git ignore rules
└── README.md                            # Project documentation
```

## 📝 Scripts

```bash
# Development
npm run dev              # Run both client and server concurrently
npm run server          # Run backend server only
npm run client          # Run frontend client only

# Client scripts (from client directory)
npm run dev             # Start Vite dev server
npm run build           # Build for production
npm run lint            # Run ESLint
npm run preview         # Preview production build

# Server scripts (from server directory)
npm start               # Start Express server
```

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Zustand](https://zustand-demo.pmnd.rs/)

## 👨‍💻 Author

**Taron Charchyan** — [github.com/Taron-Charchyan](https://github.com/Taron-Charchyan)

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

**Happy Converting! 💰**

---

**Happy Converting! 💰**
