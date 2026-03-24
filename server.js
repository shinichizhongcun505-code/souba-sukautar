const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');
const axios = require('axios');

// 環境変数の読み込み
dotenv.config();

const app = express();
app.use(cors());
// 画像のBase64エンコードデータを受け取るため、リミットを増加
app.use(express.json({ limit: '10mb' }));
app.use(express.static('public'));

// Gemini APIの初期化
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// 1. 画像解析エンドポイント
app.post('/api/analyze-image', async (req, res) => {
    try {
        const { imageBase64 } = req.body;
        if (!imageBase64) {
            return res.status(400).json({ error: '画像データがありません。' });
        }

        // data:image/jpeg;base64, ヘッダーの削除とMIMEタイプの抽出
        const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");
        const mimeType = imageBase64.match(/data:(.*);base64/)?.[1] || "image/jpeg";

        console.log("画像をGeminiに送信中...");

        // Gemini 1.5 Flash に画像を送信してキーワード抽出
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                'この商品画像を分析し、楽天市場でこの商品の相場（過去の販売価格）を検索するための的確なキーワード（メーカー名、ブランド名、型番、わかりやすい特徴など）を15文字以内の短いテキストで出力してください。余計な文章・説明は一切含めず、検索キーワード（スペース区切り）のみを出力してください。',
                {
                    inlineData: {
                        data: base64Data,
                        mimeType: mimeType
                    }
                }
            ]
        });

        const keyword = response.text.trim();
        console.log("抽出されたキーワード:", keyword);
        res.json({ keyword });

    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ error: '画像の解析に失敗しました。' });
    }
});

// 2. 楽天API検索エンドポイント
app.get('/api/search-rakuten', async (req, res) => {
    try {
        const { keyword } = req.query;
        if (!keyword) {
            return res.status(400).json({ error: 'キーワードが指定されていません。' });
        }

        console.log(`楽天APIで "${keyword}" を検索中...`);

        // 楽天市場 商品検索API (v2 / OpenAPI) エンドポイント
        const rakutenUrl = `https://openapi.rakuten.co.jp/ichibams/api/IchibaItem/Search/20220601`;
        const params = {
            applicationId: process.env.RAKUTEN_APP_ID,
            accessKey: process.env.RAKUTEN_ACCESS_KEY,
            keyword: keyword,
            availability: 0, // 0:すべての商品 (売り切れ含む)
            sort: '-updateTimestamp', // 更新日時の新しい順
            hits: 30, // 取得件数
            formatVersion: 2 // レスポンスからItemラップを外す
        };

        const response = await axios.get(rakutenUrl, { 
            params,
            headers: {
                // Rakuten Developersで登録したURLか、特定のRefererを含めないと403エラーになる対策
                'Referer': 'https://rakutensouba.netlify.app/',
                'Origin': 'https://rakutensouba.netlify.app'
            }
        });

        // formatVersion=2 では response.data.items (小文字) になる場合が多いが、
        // RWS (old) では Items (大文字) だった。念のため両方チェック。
        const items = response.data.items || response.data.Items || [];
        
        // 売り切れ商品のフィルタリング (availability === 0)
        // 注意: APIによってはレスポンスにavailabilityが含まれない場合があるため、
        // 取得したアイテムをそのまま返すか、フィルタリングを行う。
        res.json({ items });

    } catch (error) {
        console.error('Rakuten API Error:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: '楽天APIの検索に失敗しました。' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
