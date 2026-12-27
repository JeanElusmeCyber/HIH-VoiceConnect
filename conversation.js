function getDemoResponse(message, language = "en") {
    const text = String(message || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const responses = {
        en: {
            welcome: "Welcome to Haitian Integrated Health. How can I assist you?",
            scientific: "HIH plans to develop scientific medicine services with qualified healthcare professionals.",
            natural: "HIH plans to develop natural medicine services with an emphasis on safety and professional guidance.",
            spiritual: "HIH plans to offer culturally respectful spiritual care.",
            services: "Our proposed departments include scientific medicine, natural medicine, and spiritual care.",
            appointment: "Appointment booking is not available yet. HIH is currently under development."
        },
        fr: {
            welcome: "Bienvenue à Haitian Integrated Health. Comment puis-je vous aider?",
            scientific: "HIH prévoit des services de médecine scientifique avec des professionnels qualifiés.",
            natural: "HIH prévoit des services de médecine naturelle axés sur la sécurité.",
            spiritual: "HIH prévoit des services de soins spirituels respectueux des traditions culturelles.",
            services: "Nos départements prévus comprennent la médecine scientifique, naturelle et les soins spirituels.",
            appointment: "La prise de rendez-vous n'est pas encore disponible. HIH est en développement."
        },
        ht: {
            welcome: "Byenveni nan Haitian Integrated Health. Kijan mwen kapab ede w?",
            scientific: "HIH prevwa sèvis medsin syantifik avèk pwofesyonèl sante kalifye.",
            natural: "HIH prevwa sèvis medsin natirèl ki bay sekirite anpil enpòtans.",
            spiritual: "HIH prevwa sèvis swen espirityèl ki respekte tradisyon kiltirèl yo.",
            services: "Nou prevwa twa depatman: medsin syantifik, medsin natirèl ak swen espirityèl.",
            appointment: "Sèvis randevou poko disponib. HIH toujou nan faz devlopman."
        }
    };

    const reply = responses[language] || responses.en;

    if (/appointment|rendez-vous|randevou/.test(text)) {
        return reply.appointment;
    }

    if (/scientific|scientifique|syantifik/.test(text)) {
        return reply.scientific;
    }

    if (/natural|naturelle|naturel|natirel/.test(text)) {
        return reply.natural;
    }

    if (/spiritual|spirituel|espirityel|vodou|voodoo/.test(text)) {
        return reply.spiritual;
    }

    if (/services|sevis|department|departement|depatman/.test(text)) {
        return reply.services;
    }

    return reply.welcome;
}

module.exports = { getDemoResponse };
