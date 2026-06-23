

// Using direct videoIds because YouTube blocks channelId embeds for these channels.
const CHANNELS = [
  {
    name: "Polimer News",
    videoId: "OyQknCqkAOo"
  },
  {
    name: "Thanthi TV",
    videoId: "n_1Yqc5ev4Y"
  },
  {
    name: "Sun News",
    videoId: "E4lRkun5zOA"
  },
  {
    name: "News18 Tamil Nadu",
    videoId: "U86-BrQAung"
  },
  {
    name: "News7 Tamil",
    videoId: "dXDi-eKQt9k"
  },
  {
    name: "Puthiya Thalaimurai",
    videoId: "pkFDQL4KG9I"
  },
  {
    name: "Kalaignar Seithigal",
    videoId: "Hr9rnAQk-4w"
  },
  {
    name: "Sathiyam TV",
    videoId: "qcO9unQiiGg"
  },
  {
    name: "Jaya Plus",
    videoId: "L_jFEgwrk1s"
  },
  {
    name: "Raj News Tamil",
    videoId: "gynWNinqmjw"
  },
  {
    name: "Malaimurasu Seithigal",
    videoId: "uXuh15qCgGo"
  }
];

const ChannelCard = ({ channel, index }: { channel: { name: string, videoId?: string, channelId?: string }, index: number }) => {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173';
  const embedSrc = channel.videoId 
    ? `https://www.youtube.com/embed/${channel.videoId}?autoplay=1&mute=1&origin=${origin}`
    : `https://www.youtube.com/embed/live_stream?channel=${channel.channelId}&autoplay=1&mute=1&origin=${origin}`;

  return (
    <div className="channel-card" style={{ animationDelay: `${index * 0.08}s` }}>
      <div className="video-container">
        <iframe
          src={embedSrc}
          title={`${channel.name} Live`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="channel-info">
        <h2 className="channel-name">{channel.name}</h2>
        <div className="channel-status">
          <span className="live-dot"></span>
          LIVE
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <>
      {/* Animated Premium Background */}
      <div className="premium-bg">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
      </div>

      <div className="app-container">
        <header>
        <div className="live-badge">
          <div className="live-dot"></div>
          <span>LIVE BROADCAST</span>
        </div>
        <h1 className="title">Tamil News Dashboard</h1>
        <p className="subtitle">Watch 24/7 Live News Streams in one place</p>
      </header>

      <main>
        <div className="news-grid">
          {CHANNELS.map((channel, index) => (
            <ChannelCard key={channel.name} channel={channel} index={index} />
          ))}
        </div>
      </main>

      <footer>
        <p>
          <span>Built for free using React & YouTube Embeds. No subscriptions required.</span>
          <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
          <span>Created by <a href="https://nishanthk.site" target="_blank" rel="noopener noreferrer" className="creator-link">NISHANTH K</a></span>
        </p>
      </footer>
    </div>
    </>
  );
}

export default App;
