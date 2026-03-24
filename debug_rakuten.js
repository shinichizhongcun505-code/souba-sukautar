const axios = require('axios');
require('dotenv').config();

async function testVariations() {
    const rakutenUrl = `https://openapi.rakuten.co.jp/ichibams/api/IchibaItem/Search/20220601`;
    const params = {
        applicationId: process.env.RAKUTEN_APP_ID,
        accessKey: process.env.RAKUTEN_ACCESS_KEY,
        keyword: '時計', 
        hits: 1,
        formatVersion: 2
    };

    const variations = [
        { name: "With Trailing Slash", referer: 'https://rakutensouba.netlify.app/', origin: 'https://rakutensouba.netlify.app' },
        { name: "Without Trailing Slash", referer: 'https://rakutensouba.netlify.app', origin: 'https://rakutensouba.netlify.app' },
        { name: "Referer Only (Slash)", referer: 'https://rakutensouba.netlify.app/' },
        { name: "Referer Only (No Slash)", referer: 'https://rakutensouba.netlify.app' }
    ];

    for (const v of variations) {
        try {
            console.log(`Testing: ${v.name}`);
            const headers = {};
            if (v.referer) headers['Referer'] = v.referer;
            if (v.origin) headers['Origin'] = v.origin;

            const response = await axios.get(rakutenUrl, { params, headers });
            console.log(`SUCCESS: ${v.name}`);
            return; // stop if success
        } catch (error) {
            console.error(`FAILED: ${v.name} - ${error.response ? JSON.stringify(error.response.data) : error.message}`);
        }
    }
}

testVariations();
