const axios = require('axios');
require('dotenv').config();

async function testRakuten() {
    const rakutenUrl = `https://openapi.rakuten.co.jp/ichibams/api/IchibaItem/Search/20220601`;
    const params = {
        applicationId: process.env.RAKUTEN_APP_ID,
        accessKey: process.env.RAKUTEN_ACCESS_KEY,
        keyword: '時計', 
        availability: 1,
        sort: '-updateTimestamp',
        hits: 1,
        formatVersion: 2
    };

    try {
        const response = await axios.get(rakutenUrl, { 
            params,
            headers: { 
                'Referer': 'https://rakutensouba.netlify.app/',
                'Origin': 'https://rakutensouba.netlify.app'
            }
        });
        console.log(JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

testRakuten();
