const trendsMockData = [
  {
    platform: "instagram",
    type: "Reel",
    title: "#GreenEnergyChallenge",
    meta: "Viral Reels",
    sentiment: "positive",
    category: "Energy",
    summary: "Users are sharing creative eco-friendly energy hacks. Momentum fueled by brands and influencers joining the hashtag.",
    score: 88
  },
  {
    platform: "twitter",
    type: "Hashtag",
    title: "#TechElection2025",
    meta: "Trending Hashtag",
    sentiment: "neutral",
    category: "Politics",
    summary: "Debate surges as election draws closer; mix of analysis, memes, and candidate engagement. Growth predicted near major debates.",
    score: 78
  },
  {
    platform: "youtube",
    type: "Video",
    title: "AI DIY Builds",
    meta: "Viral Video",
    sentiment: "positive",
    category: "Tech",
    summary: "Tutorials for building DIY home robots with AI trending, boosted by influencers and tech blogs. Expected to grow next week.",
    score: 91
  },
  {
    platform: "google",
    type: "Search Trend",
    title: "Crypto Regulation News",
    meta: "News Topic",
    sentiment: "negative",
    category: "Finance",
    summary: "Spike in searches after new policies announced. Sentiment mostly caution and concern; volatility in related markets.",
    score: 62
  }
];

function renderCards(platform=null) {
  const container = document.getElementById('trend-cards');
  container.innerHTML = "";
  let data = trendsMockData;
  if (platform) {
    data = data.filter(trend=>trend.platform === platform);
  }
  data.forEach(trend => {
    const card = document.createElement('div');
    card.className = 'trend-card';
    card.innerHTML = `
      <div class="trend-title">${trend.title}</div>
      <div class="trend-meta">${trend.meta} <span>(${trend.type})</span></div>
      <div class="trend-sentiment ${trend.sentiment}">
        Sentiment: ${trend.sentiment.charAt(0).toUpperCase() + trend.sentiment.slice(1)}
      </div>
      <div class="trend-category">Category: ${trend.category}</div>
      <div class="ai-summary">
        AI Insight: ${trend.summary}
      </div>
    `;
    container.appendChild(card);
  });
}

document.querySelectorAll('.platform-filters button').forEach(btn=>{
  btn.addEventListener('click', () => {
    document.querySelectorAll('.platform-filters button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderCards(btn.getAttribute('data-platform'));
  });
});

renderCards();
