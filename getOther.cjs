const https = require('https');
const getLiveId = (url) => {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([^"]+)"/);
        if (match) resolve(match[1]);
        else resolve(null);
      });
    }).on('error', () => resolve(null));
  });
};

(async () => {
  console.log('News J:', await getLiveId('https://www.youtube.com/@NewsJ/live'));
  console.log('Vendhar TV:', await getLiveId('https://www.youtube.com/@Vendhartv/live'));
})();
