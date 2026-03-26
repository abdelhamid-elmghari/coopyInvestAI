/* api.js */
const CoopInvestAPI = {
    async chatWithAI(message) {
        // Mocking AI response for the single-file demo
        // In real app, this would use fetch('https://api.anthropic.com/v1/messages', ...)
        console.log("CoopInvest API: Calling Anthropic with message...", message);
        return new Promise((resolve) => {
            setTimeout(() => {
                let response = "Je suis votre expert IA pour le secteur coopératif. Comment puis-je vous aider ?";
                if (message.includes('profil')) response = "Je peux vous aider à optimiser votre profil investisseur. Quel est votre chiffre d'affaires actuel ?";
                if (message.includes('Traduis')) response = "Description traduite : 'Premium Moroccan Organic Argan Oil'.";
                resolve(response);
            }, 1000);
        });
    }
};
