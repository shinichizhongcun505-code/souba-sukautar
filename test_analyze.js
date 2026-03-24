const axios = require('axios');
const fs = require('fs');
const path = require('path');

(async () => {
    try {
        console.log("Starting test with base64.txt image...");
        const base64Content = fs.readFileSync(path.join(__dirname, 'base64.txt'), 'utf8').trim();
        const fullBase64 = base64Content.startsWith('data:') ? base64Content : `data:image/jpeg;base64,${base64Content}`;
        
        const res = await axios.post('http://localhost:3000/api/analyze-image', {
            imageBase64: fullBase64
        });
        console.log("Success:", JSON.stringify(res.data, null, 2));
    } catch (e) {
        if (e.response) {
            console.error("Error Response:", JSON.stringify(e.response.data, null, 2));
        } else {
            console.error("Error:", e.message);
        }
    }
})();
