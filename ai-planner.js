/* ========================================
   AI TRIP PLANNER MODULE
   ======================================== */

class AITripPlanner {
    constructor() {
        this.selectedTransport = null;
        this.tripData = null;
    }

    // Process trip planning form
    planTrip(formData) {
        const trip = {
            from: formData.origin,
            to: formData.destination,
            departure: formData.departDate,
            return: formData.returnDate,
            budget: formData.budget,
            travelers: formData.travelers,
            mode: formData.budgetMode,
            inclusions: formData.inclusions
        };

        this.tripData = trip;
        return this.generateRecommendations(trip);
    }

    // Generate AI recommendations
    generateRecommendations(trip) {
        const routes = this.calculateRoutes(trip);
        const prices = this.calculateDynamicPrices(trip);
        const alerts = this.generateAlerts(trip);

        return {
            routes,
            prices,
            alerts,
            tripData: trip
        };
    }

    // Calculate best routes based on mode
    calculateRoutes(trip) {
        return {
            flight: {
                duration: '2h 30m',
                distance: 450,
                stops: 0,
                eco: 2,
                price: this.calculatePrice('flight', trip)
            },
            train: {
                duration: '6h 15m',
                distance: 450,
                stops: 3,
                eco: 4,
                price: this.calculatePrice('train', trip)
            },
            bus: {
                duration: '9h 30m',
                distance: 450,
                stops: 5,
                eco: 3,
                price: this.calculatePrice('bus', trip)
            }
        };
    }

    // Calculate dynamic prices
    calculateDynamicPrices(trip) {
        const basePrices = {
            flight: 120,
            train: 45,
            bus: 25
        };

        const prices = {};
        for (const [transport, price] of Object.entries(basePrices)) {
            prices[transport] = Math.round(price * trip.travelers * (1 + Math.random() * 0.1));
        }

        return prices;
    }

    // Calculate individual prices
    calculatePrice(transport, trip) {
        const basePrices = {
            flight: 120,
            train: 45,
            bus: 25
        };

        return Math.round(basePrices[transport] * (1 + Math.random() * 0.1));
    }

    // Generate travel alerts
    generateAlerts(trip) {
        return {
            weather: {
                type: 'info',
                title: 'Weather',
                message: 'Partly cloudy, good travel conditions'
            },
            crowd: {
                type: 'warning',
                title: 'Crowd Prediction',
                message: 'High crowd expected, travel early morning'
            },
            price: {
                type: 'success',
                title: 'Price Update',
                message: 'Train prices down by 15% this week'
            },
            safety: {
                type: 'info',
                title: 'Safety Tips',
                message: 'Solo traveler friendly destination'
            }
        };
    }

    // Calculate eco scores
    getEcoScore(transport) {
        const scores = {
            flight: 2,
            train: 4,
            bus: 3
        };
        return scores[transport] || 0;
    }

    // Select transport mode
    selectTransport(mode) {
        this.selectedTransport = mode;
        return {
            selected: mode,
            details: this.getTransportDetails(mode)
        };
    }

    // Get transport details
    getTransportDetails(mode) {
        const details = {
            flight: {
                name: 'Flight',
                duration: '2h 30m',
                comfort: 'High',
                eco: 'Low (2/5)'
            },
            train: {
                name: 'Train',
                duration: '6h 15m',
                comfort: 'Medium',
                eco: 'High (4/5)'
            },
            bus: {
                name: 'Bus',
                duration: '9h 30m',
                comfort: 'Low',
                eco: 'Medium (3/5)'
            }
        };
        return details[mode] || {};
    }

    // Share itinerary to social media
    shareItinerary(platform) {
        const message = `Check out my smart travel plan: ${this.tripData.from} → ${this.tripData.to} via ${this.selectedTransport}!`;

        const shareUrls = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`,
            twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`,
            instagram: `https://www.instagram.com/`,
            whatsapp: `https://wa.me/?text=${encodeURIComponent(message)}`,
            email: `mailto:?subject=My Smart Travel Plan&body=${encodeURIComponent(message)}`
        };

        if (platform === 'email') {
            window.location.href = shareUrls[platform];
        } else {
            window.open(shareUrls[platform], '_blank');
        }
    }

    // Copy itinerary link
    copyItineraryLink() {
        const link = window.location.href;
        navigator.clipboard.writeText(link).then(() => {
            showNotification('Itinerary link copied!', 'success');
        });
    }

    // Update transport modes based on budget
    updateTransportModes(budgetMode) {
        const modes = {
            cheapest: ['bus', 'train', 'flight'],
            fastest: ['flight', 'train', 'bus'],
            'eco-friendly': ['train', 'bus', 'flight'],
            comfort: ['flight', 'train', 'bus']
        };

        return modes[budgetMode] || modes.cheapest;
    }

    // Generate GPS tracker data
    getGPSTrackerData(trip) {
        return {
            distance: 450,
            duration: '6h 15m',
            restStops: 3,
            waypoints: [
                { lat: 48.8566, lng: 2.3522, name: 'Start' },
                { lat: 48.5734, lng: 2.4582, name: 'Rest Stop 1' },
                { lat: 48.2700, lng: 2.4500, name: 'Rest Stop 2' }
            ]
        };
    }

    // Safety recommendations for solo travelers
    getSafetyTips(destination) {
        const tips = {
            general: [
                'Always share your itinerary with someone',
                'Keep copies of important documents',
                'Register with your embassy/consulate',
                'Keep emergency numbers handy'
            ],
            transportation: [
                'Use registered taxis or ride-sharing apps',
                'Avoid traveling alone late at night',
                'Keep valuables secure',
                'Trust your instincts about routes'
            ],
            accommodation: [
                'Stay in well-reviewed accommodations',
                'Use hotel safes for valuables',
                'Check room security before settling in',
                'Know the location of emergency exits'
            ]
        };

        return tips;
    }

    // Live cost updates
    getLiveCostUpdates(trip) {
        return {
            timestamp: new Date().toISOString(),
            transport: {
                flight: Math.round(120 * (1 - Math.random() * 0.15)),
                train: Math.round(45 * (1 - Math.random() * 0.15)),
                bus: Math.round(25 * (1 - Math.random() * 0.15))
            },
            accommodation: {
                budget: Math.round(50 * (1 - Math.random() * 0.1)),
                moderate: Math.round(100 * (1 - Math.random() * 0.1)),
                luxury: Math.round(300 * (1 - Math.random() * 0.1))
            }
        };
    }

    // Restaurant and food finder integration
    findRestaurants(location, budget, dietary) {
        return {
            location,
            budget,
            dietary,
            restaurants: [
                {
                    name: 'Local Eatery',
                    type: 'Traditional',
                    price: budget,
                    rating: 4.5
                }
            ]
        };
    }

    // Best photo spots finder
    findPhotoSpots(destination) {
        return [
            {
                name: 'Main Landmark',
                type: 'landscape',
                bestTime: 'sunrise',
                difficulty: 'easy'
            }
        ];
    }

    // Ready-made itineraries
    getItineraries(destination, duration) {
        return {
            destination,
            duration,
            itineraries: [
                {
                    name: `${duration}-Day Adventure`,
                    highlights: [],
                    totalCost: 0
                }
            ]
        };
    }
}

// Create global instance
const aiPlanner = new AITripPlanner();

// Form handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('tripPlannerForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                origin: document.getElementById('origin').value,
                destination: document.getElementById('destination').value,
                departDate: document.getElementById('departDate').value,
                returnDate: document.getElementById('returnDate').value,
                budget: document.getElementById('budget').value,
                travelers: document.getElementById('travelersAI').value,
                budgetMode: document.getElementById('budgetMode').value,
                inclusions: Array.from(document.querySelectorAll('#inclusions option:checked')).map(o => o.value)
            };

            const result = aiPlanner.planTrip(formData);
            displayTripResults(result);
        });
    }
});

// Display trip results
function displayTripResults(result) {
    const resultsDiv = document.getElementById('plannerResults');
    const noResults = document.getElementById('noResults');

    if (resultsDiv) {
        resultsDiv.style.display = 'block';
        noResults.style.display = 'none';

        // Update prices
        document.querySelector('.flightPrice').textContent = result.prices.flight;
        document.querySelector('.trainPrice').textContent = result.prices.train;
        document.querySelector('.busPrice').textContent = result.prices.bus;
    }
}

// Update transport modes
function updateTransportModes() {
    const mode = document.getElementById('budgetMode').value;
    const modes = aiPlanner.updateTransportModes(mode);
    console.log('Updated transport modes:', modes);
}

// Select transport
function selectTransport(transport) {
    const result = aiPlanner.selectTransport(transport);
    showNotification(`Selected ${result.selected} for your trip!`, 'success');
}

// Share itinerary
function shareItinerary(platform) {
    aiPlanner.shareItinerary(platform);
}

// Copy itinerary link
function copyItineraryLink() {
    aiPlanner.copyItineraryLink();
}

// Export for use in other modules
window.aiPlanner = aiPlanner;
window.selectTransport = selectTransport;
window.shareItinerary = shareItinerary;
window.copyItineraryLink = copyItineraryLink;
window.updateTransportModes = updateTransportModes;
