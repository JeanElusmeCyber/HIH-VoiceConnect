const OpenAI = require("openai");
const { getDemoResponse } = require("./conversation");

async function getReply(message, language = "en") {
    if (process.env.AI_MODE !== "live") {
        return getDemoResponse(message, language);
    }

    const languages = {
        en: "English",
        fr: "French",
        ht: "Haitian Creole"
    };

    const selectedLanguage = languages[language] || "English";

    try {
        const client = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
            timeout: 8000,
            maxRetries: 0
        });

        const response = await client.responses.create({
            model: "gpt-5.4-mini",
            instructions: [
                "You are HIH VoiceConnect, a demonstration assistant.",
                "Respond in " + selectedLanguage + ".",
                "Keep responses brief and suitable for telephone conversations.",
                "HIH is a proposed healthcare institution under development.",
                "Its planned branches are scientific medicine, natural medicine and spiritual care.",
                "Do not claim that appointments or healthcare services are currently available.",
                "Do not diagnose, prescribe, or recommend medical treatment.",
                "For emergencies, direct callers to local emergency services.",
                "Do not request sensitive personal or medical information."
            ].join(" "),
            input: String(message || "").slice(0, 2000),
            max_output_tokens: 256,
            store: false
        });

        return response.output_text || getDemoResponse(message, language);

    } catch {
        console.log("Live AI unavailable. Using demo mode.");
        return getDemoResponse(message, language);
    }
}

module.exports = { getReply };
