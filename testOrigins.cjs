const https = require('https');
https.get('https://api.allorigins.win/get?url=' + encodeURIComponent('https://www.youtube.com/@PuthiyaThalaimuraiTV/live'), (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      const html = json.contents;
      const match = html.match(/rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([^"]+)"/);
      console.log(match ? match[1] : 'Not found');
    } catch(e) {
      console.log('Error parsing JSON');
    }
  });
}).on('error', console.error);
