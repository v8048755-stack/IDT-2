/* ========================================
   ECO-SCORE MODULE - Environmental Impact
   ======================================== */

class EcoScoreCalculator {
    constructor() {
        this.transportEmissions = {
            flight: {
                kgCO2PerKm: 0.255,
                ecoScore: 2,
                level: 'High Impact',
                color: '#ff6b6b'
            },
            train: {
                kgCO2PerKm: 0.041,
                ecoScore: 4,
                level: 'Low Impact',
                color: '#28a745'
            },
            bus: {
                kgCO2PerKm: 0.089,
                ecoScore: 3,
                level: 'Medium Impact',
                color: '#fbc02d'
            },
            car: {
                kgCO2PerKm: 0.192,
                ecoScore: 2,
                level: 'High Impact',
                color: '#ff6b6b'
            },
            bicycle: {
                kgCO2PerKm: 0,
                ecoScore: 5,
                level: 'Zero Impact',
                color: '#1976d2'
            },
            walk: {
                kgCO2PerKm: 0,
                ecoScore: 5,
                level: 'Zero Impact',
                color: '#1976d2'
            }
        };

        this.accommodationImpact = {
            luxury: { consumption: 5, ecoScore: 2 },
            moderate: { consumption: 3, ecoScore: 3 },
            budget: { consumption: 2, ecoScore: 4 },
            eco: { consumption: 1, ecoScore: 5 }
        };
    }

    // Calculate total CO2 emissions
    calculateEmissions(transport, distanceKm) {
        const data = this.transportEmissions[transport.toLowerCase()];
        if (!data) return 0;

        return (distanceKm * data.kgCO2PerKm).toFixed(2);
    }

    // Get eco score for transport
    getEcoScore(transport) {
        const data = this.transportEmissions[transport.toLowerCase()];
        return data ? data.ecoScore : 0;
    }

    // Get transport impact details
    getTransportImpact(transport) {
        return this.transportEmissions[transport.toLowerCase()] || {
            kgCO2PerKm: 0,
            ecoScore: 0,
            level: 'Unknown',
            color: '#999'
        };
    }

    // Compare transport modes
    compareTransports(distanceKm) {
        const comparison = {};

        Object.entries(this.transportEmissions).forEach(([transport, data]) => {
            const emissions = (distanceKm * data.kgCO2PerKm).toFixed(2);
            comparison[transport] = {
                ...data,
                emissions,
                distanceKm
            };
        });

        // Sort by emissions (lowest first)
        return Object.fromEntries(
            Object.entries(comparison).sort((a, b) => 
                parseFloat(a[1].emissions) - parseFloat(b[1].emissions)
            )
        );
    }

    // Calculate accommodation impact
    getAccommodationImpact(type) {
        return this.accommodationImpact[type.toLowerCase()] || { consumption: 3, ecoScore: 3 };
    }

    // Generate eco-friendly route suggestions
    generateEcoRoute(origin, destination, distanceKm) {
        const modes = this.compareTransports(distanceKm);

        return {
            mostEco: Object.entries(modes)[0][0],
            emissions: Object.values(modes)[0].emissions,
            alternatives: Object.entries(modes).map(([transport, data]) => ({
                transport,
                emissions: data.emissions,
                ecoScore: data.ecoScore,
                level: data.level
            }))
        };
    }

    // Generate eco score card HTML
    generateEcoCard(transport, distance = 450) {
        const impact = this.getTransportImpact(transport);
        const emissions = this.calculateEmissions(transport, distance);
        const comparison = this.compareTransports(distance);

        let html = `
            <div style="background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--box-shadow); border-left: 4px solid ${impact.color};">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                    <div>
                        <h3 style="margin: 0 0 0.5rem 0; text-transform: capitalize;">${transport} Eco Score</h3>
                        <div style="display: flex; gap: 1rem; font-size: 2rem;">
                            ${Array(impact.ecoScore).fill('<i class="fas fa-leaf" style="color: #28a745;"></i>').join('')}
                            ${Array(5 - impact.ecoScore).fill('<i class="fas fa-leaf" style="color: #ddd;"></i>').join('')}
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <p style="color: var(--text-light); margin: 0;">CO₂ Emissions</p>
                        <p style="font-size: 1.8rem; font-weight: 700; color: ${impact.color}; margin: 0;">${emissions} kg</p>
                    </div>
                </div>

                <div style="background: var(--light-color); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1rem;">
                    <p style="margin: 0; color: var(--text-light);">
                        Impact Level: <strong style="color: ${impact.color};">${impact.level}</strong>
                    </p>
                </div>

                <div style="margin-bottom: 1rem;">
                    <h4 style="margin-bottom: 0.5rem;">Comparison with other modes:</h4>
                    ${Object.entries(comparison).slice(0, 3).map(([mode, data]) => `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding: 0.5rem; background: var(--light-color); border-radius: var(--radius-sm);">
                            <span style="text-transform: capitalize; font-weight: 500;">${mode}</span>
                            <span style="color: ${data.color}; font-weight: 600;">${data.emissions} kg CO₂</span>
                        </div>
                    `).join('')}
                </div>

                <div style="background: #e8f5e9; padding: 1rem; border-radius: var(--radius-md);">
                    <h4 style="margin-bottom: 0.5rem; color: #27ae60;">
                        <i class="fas fa-lightbulb"></i> Eco Tips:
                    </h4>
                    <ul style="list-style: none; padding: 0; margin: 0; font-size: 0.9rem;">
                        <li style="padding: 0.25rem 0; color: var(--text-light);">
                            ${impact.ecoScore >= 4 ? '✓ Great choice for the environment!' : 'Consider train or bus options for lower emissions.'}
                        </li>
                        <li style="padding: 0.25rem 0; color: var(--text-light);">
                            Carbon offset programs available for ${distance}km trip
                        </li>
                    </ul>
                </div>
            </div>
        `;

        return html;
    }

    // Generate sustainability score (1-100)
    calculateSustainabilityScore(transport, accommodation, duration) {
        const transportScore = this.getEcoScore(transport) * 20;
        const accommodationScore = this.getAccommodationImpact(accommodation).ecoScore * 20;
        const totalScore = (transportScore + accommodationScore) / 2;

        return Math.round(totalScore);
    }

    // Generate carbon offset suggestions
    getCarbonOffsetOptions(emissions) {
        const offsetCost = (emissions * 0.15).toFixed(2); // $0.15 per kg CO2

        return {
            emissions: emissions,
            offsetCost: offsetCost,
            options: [
                {
                    name: 'Plant a Tree',
                    description: `Plant ${Math.ceil(emissions / 10)} trees to offset this trip`,
                    impact: emissions
                },
                {
                    name: 'Renewable Energy',
                    description: 'Support renewable energy projects',
                    impact: emissions
                },
                {
                    name: 'Ocean Cleanup',
                    description: 'Support ocean cleanup initiatives',
                    impact: emissions
                }
            ]
        };
    }
}

// Create global instance
const ecoScorer = new EcoScoreCalculator();

// Export for use in other modules
window.ecoScorer = ecoScorer;
