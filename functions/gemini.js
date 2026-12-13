const config = require('../config.json');
const system = require('./logsystem.js');

const { GoogleGenAI } = require("@google/genai");
const GeminiAI = new GoogleGenAI({ apiKey: config.gemini });

exports.run = async function (prompt) {
    let text;
    try {
        const response = await GeminiAI.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
        });
        text = response.text;
        if (text && text.length > 1000) {
            text = text.substring(0, 1000) + '...';
        }
        try {
            await system.log(`Geminiからのレスポンスを受信`, "Gemini-API使用");
        } catch (logErr) {
            console.error("Failed to send log to Discord:", logErr);
        }
    }
    catch (err) {
        try {
            await system.error(`Geminiからのレスポンスを受信できませんでした`, err, "Gemini-API使用");
        } catch (logErr) {
            console.error("Failed to send error to Discord:", logErr);
        }
        return "Geminiによる要約の取得に失敗しました。";
    }
    return text;
}
