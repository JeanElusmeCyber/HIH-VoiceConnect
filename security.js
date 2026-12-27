const twilio = require("twilio");

function validateTwilioRequest(req, websocket = false) {
    try {
        const base = (process.env.PUBLIC_BASE_URL || "").trim();
        const path = websocket ? "/relay" : "/voice";

        if (!base) {
            const address = req.socket.remoteAddress;

            return process.env.AI_MODE !== "live" &&
                ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(address) &&
                ["localhost:3000", "127.0.0.1:3000"].includes(req.headers.host);
        }

        const publicUrl = new URL(base);

        if (publicUrl.protocol !== "https:") {
            return false;
        }

        const signature = req.headers["x-twilio-signature"];
        const token = process.env.TWILIO_AUTH_TOKEN;

        if (!signature || !token) {
            return false;
        }

        const url = publicUrl.origin + path;
        const params = websocket ? {} : req.body;

        if (twilio.validateRequest(token, signature, url, params)) {
            return true;
        }

        return websocket && twilio.validateRequest(
            token,
            signature,
            url.replace("https:", "wss:"),
            {}
        );

    } catch {
        return false;
    }
}

module.exports = { validateTwilioRequest };
