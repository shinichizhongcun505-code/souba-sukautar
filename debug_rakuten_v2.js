const axios = require('axios');
require('dotenv').config();

async function testExhaustive() {
    const rakutenUrl = `https://openapi.rakuten.co.jp/ichibams/api/IchibaItem/Search/20220601`;
    const params = {
        applicationId: process.env.RAKUTEN_APP_ID,
        accessKey: process.env.RAKUTEN_ACCESS_KEY,
        keyword: '時計', 
        hits: 1,
        formatVersion: 2
    };

    const variations = [
        { name: "Portal Exact (R with /, O without /)", referer: 'https://rakutensouba.netlify.app/', origin: 'https://rakutensouba.netlify.app' },
        { name: "Portal Both with /", referer: 'https://rakutensouba.netlify.app/', origin: 'https://rakutensouba.netlify.app/' },
        { name: "Portal Both without /", referer: 'https://rakutensouba.netlify.app', origin: 'https://rakutensouba.netlify.app' },
        { name: "HTTP Version", referer: 'http://rakutensouba.netlify.app/', origin: 'http://rakutensouba.netlify.app' },
        { name: "Localhost fallback", referer: 'http://localhost:3000/', origin: 'http://localhost:3000' }
    ];

    for (const v of variations) {
        try {
            const headers = {
                'Referer': v.referer,
                'Origin': v.origin
            };
            const response = await axios.get(rakutenUrl, { params, headers });
            console.log(`SUCCESS: ${v.name}`);
            return;
        } catch (error) {
            console.error(`FAILED: ${v.name} - ${error.response ? error.response.status : 'No Response'}: ${error.response ? JSON.stringify(error.response.data) : error.message}`);
        }
    }
}

testExhaustive();
