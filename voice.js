const { twiml } = require("twilio");

function buildVoiceResponse(baseUrl) {
    const response = new twiml.VoiceResponse();

    if (!baseUrl) {
        response.say(
            "Welcome to Haitian Integrated Health. You have reached HIH VoiceConnect, your healthcare information assistant."
        );

        return response.toString();
    }

    const base = new URL(baseUrl);

    if (base.protocol !== "https:") {
        throw new Error("A secure HTTPS public URL is required.");
    }

    const websocketUrl = base.origin.replace("https:", "wss:") + "/relay";

    response.connect().conversationRelay({
        url: websocketUrl,
        welcomeGreeting: "Welcome to HIH VoiceConnect. This is a demonstration healthcare information assistant. How can I help you?",
        language: "en-US"
    });

    return response.toString();
}

module.exports = { buildVoiceResponse };
