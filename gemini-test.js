// 1. config.json から設定を読み込む（同じ階層にある前提）
const config = require('./config.json');
const { GoogleGenAI } = require("@google/genai");

// config.json の中身 (config.gemini) をAPIキーとして使用
const GeminiAI = new GoogleGenAI({ apiKey: config.gemini });

// ==========================================
// 2. テスト対象のプログラム部分
// ==========================================
async function runGemini(prompt) {
    let text;
    try {
        const response = await GeminiAI.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
        });
        text = response.text;
        console.log(`[Gemini-API使用] Geminiからのレスポンスを受信しました。`);
    } catch(err) {
        console.error(`[Gemini-API使用] Geminiからのレスポンスを受信できませんでした\n`, err);
        return "Geminiからのレスポンスを受信できませんでした。";
    }
    return text;
}

// ==========================================
// 3. 動作確認（テスト）実行部分
// ==========================================
async function runTest() {
    console.log("=== テスト開始 ===");

    const testPrompt = "こんにちは！短い挨拶をお願いします。";
    console.log(`送信プロンプト: "${testPrompt}"\n`);

    // 対象プログラムの呼び出し
    const result = await runGemini(testPrompt);

    console.log("\n=== 実行結果 ===");
    console.log(result);
    console.log("\n=== テスト終了 ===");
}

// テストを実行
runTest();