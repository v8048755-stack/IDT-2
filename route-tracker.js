/* ========================================
   ROUTE TRACKER MODULE - GPS & Distance
   ======================================== */

class RouteTracker {
    constructor() {
        this.routes = [];
        this.currentRoute = null;
        this.waypoints = [];
    }

    // Calculate distance between two coordinates
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return (R * c).toFixed(2);
    }

    // Calculate estimated travel time
    calculateTravelTime(distance, transport) {
        const avgSpeeds = {
            flight: 900,
            train: 120,
            bus: 80,
            car: 100,
            walk: 5,
            bicycle: 20
        };

        const speed = avgSpeeds[transport.toLowerCase()] || 80;
        const hours = distance / speed;
        const minutes = Math.round((hours % 1) * 60);
        const hoursInt = Math.floor(hours);

        return {
            hours: hoursInt,
            minutes: minutes,
            formatted: `${hoursInt}h ${minutes}m`,
            total_hours: hours.toFixed(2)
        };
    }

    // Create route
    createRoute(origin, destination, transport, waypoints = []) {
        const route = {
            id: Date.now(),
            origin,
            destination,
            transport,
            waypoints,
            distance: 0,
            duration: null,
            restStops: [],
            createdAt: new Date().toISOString()
        };

        this.routes.push(route);
        this.currentRoute = route;

        return route;
    }

    // Add waypoint to route
    addWaypoint(name, lat, lon, stopType = 'regular') {
        if (!this.currentRoute) return null;

        const waypoint = {
            name,
            lat,
            lon,
            type: stopType,
            timestamp: new Date().toISOString()
        };

        this.currentRoute.waypoints.push(waypoint);

        if (stopType === 'rest') {
            this.currentRoute.restStops.push(waypoint);
        }

        return waypoint;
    }

    // Calculate total route distance
    calculateTotalDistance() {
        if (!this.currentRoute || this.currentRoute.waypoints.length < 2) return 0;

        let totalDistance = 0;

        for (let i = 0; i < this.currentRoute.waypoints.length - 1; i++) {
            const current = this.currentRoute.waypoints[i];
            const next = this.currentRoute.waypoints[i + 1];
            const distance = parseFloat(this.calculateDistance(
                current.lat, current.lon, next.lat, next.lon
            ));
            totalDistance += distance;
        }

        this.currentRoute.distance = totalDistance.toFixed(2);
        return totalDistance;
    }

    // Get route details
    getRouteDetails(routeId = null) {
        const route = routeId ? this.routes.find(r => r.id === routeId) : this.currentRoute;

        if (!route) return null;

        const totalDistance = parseFloat(route.distance) || this.calculateTotalDistance();
        const duration = this.calculateTravelTime(totalDistance, route.transport);

        return {
            origin: route.origin,
            destination: route.destination,
            transport: route.transport,
            distance: totalDistance,
            duration: duration.formatted,
            durationHours: duration.total_hours,
            waypoints: route.waypoints.length,
            restStops: route.restStops.length,
            avgSpeed: (totalDistance / duration.total_hours).toFixed(2),
            createdAt: route.createdAt
        };
    }

    // Optimize route (simple alternating rest stops)
    optimizeRoute(maxDrivingHours = 8) {
        if (!this.currentRoute) return null;

        const duration = this.calculateTravelTime(this.currentRoute.distance, this.currentRoute.transport);
        const needsRest = duration.total_hours > maxDrivingHours;

        if (needsRest) {
            const numStops = Math.ceil(duration.total_hours / maxDrivingHours) - 1;
            this.addOptimalRestStops(numStops);
        }

        return {
            optimized: true,
            restStopsAdded: Math.ceil(duration.total_hours / maxDrivingHours) - 1,
            estimatedBreakTime: Math.ceil(duration.total_hours / maxDrivingHours) * 2 // 2 hours per rest
        };
    }

    // Add optimal rest stops
    addOptimalRestStops(count) {
        for (let i = 1; i <= count; i++) {
            const fraction = i / (count + 1);
            const name = `Rest Stop ${i}`;
            this.addWaypoint(name, 0, 0, 'rest'); // Coordinates would be calculated
        }
    }

    // Generate route map visualization HTML
    generateRouteMap() {
        return `
            <div style="width: 100%; height: 400px; background: #f0f0f0; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center;">
                <div style="text-align: center; color: var(--text-light);">
                    <i class="fas fa-map" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                    <p>Interactive Route Map (Integration Ready)</p>
                    <p style="font-size: 0.9rem;">Map powered by Mapbox/Google Maps</p>
                </div>
            </div>
        `;
    }

    // Generate route summary card
    generateRouteSummary() {
        if (!this.currentRoute) return '';

        const details = this.getRouteDetails();
        if (!details) return '';

        return `
            <div style="background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--box-shadow);">
                <h3 style="margin-bottom: 1.5rem;">Route Summary</h3>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem; margin-bottom: 2rem;">
                    <div style="text-align: center;">
                        <p style="color: var(--text-light); font-size: 0.85rem; margin: 0 0 0.5rem 0;">Total Distance</p>
                        <p style="font-size: 1.8rem; font-weight: 700; color: var(--primary-color); margin: 0;">
                            ${details.distance} <span style="font-size: 0.8rem;">km</span>
                        </p>
                    </div>

                    <div style="text-align: center;">
                        <p style="color: var(--text-light); font-size: 0.85rem; margin: 0 0 0.5rem 0;">Estimated Duration</p>
                        <p style="font-size: 1.8rem; font-weight: 700; color: var(--primary-color); margin: 0;">
                            ${details.duration}
                        </p>
                    </div>

                    <div style="text-align: center;">
                        <p style="color: var(--text-light); font-size: 0.85rem; margin: 0 0 0.5rem 0;">Average Speed</p>
                        <p style="font-size: 1.8rem; font-weight: 700; color: var(--primary-color); margin: 0;">
                            ${details.avgSpeed} <span style="font-size: 0.8rem;">km/h</span>
                        </p>
                    </div>

                    <div style="text-align: center;">
                        <p style="color: var(--text-light); font-size: 0.85rem; margin: 0 0 0.5rem 0;">Rest Stops</p>
                        <p style="font-size: 1.8rem; font-weight: 700; color: var(--secondary-color); margin: 0;">
                            ${details.restStops}
                        </p>
                    </div>
                </div>

                <div style="background: var(--light-color); padding: 1.5rem; border-radius: var(--radius-md);">
                    <h4 style="margin-bottom: 1rem;">Route Details:</h4>
                    <div style="display: grid; gap: 0.5rem; font-size: 0.95rem;">
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-light);">From:</span>
                            <strong>${details.origin}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-light);">To:</span>
                            <strong>${details.destination}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-light);">Transport:</span>
                            <strong style="text-transform: capitalize;">${details.transport}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: var(--text-light);">Waypoints:</span>
                            <strong>${details.waypoints}</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Get directions as text
    getDirections() {
        if (!this.currentRoute || this.currentRoute.waypoints.length === 0) return [];

        const directions = [];

        for (let i = 0; i < this.currentRoute.waypoints.length - 1; i++) {
            const current = this.currentRoute.waypoints[i];
            const next = this.currentRoute.waypoints[i + 1];
            const distance = this.calculateDistance(current.lat, current.lon, next.lat, next.lon);

            directions.push({
                step: i + 1,
                from: current.name,
                to: next.name,
                distance: distance,
                instruction: `Travel ${distance} km from ${current.name} to ${next.name}`
            });
        }

        return directions;
    }

    // Save route offline
    saveRouteOffline() {
        if (!this.currentRoute) return false;

        const routes = JSON.parse(localStorage.getItem('savedRoutes') || '[]');
        routes.push(this.currentRoute);
        localStorage.setItem('savedRoutes', JSON.stringify(routes));

        return true;
    }

    // Load saved routes
    loadSavedRoutes() {
        return JSON.parse(localStorage.getItem('savedRoutes') || '[]');
    }
}

// Create global instance
const routeTracker = new RouteTracker();

// Export for use in other modules
window.routeTracker = routeTracker;
