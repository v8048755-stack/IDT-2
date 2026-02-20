/* ========================================
   ALERTS MODULE - Weather & Crowd Predictions
   ======================================== */

class AlertsModule {
    constructor() {
        this.weatherData = {};
        this.crowdData = {};
        this.priceAlerts = {};
        this.safetyAlerts = {};
        this.subscriptions = [];
    }

    // Get weather forecast
    getWeatherForecast(destination, days = 7) {
        const forecast = [];
        const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'];
        const temps = [65, 72, 78, 82, 75, 70, 68];

        for (let i = 0; i < days; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);

            forecast.push({
                date: date.toDateString(),
                temperature: temps[i] || 70,
                condition: conditions[Math.floor(Math.random() * conditions.length)],
                humidity: Math.floor(Math.random() * 40 + 40),
                windSpeed: Math.floor(Math.random() * 15 + 5),
                uvIndex: Math.floor(Math.random() * 11),
                recommendation: this.getWeatherRecommendation(temps[i])
            });
        }

        return forecast;
    }

    // Get weather recommendation
    getWeatherRecommendation(temp) {
        if (temp > 85) return 'Bring sunscreen and stay hydrated';
        if (temp < 50) return 'Pack warm clothing and layers';
        if (temp > 75) return 'Perfect weather for outdoor activities';
        return 'Standard weather - no special precautions needed';
    }

    // Get crowd prediction
    getCrowdPrediction(destination, date) {
        const dayOfWeek = new Date(date).getDay();
        const hour = new Date().getHours();

        // Weekend = more crowded
        const baseLevel = dayOfWeek === 0 || dayOfWeek === 6 ? 7 : 5;
        // Morning = less crowded
        const timeAdjustment = hour < 9 ? -2 : (hour > 18 ? 3 : 0);
        const level = Math.max(1, Math.min(10, baseLevel + timeAdjustment));

        return {
            crowdLevel: level,
            percentage: level * 10,
            recommendation: this.getCrowdRecommendation(level),
            bestTime: this.getBestVisitTime(level)
        };
    }

    // Get crowd recommendation
    getCrowdRecommendation(level) {
        if (level >= 8) return 'Very crowded - visit early morning or schedule for another day';
        if (level >= 6) return 'Moderately crowded - arrive early to avoid peak hours';
        if (level >= 4) return 'Moderate crowds - normal day';
        return 'Light crowds - great time to visit!';
    }

    // Get best visit time
    getBestVisitTime(currentLevel) {
        if (currentLevel >= 6) {
            return '6:00 AM - 8:00 AM or 3:00 PM - 5:00 PM';
        }
        return 'Any time is good';
    }

    // Get price alert
    getPriceAlert(transport, currentPrice, historicalAvg) {
        const percentChange = ((currentPrice - historicalAvg) / historicalAvg) * 100;

        return {
            transport,
            currentPrice,
            historicalAvg,
            percentChange: percentChange.toFixed(2),
            status: percentChange < -15 ? 'Price Down ✓' : (percentChange > 15 ? 'Price Up ⚠' : 'Stable'),
            recommendation: this.getPriceRecommendation(percentChange),
            color: percentChange < -15 ? '#28a745' : (percentChange > 15 ? '#ff6b6b' : '#ffc107')
        };
    }

    // Get price recommendation
    getPriceRecommendation(percentChange) {
        if (percentChange < -15) return 'Great deal! Book now';
        if (percentChange > 15) return 'Prices are high - consider waiting';
        return 'Prices are stable - good time to book';
    }

    // Subscribe to alerts
    subscribe(destination, callback) {
        const subscription = {
            id: Date.now(),
            destination,
            callback,
            timestamp: new Date().toISOString()
        };

        this.subscriptions.push(subscription);
        return subscription.id;
    }

    // Unsubscribe from alerts
    unsubscribe(subscriptionId) {
        this.subscriptions = this.subscriptions.filter(s => s.id !== subscriptionId);
    }

    // Emit alert
    emitAlert(type, destination, data) {
        const alert = {
            type,
            destination,
            data,
            timestamp: new Date().toISOString()
        };

        this.subscriptions
            .filter(s => s.destination === destination || s.destination === '*')
            .forEach(s => s.callback(alert));
    }

    // Get all active alerts
    getActiveAlerts(destination) {
        const weather = this.getWeatherForecast(destination, 1)[0];
        const crowd = this.getCrowdPrediction(destination, new Date().toISOString());
        const prices = this.getPriceAlert('train', 45, 50);

        return {
            weather,
            crowd,
            prices,
            urgent: this.getUrgentAlerts(crowd, weather)
        };
    }

    // Get urgent alerts
    getUrgentAlerts(crowd, weather) {
        const alerts = [];

        if (crowd.crowdLevel >= 8) {
            alerts.push({
                type: 'crowd',
                severity: 'high',
                message: 'Very high crowd levels expected'
            });
        }

        if (weather.uvIndex >= 8) {
            alerts.push({
                type: 'health',
                severity: 'high',
                message: 'High UV index - apply sunscreen'
            });
        }

        return alerts;
    }

    // Generate alerts HTML
    generateAlertsWidget(destination) {
        const alerts = this.getActiveAlerts(destination);

        let html = `
            <div style="background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--box-shadow);">
                <h3 style="margin-bottom: 1.5rem;">
                    <i class="fas fa-bell"></i> Travel Alerts
                </h3>

                <!-- Urgent Alerts -->
        `;

        if (alerts.urgent.length > 0) {
            html += `
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: #ff6b6b; margin-bottom: 1rem;">
                        <i class="fas fa-exclamation-circle"></i> Urgent
                    </h4>
                    ${alerts.urgent.map(alert => `
                        <div style="background: #ffebee; border-left: 4px solid #ff6b6b; padding: 1rem; border-radius: var(--radius-md); margin-bottom: 0.5rem;">
                            <p style="margin: 0; color: #b71c1c; font-weight: 600;">${alert.message}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        // Weather Alert
        html += `
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">
                    <i class="fas fa-cloud" style="color: #1976d2;"></i> Weather
                </h4>
                <div style="background: #e3f2fd; padding: 1rem; border-radius: var(--radius-md); border-left: 4px solid #1976d2;">
                    <p style="margin: 0 0 0.5rem 0; font-weight: 600;">${alerts.weather.condition}</p>
                    <p style="margin: 0 0 0.5rem 0; color: var(--text-light);">
                        Temp: ${alerts.weather.temperature}°F | Humidity: ${alerts.weather.humidity}%
                    </p>
                    <p style="margin: 0; font-size: 0.9rem; color: var(--text-light);">
                        ${alerts.weather.recommendation}
                    </p>
                </div>
            </div>

            <!-- Crowd Alert -->
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">
                    <i class="fas fa-users" style="color: #d32f2f;"></i> Crowd Level
                </h4>
                <div style="background: #ffebee; padding: 1rem; border-radius: var(--radius-md); border-left: 4px solid #d32f2f;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="font-weight: 600;">${alerts.crowd.percentage}% Crowded</span>
                        <span style="background: var(--light-color); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem;">
                            Level ${alerts.crowd.crowdLevel}/10
                        </span>
                    </div>
                    <div style="width: 100%; height: 8px; background: var(--border-color); border-radius: 4px; overflow: hidden; margin-bottom: 0.5rem;">
                        <div style="width: ${alerts.crowd.percentage}%; height: 100%; background: #d32f2f;"></div>
                    </div>
                    <p style="margin: 0; font-size: 0.9rem; color: var(--text-light);">
                        ${alerts.crowd.recommendation}
                    </p>
                </div>
            </div>

            <!-- Price Alert -->
            <div>
                <h4 style="margin-bottom: 0.5rem;">
                    <i class="fas fa-tag" style="color: ${alerts.prices.color};"></i> Price Update
                </h4>
                <div style="background: ${alerts.prices.color}20; padding: 1rem; border-radius: var(--radius-md); border-left: 4px solid ${alerts.prices.color};">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="font-weight: 600;">${alerts.prices.transport}</span>
                        <span style="color: ${alerts.prices.color}; font-weight: 700;">
                            ${alerts.prices.percentChange > 0 ? '+' : ''}${alerts.prices.percentChange}%
                        </span>
                    </div>
                    <p style="margin: 0; font-size: 0.9rem; color: var(--text-light);">
                        ${alerts.prices.recommendation}
                    </p>
                </div>
            </div>
            </div>
        `;

        return html;
    }
}

// Create global instance
const alertsModule = new AlertsModule();

// Export for use in other modules
window.alertsModule = alertsModule;
