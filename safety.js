/* ========================================
   SAFETY MODULE - Solo Traveler Tips
   ======================================== */

class SafetyModule {
    constructor() {
        this.destinations = {
            'paris': {
                level: 'Safe',
                tips: [
                    'Use public transportation or official taxis',
                    'Avoid Marais district after dark',
                    '24/7 Police: +33 1 45 65 47 47',
                    'Keep copies of important documents',
                    'Watch out for pickpockets in crowded areas'
                ],
                womenTips: [
                    'Solo female travelers welcome',
                    'Well-lit areas and active nightlife',
                    'Emergency women\'s shelter: +33 1 40 33 80 00',
                    'Avoid accepting drinks from strangers'
                ],
                safeTransport: ['Metro', 'Taxi', 'Uber'],
                emergencyNumbers: {
                    police: '17',
                    ambulance: '15',
                    fire: '18'
                }
            },
            'tokyo': {
                level: 'Very Safe',
                tips: [
                    'One of the safest cities in the world',
                    'Public transportation is safe 24/7',
                    'Emergency: +81 3 6438 0110',
                    'Use IC cards for transportation',
                    'Stay aware of rush hour crowds'
                ],
                womenTips: [
                    'Women-only train cars available',
                    'Safe nightlife with proper precautions',
                    'Tourist police assistance available',
                    'Avoid accepting rides from strangers'
                ],
                safeTransport: ['Metro', 'Train', 'Bus'],
                emergencyNumbers: {
                    police: '110',
                    ambulance: '119',
                    fire: '119'
                }
            },
            'bangkok': {
                level: 'Moderate',
                tips: [
                    'Use registered taxis or Grab app',
                    'Avoid certain areas after dark',
                    'Keep valuables secure',
                    'Emergency: +66 2 205 1000',
                    'Stay hydrated in hot weather'
                ],
                womenTips: [
                    'Dress modestly in religious areas',
                    'Avoid accepting drinks from strangers',
                    'Female-friendly tourist areas recommended',
                    'Travel with group when possible'
                ],
                safeTransport: ['BTS', 'Grab', 'Official Taxi'],
                emergencyNumbers: {
                    police: '191',
                    ambulance: '1669',
                    fire: '199'
                }
            }
        };
    }

    // Get safety info for destination
    getDestinationSafety(destination) {
        const key = destination.toLowerCase();
        return this.destinations[key] || this.getDefaultSafety();
    }

    // Default safety info
    getDefaultSafety() {
        return {
            level: 'Moderate',
            tips: [
                'Always share your itinerary with someone',
                'Keep copies of important documents',
                'Register with your embassy/consulate',
                'Keep emergency numbers handy',
                'Trust your instincts about routes'
            ],
            womenTips: [
                'Stay aware of surroundings',
                'Use buddy system when possible',
                'Keep valuables hidden',
                'Inform others of your plans'
            ],
            safeTransport: ['Public Transport', 'Registered Taxi'],
            emergencyNumbers: {
                police: 'Call 911 or local equivalent',
                ambulance: 'Call emergency services',
                fire: 'Call emergency services'
            }
        };
    }

    // Generate HTML safety card
    generateSafetyCard(destination) {
        const safety = this.getDestinationSafety(destination);
        const levelColor = safety.level === 'Very Safe' ? '#28a745' : 
                          safety.level === 'Safe' ? '#388e3c' :
                          safety.level === 'Moderate' ? '#ffc107' : '#ff6b6b';

        return `
            <div style="background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--box-shadow); border-left: 4px solid ${levelColor};">
                <div style="display: flex; align-items: center; margin-bottom: 1.5rem;">
                    <i class="fas fa-shield-alt" style="font-size: 2rem; color: ${levelColor}; margin-right: 1rem;"></i>
                    <div>
                        <h2 style="margin: 0; color: color;">Safety Information - ${destination}</h2>
                        <p style="margin: 0.5rem 0 0 0; color: ${levelColor}; font-weight: 600;">Safety Level: ${safety.level}</p>
                    </div>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="margin-bottom: 1rem;">General Safety Tips:</h3>
                    <ul style="list-style: none; padding: 0;">
                        ${safety.tips.map(tip => `
                            <li style="padding: 0.5rem 0; color: var(--text-light);">
                                <i class="fas fa-check" style="color: var(--secondary-color); margin-right: 0.5rem;"></i> ${tip}
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="margin-bottom: 1rem;">Women Solo Traveler Tips:</h3>
                    <ul style="list-style: none; padding: 0;">
                        ${safety.womenTips.map(tip => `
                            <li style="padding: 0.5rem 0; color: var(--text-light);">
                                <i class="fas fa-check" style="color: #e91e63; margin-right: 0.5rem;"></i> ${tip}
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div style="margin-bottom: 1.5rem;">
                    <h3 style="margin-bottom: 1rem;">Safe Transportation:</h3>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        ${safety.safeTransport.map(transport => `
                            <span style="background: var(--light-color); padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem;">
                                <i class="fas fa-check-circle"></i> ${transport}
                            </span>
                        `).join('')}
                    </div>
                </div>

                <div style="background: var(--light-color); padding: 1.5rem; border-radius: var(--radius-md);">
                    <h3 style="margin-bottom: 1rem;">Emergency Numbers:</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                        ${Object.entries(safety.emergencyNumbers).map(([service, number]) => `
                            <div>
                                <p style="color: var(--text-light); font-size: 0.85rem; margin: 0;">
                                    ${service.charAt(0).toUpperCase() + service.slice(1)}
                                </p>
                                <p style="font-size: 1.2rem; font-weight: 700; color: var(--primary-color); margin: 0.5rem 0 0 0;">
                                    ${number}
                                </p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    // Get quick safety checklist
    getSafetyChecklist() {
        return {
            'Before Trip': [
                'Register with embassy/consulate',
                'Share itinerary with trusted person',
                'Get travel insurance',
                'Make copies of important documents',
                'Update emergency contacts'
            ],
            'During Trip': [
                'Keep valuables in hotel safe',
                'Trust your instincts about people/places',
                'Use well-lit areas',
                'Stay aware of surroundings',
                'Check in regularly'
            ],
            'Emergency Preparedness': [
                'Save emergency numbers in phone',
                'Know location of embassy',
                'Have backup payment methods',
                'Keep first aid kit available',
                'Know local hospital locations'
            ]
        };
    }

    // Get safety score (1-10) for a destination
    getSafetyScore(destination) {
        const safety = this.getDestinationSafety(destination);
        const scores = {
            'Very Safe': 9,
            'Safe': 8,
            'Moderate': 6,
            'Caution Advised': 4,
            'Not Recommended': 1
        };
        return scores[safety.level] || 6;
    }
}

// Create global instance
const safetyModule = new SafetyModule();

// Export for use in other modules
window.safetyModule = safetyModule;
