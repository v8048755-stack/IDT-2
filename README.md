# Smart Travel Website

A modern, responsive travel website that allows users to search, book, and review travel options. Now featuring **AI-powered trip planning**, real-time price comparison, eco-scoring, and smart travel recommendations.

## Features

### 1. **AI-Powered Trip Planner**
- Intelligent route suggestions with cheapest travel options
- Real-time price comparison (Flight vs Train vs Bus)
- Dynamic budget mode switching (Flight → Bus → Train instantly)
- Weather & crowd prediction alerts
- GPS distance & route tracking
- Live travel cost updates
- Integration ready for map services
- **File**: [pages/ai-trip-planner.html](pages/ai-trip-planner.html)
- **Module**: [js/ai-planner.js](js/ai-planner.js)

### 2. **Ready-Made Itineraries**
- Pre-built 1-day, 3-day, and 5-day itineraries
- Budget and Luxury travel options
- Detailed highlights and cost breakdowns
- Timeline-based schedules
- One-tap sharing to social media
- **File**: [pages/itineraries.html](pages/itineraries.html)

### 3. **Restaurant & Food Finder**
- Search restaurants by cuisine type and location
- Budget filtering (Under $10, $10-25, $25-50, $50+)
- Dietary preference filters (Vegan, Vegetarian, Gluten-Free, Halal)
- Minimum rating filter
- User ratings and reviews
- Distance and address information
- **File**: [pages/restaurant-finder.html](pages/restaurant-finder.html)

### 4. **Best Photo Spots Map**
- Discover iconic photography locations
- Filter by photo type (Landscape, Portrait, Sunset, Urban, Nature)
- Difficulty levels (Easy, Moderate, Challenging)
- Community-submitted photos
- Photography tips and best times
- **File**: [pages/photo-spots.html](pages/photo-spots.html)

### 5. **Real-Time Price Comparison**
- Compare transport prices across modes (Flight, Train, Bus)
- Dynamic pricing based on date and availability
- Price history and trends
- Auto-select cheapest option
- Price drop alerts
- **Module**: [js/ai-planner.js](js/ai-planner.js)

### 6. **Eco-Scoring System**
- Carbon footprint calculation per transport mode
- 1-5 eco-score for each option
- CO₂ emissions comparison
- Carbon offset recommendations
- Environmental impact analysis
- **Module**: [js/eco-score.js](js/eco-score.js)

### 7. **Safety & Traveler Assistance**
- Destination-specific safety information
- Women solo traveler tips
- Emergency contact numbers by country
- Safe transportation recommendations
- Safety score (1-10) per destination
- Pre-trip checklist
- **Module**: [js/safety.js](js/safety.js)

### 8. **Live Cost Tracker**
- Real-time trip cost aggregation
- Category-wise breakdown (Transport, Accommodation, Food, Activities)
- Cost per day calculations
- Budget alert system (On Track/Limited/Over Budget)
- Cost export to CSV
- **Module**: [js/cost-tracker.js](js/cost-tracker.js)

### 9. **Weather & Crowd Predictions**
- 7-day weather forecast
- Crowd level predictions (1-10 scale)
- Best time to visit recommendations
- UV index and health alerts
- Real-time weather updates
- **Module**: [js/alerts.js](js/alerts.js)

### 10. **GPS Route Tracker**
- Distance calculation between waypoints
- Estimated travel time by transport mode
- Rest stop optimization
- Route offline saving
- Detailed turn-by-turn directions
- **Module**: [js/route-tracker.js](js/route-tracker.js)

### 11. **Social Media Sharing**
- One-tap sharing to Facebook, Twitter, Instagram, WhatsApp, LinkedIn
- Email sharing with customized message
- Share itinerary links
- Copy to clipboard functionality
- Share analytics tracking
- **Module**: [js/sharing.js](js/sharing.js)

### 12. **Search Functionality**
- Search for flights, hotels, and vacation packages
- Filter by destination, date, number of travelers
- Sort results by price, rating, and relevance
- **File**: [pages/search-results.html](pages/search-results.html)

### 13. **Booking System**
- Complete booking form with traveler information
- Payment processing interface
- Special requests (accessibility, early check-in)
- Booking summary and price calculation
- **File**: [pages/booking.html](pages/booking.html)

### 14. **User Authentication**
- User registration with validation
- Secure login system
- Demo credentials for testing: `demo@example.com` / `Password123`
- Profile management
- **File**: [pages/auth.html](pages/auth.html)

### 15. **User Profile & Dashboard**
- View booking history
- Cancel bookings
- Write and read reviews
- Update account settings
- Loyalty points tracking
- **File**: [pages/profile.html](pages/profile.html)

### 16. **Destination Pages**
- Detailed destination information
- Main attractions and highlights
- Traveler reviews and ratings
- Booking options with date selection
- Price calculations
- **File**: [pages/destination.html](pages/destination.html)

### 17. **Responsive Design**
- Desktop, tablet, and mobile optimization
- Flexible grid layouts
- Touch-friendly interface
- **Files**: 
  - [css/style.css](css/style.css) - Main design
  - [css/responsive.css](css/responsive.css) - Responsive breakpoints

### 18. **Accessibility Features**
- WCAG 2.1 compliance
- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Focus management
- Alternative text for images
- High contrast colors
- Skip links

### 19. **Security**
- Secure payment processing
- Data validation on all forms
- SSL encryption indicator
- User session management

## Project Structure

```
smart-travel-website/
├── index.html                      # Home page with search and featured destinations
├── pages/
│   ├── ai-trip-planner.html       # AI-powered trip planning page
│   ├── itineraries.html           # Ready-made itineraries collection
│   ├── restaurant-finder.html     # Restaurant and food finder
│   ├── photo-spots.html           # Best photo spots map
│   ├── search-results.html        # Search results with filters and sorting
│   ├── booking.html               # Booking and payment page
│   ├── profile.html               # User profile and booking history
│   ├── destination.html           # Destination details and reviews
│   └── auth.html                  # Login and registration
├── css/
│   ├── style.css                  # Main styling
│   └── responsive.css             # Responsive design
├── js/
│   ├── main.js                    # Main functionality
│   ├── auth.js                    # Authentication system
│   ├── ai-planner.js              # AI trip planner module
│   ├── safety.js                  # Safety information module
│   ├── sharing.js                 # Social media sharing
│   ├── eco-score.js               # Environmental impact calculator
│   ├── cost-tracker.js            # Trip cost tracker
│   ├── alerts.js                  # Weather & crowd predictions
│   └── route-tracker.js           # GPS route tracker
├── assets/                         # Images and resources
└── README.md                       # This file
```

## Key Pages

### Home Page (`index.html`)
- Search bar for flights, hotels, and packages
- Featured destinations carousel
- Quick access to new AI features
- Call-to-action sections
- Easy navigation to all tools

### AI Trip Planner (`pages/ai-trip-planner.html`)
- Origin and destination input
- Real-time price comparison cards
- Transport mode selection with eco scores
- Weather and crowd alerts
- GPS route tracking
- One-tap sharing to social media

### Ready-Made Itineraries (`pages/itineraries.html`)
- Filter by duration (1-day, 3-day, 5-day)
- Budget and luxury options
- Pre-planned highlights
- Cost estimates
- Share functionality

### Restaurant Finder (`pages/restaurant-finder.html`)
- Cuisine type filtering
- Budget range selection
- Dietary requirements
- Star ratings and reviews
- Distance tracking
- Reservation options

### Photo Spots (`pages/photo-spots.html`)
- Interactive map view
- Photo type filtering
- Photography tips
- Community submissions
- Best times to visit

### Search Results Page (`pages/search-results.html`)
- Filter by price, rating, and type
- Sort by relevance, price, and rating
- Display matching travel options
- Book or view details

### Booking Page (`pages/booking.html`)
- Collect traveler information
- Payment details form
- Special requests options
- Order summary with pricing
- Secure booking confirmation

### User Profile Page (`pages/profile.html`)
- Booking history
- Write and manage reviews
- Account settings
- Loyalty points
- Preferences management

### Destination Page (`pages/destination.html`)
- Destination overview
- Main attractions
- Traveler reviews
- Date-based pricing
- Quick booking option

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with variables and grid
- **JavaScript (Vanilla)** - No framework dependencies
- **Local Storage** - Client-side data persistence
- **Font Awesome 6.4.0** - Icons
- **Multiple Advanced Modules**:
  - AI Trip Planner
  - Eco-Score Calculator
  - Safety Information System
  - Cost Tracker
  - Weather & Alerts Module
  - Route Tracker
  - Social Sharing

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server/backend required

### Installation

1. **Clone or download the project**
```bash
git clone https://github.com/yourusername/smart-travel.git
cd smart-travel
```

2. **Open the website**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

3. **Access the website**
   - Open `http://localhost:8000` in your browser

## Demo Credentials

For testing the booking and profile features:
- **Email**: `demo@example.com`
- **Password**: `Password123`

## Usage

### Using AI Trip Planner
1. Navigate to "AI Planner" from the main menu
2. Enter departure and destination cities
3. Select travel dates and budget
4. Choose budget mode (Cheapest, Fastest, Eco-Friendly, Comfort)
5. View real-time price comparison
6. Check eco scores and select your transport
7. Share your itinerary on social media

### Searching for Travel Options
1. Click on the search bar on the home page
2. Select trip type (Flight, Hotel, or Package)
3. Enter departure and destination cities
4. Select dates and number of travelers
5. Click "Search"

### Finding Restaurants
1. Navigate to "Restaurants" from the main menu
2. Enter location
3. Select cuisine type and budget range
4. Add dietary preferences if needed
5. Filter by minimum rating
6. View results with distance and reviews
7. Reserve directly from the app

### Exploring Photo Spots
1. Go to "Photo Spots" section
2. Search for destination
3. Filter by photo type and difficulty
4. View map and community photos
5. Get photography tips and best times

### Using Cost Tracker
1. Start your trip planning
2. Add costs as you book
3. Track breakdown by category
4. Check budget alerts
5. Export costs to CSV

### Using Safety Guide
1. Select your destination
2. View safety level (Very Safe, Safe, Moderate, etc.)
3. Read destination-specific tips
4. Check women traveler recommendations
5. Save emergency numbers
6. Review transportation options

### Booking a Trip
1. Find a travel option in search results
2. Click "Book Now"
3. Fill in traveler information
4. Enter payment details
5. Review order summary
6. Complete booking

### User Registration
1. Click "Login" in the navigation
2. Click "Create one" to switch to registration
3. Fill in your details
4. Create your password
5. Start booking!

### Writing Reviews
1. Go to a destination page or booking details
2. Scroll to the reviews section
3. Click "Write a Review"
4. Share your experience with ratings and comments
5. Submit your review

## Module Documentation

### AITripPlanner (`js/ai-planner.js`)
```javascript
// Create trip plan
const plan = aiPlanner.planTrip({
    origin: 'Paris',
    destination: 'London',
    budget: 500,
    travelers: 2
});

// Get recommendations
const routes = plan.routes;
const alerts = plan.alerts;

// Share itinerary
aiPlanner.shareItinerary('facebook');

// Select transport
aiPlanner.selectTransport('train');
```

### EcoScoreCalculator (`js/eco-score.js`)
```javascript
// Get eco score
const score = ecoScorer.getEcoScore('train'); // 4/5

// Calculate emissions
const emissions = ecoScorer.calculateEmissions('flight', 450); // kg CO2

// Compare transports
const comparison = ecoScorer.compareTransports(450);

// Get carbon offset options
const offset = ecoScorer.getCarbonOffsetOptions(emissions);
```

### SafetyModule (`js/safety.js`)
```javascript
// Get destination safety
const safety = safetyModule.getDestinationSafety('Paris');

// Get safety tips
const tips = safety.tips; // Array of safety recommendations

// Get emergency numbers
const numbers = safety.emergencyNumbers;

// Get safety score
const score = safetyModule.getSafetyScore('Paris'); // 1-10
```

### CostTracker (`js/cost-tracker.js`)
```javascript
// Add cost
costTracker.addCost('food', 'breakfast', 4, 15); // $60 total

// Get total
const total = costTracker.getTripTotal();

// Get breakdown
const breakdown = costTracker.getCostBreakdown();

// Check budget alert
const alert = costTracker.getBudgetAlert(500, 600);
```

### AlertsModule (`js/alerts.js`)
```javascript
// Get weather forecast
const weather = alertsModule.getWeatherForecast('Paris', 7);

// Get crowd prediction
const crowd = alertsModule.getCrowdPrediction('Paris', '2024-06-15');

// Get price alerts
const prices = alertsModule.getPriceAlert('train', 45, 50);

// Subscribe to alerts
alertsModule.subscribe('Paris', (alert) => {
    console.log('Alert received:', alert);
});
```

### RouteTracker (`js/route-tracker.js`)
```javascript
// Create route
const route = routeTracker.createRoute('Paris', 'London', 'train');

// Add waypoint
routeTracker.addWaypoint('Rest Stop 1', 48.5, 2.4);

// Get route details
const details = routeTracker.getRouteDetails();

// Optimize route
routeTracker.optimizeRoute(8); // Max 8 driving hours

// Save offline
routeTracker.saveRouteOffline();
```

## Features in Detail

### Search & Filter System
- **Advanced Filters**: Price range, rating, and trip type
- **Smart Sorting**: By price, rating, and relevance
- **Real-time Updates**: Instant filter application
- **Search History**: Auto-fill previous searches

### Payment Processing
- Credit card information form
- Billing address management
- SSL encryption indicators
- Order summary display
- Multiple payment options

### Accessibility Compliance
- WCAG 2.1 Level AA compliance
- Screen reader support
- Keyboard navigation
- Focus management
- High contrast mode support
- Reduced motion preferences

### Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Customization

### Changing Colors
Edit the CSS variables in [css/style.css](css/style.css):
```css
:root {
    --primary-color: #007bff;
    --secondary-color: #28a745;
    --accent-color: #ffc107;
    /* ... other colors ... */
}
```

### Adding Destinations
Edit the mock destinations in [js/main.js](js/main.js):
```javascript
const mockDestinations = [
    // Add new destination objects here
];
```

### Customizing Forms
Modify form fields in the respective page files to match your requirements.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- No external framework dependencies
- Lightweight assets
- Optimized for fast loading
- Mobile-first approach
- Efficient JavaScript

## Security Features

- Input validation on all forms
- XSS protection through DOM methods
- CSRF token support (for production)
- Secure payment processing indicators
- Session management
- Data encryption support

## Future Enhancements

- Integration with real payment gateway (Stripe, PayPal)
- Backend API integration with live prices
- Real-time availability checking
- Email confirmation system
- Interactive maps (Google Maps/Mapbox integration)
- Video tours of destinations
- Chat support with travel agents
- Mobile app version
- Virtual reality destination tours
- AI-powered personalized recommendations
- Live currency exchange rates
- Travel insurance integration
- Car rental integration
- Flight booking integration with GDS systems

## API Integration Ready

The application is designed with modular architecture ready for integration with:
- **Booking APIs**: Amadeus, Aviasales, Skyscanner
- **Mapping APIs**: Google Maps, Mapbox, OpenStreetMap
- **Weather APIs**: OpenWeatherMap, Weather API
- **Payment Gateways**: Stripe, PayPal, Square
- **Social APIs**: Facebook Share, Twitter Share, Instagram Graph API

## Support & Contact

- **Email**: info@smarttravel.com
- **Phone**: +1 (555) 123-4567
- **Website**: www.smarttravel.com

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit pull requests with improvements.

## Changelog

### Version 2.0 (AI & Advanced Features Release)
- AI Trip Planner with real-time price comparison
- Eco-scoring system for transportation modes
- Safety information and women traveler tips
- Restaurant and food finder with budget filters
- Best photo spots map and community gallery
- Live cost tracker with budget alerts
- Weather & crowd prediction alerts
- GPS route tracker with optimization
- Social media sharing (Facebook, Twitter, WhatsApp, LinkedIn, Email)
- Ready-made itineraries (1-day, 3-day, 5-day)
- Carbon offset recommendations
- One-tap transport mode switching
- Live price updates simulation
- Route offline saving capability

### Version 1.0 (Initial Release)
- Home page with featured destinations
- Search functionality for flights, hotels, and packages
- Booking system with payment processing
- User authentication and profiles
- Destination detail pages
- Review system
- Responsive design
- Accessibility features (WCAG 2.1)

---

**Last Updated**: February 2024

**Version**: 2.0

Built with ❤️ for smart travelers worldwide.

### 7. **Accessibility Features**
- WCAG 2.1 compliance
- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Focus management
- Alternative text for images
- High contrast colors
- Skip links

### 8. **Security**
- Secure payment processing
- Data validation on all forms
- SSL encryption indicator
- User session management

## Project Structure

```
smart-travel-website/
├── index.html                 # Home page with search and featured destinations
├── pages/
│   ├── search-results.html   # Search results with filters and sorting
│   ├── booking.html          # Booking and payment page
│   ├── profile.html          # User profile and booking history
│   ├── destination.html      # Destination details and reviews
│   └── auth.html             # Login and registration
├── css/
│   ├── style.css             # Main styling
│   └── responsive.css        # Responsive design
├── js/
│   ├── main.js              # Main functionality
│   ├── auth.js              # Authentication system
│   └── assets/              # Images and resources
└── README.md                 # This file
```

## Key Pages

### Home Page (`index.html`)
- Search bar for flights, hotels, and packages
- Featured destinations carousel
- Featured destinations showcase
- Call-to-action sections
- Easy navigation

### Search Results Page (`pages/search-results.html`)
- Filter by price, rating, and type
- Sort by relevance, price, and rating
- Display matching travel options
- Book or view details

### Booking Page (`pages/booking.html`)
- Collect traveler information
- Payment details form
- Special requests options
- Order summary with pricing
- Secure booking confirmation

### User Profile Page (`pages/profile.html`)
- Booking history
- Write and manage reviews
- Account settings
- Loyalty points
- Preferences management

### Destination Page (`pages/destination.html`)
- Destination overview
- Main attractions
- Traveler reviews
- Date-based pricing
- Quick booking option

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with variables and grid
- **JavaScript (Vanilla)** - No framework dependencies
- **Local Storage** - Client-side data persistence
- **Font Awesome 6.4.0** - Icons

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server/backend required

### Installation

1. **Clone or download the project**
```bash
git clone https://github.com/yourusername/smart-travel.git
cd smart-travel
```

2. **Open the website**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

3. **Access the website**
   - Open `http://localhost:8000` in your browser

## Demo Credentials

For testing the booking and profile features:
- **Email**: `demo@example.com`
- **Password**: `Password123`

## Usage

### Searching for Travel Options
1. Click on the search bar on the home page
2. Select trip type (Flight, Hotel, or Package)
3. Enter departure and destination cities
4. Select dates and number of travelers
5. Click "Search"

### Booking a Trip
1. Find a travel option in search results
2. Click "Book Now"
3. Fill in traveler information
4. Enter payment details
5. Review order summary
6. Complete booking

### User Registration
1. Click "Login" in the navigation
2. Click "Create one" to switch to registration
3. Fill in your details
4. Create your account
5. Start booking!

### Writing Reviews
1. Go to a destination page or booking details
2. Scroll to the reviews section
3. Click "Write a Review"
4. Share your experience with ratings and comments
5. Submit your review

## Features in Detail

### Search & Filter System
- **Advanced Filters**: Price range, rating, and trip type
- **Smart Sorting**: By price, rating, and relevance
- **Real-time Updates**: Instant filter application
- **Search History**: Auto-fill previous searches

### Payment Processing
- Credit card information form
- Billing address management
- SSL encryption indicators
- Order summary display
- Multiple payment options

### Accessibility Compliance
- WCAG 2.1 Level AA compliance
- Screen reader support
- Keyboard navigation
- Focus management
- High contrast mode support
- Reduced motion preferences

### Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Customization

### Changing Colors
Edit the CSS variables in [css/style.css](css/style.css):
```css
:root {
    --primary-color: #007bff;
    --secondary-color: #28a745;
    --accent-color: #ffc107;
    /* ... other colors ... */
}
```

### Adding Destinations
Edit the mock destinations in [js/main.js](js/main.js):
```javascript
const mockDestinations = [
    // Add new destination objects here
];
```

### Customizing Forms
Modify form fields in the respective page files to match your requirements.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- No external framework dependencies
- Lightweight assets
- Optimized for fast loading
- Mobile-first approach
- Efficient JavaScript

## Security Features

- Input validation on all forms
- XSS protection through DOM methods
- CSRF token support (for production)
- Secure payment processing indicators
- Session management
- Data encryption support

## Future Enhancements

- Integration with real payment gateway (Stripe, PayPal)
- Backend API integration
- Real-time availability checking
- Email confirmation system
- Interactive maps for destinations
- Video tours of destinations
- Chat support
- Mobile app version
- Virtual reality tours
- AI-powered recommendations

## Support & Contact

- **Email**: info@smarttravel.com
- **Phone**: +1 (555) 123-4567
- **Website**: www.smarttravel.com

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit pull requests with improvements.

## Changelog

### Version 1.0 (Initial Release)
- Home page with featured destinations
- Search functionality for flights, hotels, and packages
- Booking system with payment processing
- User authentication and profiles
- Destination detail pages
- Review system
- Responsive design
- Accessibility features (WCAG 2.1)

---

**Last Updated**: February 20, 2024

**Version**: 1.0

Built with ❤️ for travelers worldwide.
