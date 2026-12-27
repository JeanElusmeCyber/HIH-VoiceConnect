require("dotenv").config({ quiet: true });

const express = require("express");
const { attachRelay } = require("./relay");
const { buildVoiceResponse } = require("./voice");
const { validateTwilioRequest } = require("./security");

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.disable("x-powered-by");

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({
    extended: false,
    limit: "16kb"
}));

app.get("/", (req, res) => {
    res.json({
        project: "HIH VoiceConnect",
        organization: "Haitian Integrated Health",
        version: "1.0.0",
        status: "online"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "healthy" });
});

app.post("/voice", (req, res) => {
    if (req.originalUrl !== "/voice" || !validateTwilioRequest(req)) {
        return res.sendStatus(403);
    }

    try {
        const response = buildVoiceResponse(
            process.env.PUBLIC_BASE_URL
        );

        res.type("text/xml").send(response);
    } catch {
        res.status(500).send("Voice configuration error");
    }
});

const server = app.listen(PORT, "127.0.0.1", () => {
    console.log(`HIH VoiceConnect is running on http://localhost:${PORT}`);
});

attachRelay(server);
