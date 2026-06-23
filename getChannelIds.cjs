const https = require('https');
const getChannelId = (handle) => {
  return new Promise((resolve) => {
    https.get('https://www.youtube.com/' + handle, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/<meta itemprop="channelId" content="([^"]+)">/);
        if (match) resolve(match[1]);
        else resolve('Not found');
      });
    }).on('error', () => resolve('Error'));
  });
};

(async () => {
  console.log('Polimer News:', await getChannelId('@PolimerNews'));
  console.log('Thanthi TV:', await getChannelId('@ThanthiTV'));
  console.log('Sun News:', await getChannelId('@Sunnewstamil'));
  console.log('News18 Tamil Nadu:', await getChannelId('@News18TamilNadu'));
  console.log('News7 Tamil:', await getChannelId('@News7Tamil'));
  console.log('Puthiya Thalaimurai:', await getChannelId('@PuthiyaThalaimuraiTV'));
  console.log('Kalaignar Seithigal:', await getChannelId('@KalaignarNews'));
  console.log('Sathiyam TV:', await getChannelId('@SathiyamTV'));
  console.log('Jaya Plus:', await getChannelId('@JayaPlus'));
  console.log('Raj News Tamil:', await getChannelId('@RajTelevision'));
  console.log('Malaimurasu Seithigal:', await getChannelId('@malaimurasutv'));
})();
