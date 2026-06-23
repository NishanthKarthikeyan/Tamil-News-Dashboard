const https = require('https');
https.get('https://corsproxy.io/?' + encodeURIComponent('https://www.youtube.com/@PolimerNews/live'), (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const match = data.match(/rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([^"]+)"/);
    console.log(match ? match[1] : 'Not found');
  });
}).on('error', console.error);
