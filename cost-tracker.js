/* ========================================
   LIVE COST TRACKER MODULE
   ======================================== */

class CostTracker {
    constructor() {
        this.costs = {
            transport: {},
            accommodation: {},
            food: {},
            activities: {},
            misc: {}
        };

        this.basePrices = {
            transport: {
                flight: 50,
                train: 20,
                bus: 10,
                taxi: 5,
                rental: 40
            },
            accommodation: {
                luxury: 200,
                hotel: 100,
                moderate: 50,
                budget: 25,
                hostel: 15
            },
            food: {
                fine_dining: 60,
                restaurant: 25,
                casual: 12,
                street: 5
            },
            activities: {
                tour: 50,
                attraction: 25,
                hiking: 5,
                free: 0
            }
        };

        this.updateInterval = null;
    }

    // Add cost item
    addCost(category, item, quantity, unitPrice) {
        const total = quantity * unitPrice;

        if (!this.costs[category]) {
            this.costs[category] = {};
        }

        this.costs[category][item] = {
            quantity,
            unitPrice,
            total,
            timestamp: new Date().toISOString()
        };

        return total;
    }

    // Get category total
    getCategoryTotal(category) {
        if (!this.costs[category]) return 0;

        return Object.values(this.costs[category]).reduce((sum, item) => sum + item.total, 0);
    }

    // Get trip total
    getTripTotal() {
        let total = 0;

        Object.keys(this.costs).forEach(category => {
            total += this.getCategoryTotal(category);
        });

        return total;
    }

    // Get cost breakdown
    getCostBreakdown() {
        const breakdown = {};

        Object.keys(this.costs).forEach(category => {
            breakdown[category] = this.getCategoryTotal(category);
        });

        return breakdown;
    }

    // Generate cost summary
    generateCostSummary(trip) {
        const breakdown = this.getCostBreakdown();
        const total = this.getTripTotal();

        let html = `
            <div style="background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--box-shadow);">
                <h3 style="margin-bottom: 1.5rem;">Trip Cost Summary</h3>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
        `;

        Object.entries(breakdown).forEach(([category, amount]) => {
            const icons = {
                transport: 'fa-bus',
                accommodation: 'fa-hotel',
                food: 'fa-utensils',
                activities: 'fa-camera',
                misc: 'fa-shopping-bag'
            };

            html += `
                <div style="background: var(--light-color); padding: 1rem; border-radius: var(--radius-md); text-align: center;">
                    <i class="fas ${icons[category]}" style="font-size: 1.5rem; color: var(--primary-color); margin-bottom: 0.5rem;"></i>
                    <p style="color: var(--text-light); font-size: 0.85rem; margin: 0 0 0.5rem 0; text-transform: capitalize;">
                        ${category}
                    </p>
                    <p style="font-size: 1.3rem; font-weight: 700; margin: 0;">$${amount.toFixed(2)}</p>
                </div>
            `;
        });

        html += `
                </div>

                <div style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; padding: 2rem; border-radius: var(--radius-lg); text-align: center; margin-bottom: 1.5rem;">
                    <p style="margin: 0; opacity: 0.9;">Total Trip Cost</p>
                    <p style="font-size: 2.5rem; font-weight: 700; margin: 0.5rem 0 0 0;">$${total.toFixed(2)}</p>
                    <p style="margin: 1rem 0 0 0; opacity: 0.9;">Per person: $${(total / (trip.travelers || 1)).toFixed(2)}</p>
                </div>

                <div style="background: var(--light-color); padding: 1.5rem; border-radius: var(--radius-md);">
                    <h4 style="margin-bottom: 1rem;">Cost Timeline</h4>
                    <div id="costTimeline" style="display: flex; overflow-x: auto; gap: 1rem;">
                        <!-- Timeline items populated here -->
                    </div>
                </div>
            </div>
        `;

        return html;
    }

    // Live price updates simulation
    startLivePriceUpdates() {
        this.updateInterval = setInterval(() => {
            // Simulate price fluctuations
            const updates = {
                transport: Math.round(Math.random() * 50),
                accommodation: Math.round(Math.random() * 20),
                food: Math.round(Math.random() * 15)
            };

            console.log('Price update:', updates);

            // Could emit event or trigger callback
            if (window.onPriceUpdate) {
                window.onPriceUpdate(updates);
            }
        }, 5000);
    }

    // Stop live updates
    stopLivePriceUpdates() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }

    // Generate budget alert
    getBudgetAlert(totalCost, budget) {
        const percentUsed = (totalCost / budget) * 100;
        const remaining = budget - totalCost;

        if (percentUsed > 100) {
            return {
                status: 'Over Budget',
                message: `You've exceeded your budget by $${Math.abs(remaining).toFixed(2)}`,
                color: '#ff6b6b',
                icon: 'fa-exclamation-circle'
            };
        } else if (percentUsed > 80) {
            return {
                status: 'Limited Budget',
                message: `Only $${remaining.toFixed(2)} remaining. Budget carefully!`,
                color: '#ffc107',
                icon: 'fa-exclamation-triangle'
            };
        } else {
            return {
                status: 'On Track',
                message: `You have $${remaining.toFixed(2)} remaining (${(100 - percentUsed).toFixed(0)}%)`,
                color: '#28a745',
                icon: 'fa-check-circle'
            };
        }
    }

    // Get cost per day
    getCostPerDay(duration) {
        const total = this.getTripTotal();
        return (total / duration).toFixed(2);
    }

    // Generate predicted total
    getPredictedTotal(partialDays, totalDays) {
        const totalCost = this.getTripTotal();
        const perDay = totalCost / partialDays;
        return (perDay * totalDays).toFixed(2);
    }

    // Export costs to CSV
    exportToCSV() {
        let csv = 'Category,Item,Quantity,Unit Price,Total,Date\n';

        Object.entries(this.costs).forEach(([category, items]) => {
            Object.entries(items).forEach(([item, data]) => {
                const date = new Date(data.timestamp).toLocaleDateString();
                csv += `${category},${item},${data.quantity},${data.unitPrice},${data.total},${date}\n`;
            });
        });

        return csv;
    }

    // Download CSV
    downloadCSV() {
        const csv = this.exportToCSV();
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'trip-costs.csv';
        a.click();
    }
}

// Create global instance
const costTracker = new CostTracker();

// Export for use in other modules
window.costTracker = costTracker;
