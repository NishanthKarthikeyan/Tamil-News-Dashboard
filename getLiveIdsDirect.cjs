const https = require('https');

const CHANNELS = [
  { name: 'Polimer News', url: 'https://www.youtube.com/@PolimerNews/live' },
  { name: 'Thanthi TV', url: 'https://www.youtube.com/@ThanthiTV/live' },
  { name: 'Sun News', url: 'https://www.youtube.com/@Sunnewstamil/live' },
  { name: 'News18 Tamil Nadu', url: 'https://www.youtube.com/@News18TamilNadu/live' },
  { name: 'News7 Tamil', url: 'https://www.youtube.com/@News7Tamil/live' },
  { name: 'Puthiya Thalaimurai', url: 'https://www.youtube.com/@PuthiyaThalaimuraiTV/live' },
  { name: 'Kalaignar Seithigal', url: 'https://www.youtube.com/@KalaignarNews/live' },
  { name: 'Sathiyam TV', url: 'https://www.youtube.com/@SathiyamTV/live' },
  { name: 'Jaya Plus', url: 'https://www.youtube.com/@JayaPlus/live' },
  { name: 'Raj News Tamil', url: 'https://www.youtube.com/@RajTelevision/live' },
  { name: 'Malaimurasu', url: 'https://www.youtube.com/@malaimurasutv/live' }
];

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
  for (const ch of CHANNELS) {
    const id = await getLiveId(ch.url);
    console.log(`${ch.name}: ${id || 'NOT FOUND'}`);
  }
})();
