const { WebSocketServer, WebSocket } = require("ws");
const { getReply } = require("./ai");

function attachRelay(server) {
    const wss = new WebSocketServer({
        server,
        path: "/relay",
        verifyClient: ({ req }) => req.url === '/relay' && require('./security').validateTwilioRequest(req, true),
        maxPayload: 16384
    });

    wss.on("connection", (socket) => {
        let busy = false;

        console.log("VoiceConnect WebSocket connected");

        socket.on("error", () => {
            console.log("WebSocket connection error");
        });

        socket.on("message", async (data) => {
            try {
                const message = JSON.parse(data.toString());

                if (message.type === "setup") {
                    console.log("Conversation session initialized");
                    return;
                }

                if (
                    message.type !== "prompt" ||
                    message.last !== true ||
                    typeof message.voicePrompt !== "string" ||
                    busy
                ) {
                    return;
                }

                busy = true;

                try {
                    const language = String(message.lang || "en")
                        .split("-")[0].toLowerCase();

                    const reply = await getReply(
                        message.voicePrompt,
                        language
                    );

                    if (socket.readyState === WebSocket.OPEN) {
                        socket.send(JSON.stringify({
                            type: "text",
                            token: reply,
                            last: true
                        }));
                    }
                } finally {
                    busy = false;
                }
            } catch {
                console.log("Message processing error");
            }
        });

        socket.on("close", () => {
            console.log("VoiceConnect WebSocket disconnected");
        });
    });

    return wss;
}

module.exports = { attachRelay };

