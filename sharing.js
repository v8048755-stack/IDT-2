/* ========================================
   SOCIAL SHARING MODULE
   ======================================== */

class SocialSharing {
    constructor() {
        this.shareUrls = {
            facebook: 'https://www.facebook.com/sharer/sharer.php',
            twitter: 'https://twitter.com/intent/tweet',
            instagram: 'https://www.instagram.com/',
            whatsapp: 'https://wa.me/',
            linkedin: 'https://www.linkedin.com/sharing/share-offsite/',
            pinterest: 'https://pinterest.com/pin/create/button/'
        };

        this.shareText = {
            facebook: 'Check out my amazing trip to {destination}! I used Smart Travel to plan it.',
            twitter: 'Just booked my {destination} trip with Smart Travel! {transport} for {days} days. #SmartTravel',
            whatsapp: 'Check out my {destination} itinerary: {message}',
            instagram: 'New adventure awaiting! 🌍 {destination} via {transport}. Booked with SmartTravel app!',
            pinterest: '{destination} travel ideas - {days} day itinerary'
        };
    }

    // Generate share message
    generateShareMessage(itinerary, platform = 'general') {
        let message = `Planning a trip to ${itinerary.destination}!`;

        if (itinerary.transport) {
            message += ` Traveling by ${itinerary.transport}.`;
        }

        if (itinerary.duration) {
            message += ` ${itinerary.duration} days of adventure!`;
        }

        if (itinerary.budget) {
            message += ` Budget: $${itinerary.budget}.`;
        }

        message += ` Using Smart Travel app for planning. #travel #smarttravel`;

        return message;
    }

    // Generate share URLs
    generateShareUrl(platform, itinerary) {
        const message = this.generateShareMessage(itinerary, platform);
        const currentUrl = window.location.href;

        switch (platform) {
            case 'facebook':
                return `${this.shareUrls.facebook}?u=${encodeURIComponent(currentUrl)}&quote=${encodeURIComponent(message)}`;

            case 'twitter':
                return `${this.shareUrls.twitter}?text=${encodeURIComponent(message)}&url=${encodeURIComponent(currentUrl)}`;

            case 'whatsapp':
                return `${this.shareUrls.whatsapp}?text=${encodeURIComponent(message)}`;

            case 'linkedin':
                return `${this.shareUrls.linkedin}?url=${encodeURIComponent(currentUrl)}`;

            case 'pinterest':
                return `${this.shareUrls.pinterest}?url=${encodeURIComponent(currentUrl)}&description=${encodeURIComponent(message)}`;

            case 'email':
                const subject = `Check out my ${itinerary.destination} trip!`;
                const body = `${message}\n\nShared via Smart Travel App`;
                return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            default:
                return currentUrl;
        }
    }

    // Share to platform
    share(platform, itinerary) {
        const url = this.generateShareUrl(platform, itinerary);

        if (platform === 'email') {
            window.location.href = url;
        } else if (platform === 'instagram') {
            alert('Instagram sharing requires the app. Please copy the text and share manually.');
            const text = this.generateShareMessage(itinerary, 'instagram');
            navigator.clipboard.writeText(text);
        } else {
            window.open(url, '_blank', 'width=600,height=400');
        }
    }

    // Copy share text to clipboard
    copyToClipboard(itinerary) {
        const message = this.generateShareMessage(itinerary);
        navigator.clipboard.writeText(message).then(() => {
            showNotification('Itinerary copied to clipboard!', 'success');
        }).catch(err => {
            console.error('Copy failed:', err);
            showNotification('Failed to copy to clipboard', 'error');
        });
    }

    // Generate share buttons HTML
    generateShareButtons(itinerary) {
        return `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 0.5rem;">
                <button class="btn btn-primary" onclick="socialSharing.share('facebook', {destination: '${itinerary.destination}', transport: '${itinerary.transport || 'train'}', duration: '${itinerary.duration || 3}', budget: '${itinerary.budget || 300}'})">
                    <i class="fab fa-facebook"></i> Facebook
                </button>
                <button class="btn btn-primary" onclick="socialSharing.share('twitter', {destination: '${itinerary.destination}', transport: '${itinerary.transport || 'train'}', duration: '${itinerary.duration || 3}', budget: '${itinerary.budget || 300}'})">
                    <i class="fab fa-twitter"></i> Twitter
                </button>
                <button class="btn btn-primary" onclick="socialSharing.share('whatsapp', {destination: '${itinerary.destination}', transport: '${itinerary.transport || 'train'}', duration: '${itinerary.duration || 3}'})">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </button>
                <button class="btn btn-primary" onclick="socialSharing.share('linkedin', {destination: '${itinerary.destination}'})">
                    <i class="fab fa-linkedin"></i> LinkedIn
                </button>
                <button class="btn btn-primary" onclick="socialSharing.share('email', {destination: '${itinerary.destination}', transport: '${itinerary.transport || 'train'}', budget: '${itinerary.budget || 300}'})">
                    <i class="fas fa-envelope"></i> Email
                </button>
                <button class="btn btn-secondary" onclick="socialSharing.copyToClipboard({destination: '${itinerary.destination}', transport: '${itinerary.transport || 'train'}', duration: '${itinerary.duration || 3}'})">
                    <i class="fas fa-copy"></i> Copy
                </button>
            </div>
        `;
    }

    // Generate share card HTML
    generateShareCard(itinerary) {
        return `
            <div style="background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--box-shadow);">
                <h3 style="margin-bottom: 1rem;">Share Your Itinerary</h3>
                <p style="color: var(--text-light); margin-bottom: 1.5rem;">
                    Let your friends and family know about your amazing trip!
                </p>
                ${this.generateShareButtons(itinerary)}
            </div>
        `;
    }

    // Track share analytics
    trackShare(platform, itinerary) {
        const event = {
            timestamp: new Date().toISOString(),
            platform,
            destination: itinerary.destination,
            transport: itinerary.transport,
            budget: itinerary.budget
        };

        // Could send to analytics service
        console.log('Share tracked:', event);
        localStorage.setItem(`share_${platform}_${Date.now()}`, JSON.stringify(event));
    }
}

// Create global instance
const socialSharing = new SocialSharing();

// Export for use in other modules
window.socialSharing = socialSharing;
