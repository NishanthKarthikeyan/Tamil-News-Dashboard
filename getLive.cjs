const https = require('https');
const getLiveIdFromSearch = (query) => {
  return new Promise((resolve) => {
    https.get('https://www.youtube.com/results?search_query=' + encodeURIComponent(query + ' live'), (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
        if (match) resolve(match[1]);
        else resolve('Not found');
      });
    }).on('error', () => resolve('Error'));
  });
};

(async () => {
  console.log('Sathiyam TV:', await getLiveIdFromSearch('Sathiyam TV News live'));
  console.log('Jaya Plus:', await getLiveIdFromSearch('Jaya Plus news live'));
  console.log('Raj News Tamil:', await getLiveIdFromSearch('Raj News Tamil live'));
  console.log('Malaimurasu:', await getLiveIdFromSearch('Malaimurasu Seithigal live'));
})();
