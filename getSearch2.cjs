const https = require('https');
const getSearchId = (query) => {
  return new Promise((resolve) => {
    https.get('https://www.youtube.com/results?search_query=' + encodeURIComponent(query + ' Live Stream'), { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        // Find the first video ID from search results
        const match = data.match(/"videoId":"([^"]{11})"/);
        if (match) resolve(match[1]);
        else resolve(null);
      });
    }).on('error', () => resolve(null));
  });
};

(async () => {
  console.log('Puthiya Thalaimurai:', await getSearchId('Puthiya Thalaimurai'));
  console.log('Kalaignar Seithigal:', await getSearchId('Kalaignar Seithigal'));
  console.log('Sathiyam TV:', await getSearchId('Sathiyam TV'));
  console.log('Jaya Plus:', await getSearchId('Jaya Plus'));
  console.log('Malaimurasu:', await getSearchId('Malaimurasu Seithigal'));
})();
