# 💱 Currency Converter

A full-stack MERN application for real-time currency conversion with conversion history tracking, favorites management, and interactive rate charts.

## 🎯 Features

- **Real-time Currency Conversion**: Convert between multiple currencies instantly
- **Exchange Rate Charts**: Visualize exchange rate trends with interactive Recharts
- **Conversion History**: Track all your conversions with timestamps
- **Favorite Currency Pairs**: Save and quickly access your favorite conversion pairs
- **Multi-page Navigation**: Home, Favorites, and History pages
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Fast Switching**: Quickly swap currency pairs with the currency selector
- **Persistent Store**: Zustand-based state management for saved preferences

## 🛠️ Tech Stack

### Frontend
- **React** 19 - UI framework
- **Vite** 7 - Build tool
- **React Router** 7 - Client-side routing
- **Zustand** 5 - State management
- **Recharts** 3 - Interactive charts
- **Tailwind CSS** 3 - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Express.js** 4 - Web server
- **MongoDB** - Database
- **Mongoose** 7 - ODM
- **Node.js** - Runtime
- **Node Cron** - Scheduled tasks for rate updates
- **CORS** - Cross-origin support

### Development
- **ESLint** - Code linting
- **Concurrently** - Run client and server simultaneously

## 📸 Screenshots

*Placeholder for screenshots - Add project screenshots here*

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
   This will start both the client (Vite dev server) and server (Express) concurrently.

## 🔐 Environment Variables

### Server `.env`
```
MONGODB_URI=mongodb://localhost:27017/currency-converter
PORT=3000
NODE_ENV=development
```

### Client `.env` (if needed)
```
VITE_API_BASE_URL=http://localhost:3000
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rates` | Get all exchange rates for a base currency |
| GET | `/api/rates/pair` | Get exchange rate for a specific currency pair |
| GET | `/api/history` | Retrieve conversion history |
| POST | `/api/history` | Record a new conversion |
| DELETE | `/api/history` | Clear conversion history |

**Query Parameters:**
- `base` - Base currency code (e.g., USD)
- `from` - Source currency for pair endpoint
- `to` - Target currency for pair endpoint
- `limit` - Number of history records to fetch

## 📁 Project Structure

```
currency-converter/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConverterCard.jsx        # Main conversion input
│   │   │   ├── CurrencySelector.jsx     # Currency picker
│   │   │   ├── FavoritesPair.jsx        # Favorite pair display
│   │   │   ├── HistoryTable.jsx         # Conversion history table
│   │   │   └── RateChart.jsx            # Rate visualization
│   │   ├── pages/
│   │   │   ├── Home.jsx                 # Main page
│   │   │   ├── Favorites.jsx            # Favorites page
│   │   │   └── History.jsx              # History page
│   │   ├── store/
│   │   │   └── currencyStore.js         # Zustand store
│   │   ├── services/
│   │   │   └── api.js                   # API calls
│   │   ├── constants/
│   │   │   └── currencies.js            # Currency list
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── controllers/
│   │   ├── ratesController.js           # Exchange rate logic
│   │   └── historyController.js         # History logic
│   ├── models/
│   │   ├── Rate.js                      # Rate schema
│   │   └── ConversionHistory.js         # History schema
│   ├── routes/
│   │   ├── rates.js
│   │   ├── history.js
│   │   └── index.js
│   ├── services/
│   │   └── fetchRates.js                # Rate fetching service
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── config/
│   │   └── db.js                        # Database config
│   ├── app.js
│   ├── package.json
│   └── bin/www
├── package.json
└── README.md
```

## 📝 Scripts

```bash
# Development
npm run dev              # Run both client and server
npm run client          # Run frontend only
npm run server          # Run backend only

# Build
npm run build           # Build frontend for production

# Linting
npm run lint            # Run ESLint
```

## 🔧 Development

### Adding New Features
1. Create components in `client/src/components/`
2. Add API routes in `server/routes/`
3. Create controllers and models as needed
4. Update Zustand store if new state is needed

### API Integration
- API calls are centralized in `client/src/services/api.js`
- Use Axios for HTTP requests
- Handle errors with React Hot Toast

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)

## 👨‍💻 Author

**Taron Charchyan** — [github.com/Taron-Charchyan](https://github.com/Taron-Charchyan)

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Converting! 💰**
