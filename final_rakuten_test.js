const axios = require('axios');
require('dotenv').config();

async function testFinal() {
    const rakutenUrl = `https://openapi.rakuten.co.jp/ichibams/api/IchibaItem/Search/20220601`;
    const params = {
        applicationId: process.env.RAKUTEN_APP_ID,
        accessKey: process.env.RAKUTEN_ACCESS_KEY,
        keyword: '時計', 
        hits: 1,
        formatVersion: 2
    };

    const config = {
        headers: {
            'Referer': 'https://rakutensouba.netlify.app',
            'Origin': 'https://rakutensouba.netlify.app'
        }
    };

    try {
        console.log("Testing without trailing slash...");
        const response = await axios.get(rakutenUrl, { params, ...config });
        console.log("SUCCESS! Data retrieved:");
        console.log(JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error(`FAILED: ${error.response ? error.response.status : 'No Response'}: ${error.response ? JSON.stringify(error.response.data) : error.message}`);
    }
}

setTimeout(testFinal, 2000); // Wait 2 seconds for rate limit to reset
