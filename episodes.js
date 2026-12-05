// Add each new episode at the top of this list.
// 1. Put the thumbnail in thumbnails/ (example: thumbnails/dos-w2e1.jpg).
// 2. Copy an entry below and fill in the episode, title, and thumbnail.
// 3. Paste the video link into url. Leave "" until you have it.
// 4. Keep series: "stories" for Day One Stories episodes. Entries without it
//    are shown under "From the Day One Cafe archive".
// 5. Commit and push. The site updates on GitHub Pages.

const episodes = [
  {
    episode: "Day One Stories · Week 1 · 5",
    series: "stories",
    title: "POC vs Prototype vs MVP",
    thumbnail: "thumbnails/dos-w1e5.jpg",
    url: "https://lnkd.in/p/gjzRj_kE",
  },
  {
    episode: "Day One Stories · Week 1 · 4",
    series: "stories",
    title: "Usability Testing",
    thumbnail: "thumbnails/dos-w1e4.jpg",
    url: "https://lnkd.in/p/g3_Q4T7P",
  },
  {
    episode: "Day One Stories · Week 1 · 3",
    series: "stories",
    title: "Low Fidelity vs High Fidelity",
    thumbnail: "thumbnails/dos-w1e3.jpg",
    url: "https://lnkd.in/p/gfHQvV83",
  },
  {
    episode: "Day One Stories · Week 1 · 2",
    series: "stories",
    title: "MVP vs MLP vs MMP",
    thumbnail: "thumbnails/dos-w1e2.jpg",
    url: "https://lnkd.in/p/gNdiJUZY",
  },
  {
    episode: "Day One Stories · Week 1 · 1",
    series: "stories",
    title: "Minimum Viable Product",
    thumbnail: "thumbnails/dos-w1e1.jpg",
    url: "https://lnkd.in/p/gwvzCiEf",
  },
  {
    episode: "Week 5 · 5",
    title: "Customer Discovery (Part-2)",
    thumbnail: "thumbnails/w5e5.jpg",
    url: "https://lnkd.in/p/g2DM97qR",
  },
  {
    episode: "Week 5 · 4",
    title: "Customer Discovery (Part-1)",
    thumbnail: "thumbnails/w5e4.jpg",
    url: "https://lnkd.in/p/gEZwBcnF",
  },
  {
    episode: "Week 5 · 3",
    title: "Anatomy of Video",
    thumbnail: "thumbnails/w5e3.jpg",
    url: "https://lnkd.in/p/g5tK3wkR",
  },
  {
    episode: "Week 5 · 2",
    title: "Funnel Analysis",
    thumbnail: "thumbnails/w5e2.jpg",
    url: "https://lnkd.in/p/gjyPZvpH",
  },
  {
    episode: "Week 5 · 1",
    title: "What Are the Success Metrics?",
    thumbnail: "thumbnails/w5e1.jpg",
    url: "https://lnkd.in/p/gqMsygtv",
  },
  {
    episode: 20,
    title: "Concierge MVP vs Wizard of Oz MVP",
    thumbnail: "thumbnails/episode-20.jpg",
    url: "https://lnkd.in/p/gA4EJF5p",
  },
  {
    episode: 19,
    title: "Fake Door Test",
    thumbnail: "thumbnails/episode-19.jpg",
    url: "https://lnkd.in/p/gHDMca7M",
  },
  {
    episode: 18,
    title: "Assumption Mapping",
    thumbnail: "thumbnails/episode-18.jpg",
    url: "https://lnkd.in/p/gu3BYfmF",
  },
  {
    episode: 17,
    title: "Riskiest Assumption Test (RAT)",
    thumbnail: "thumbnails/episode-17.jpg",
    url: "https://lnkd.in/p/gH7DsHm5",
  },
  {
    episode: 16,
    title: "Painkiller vs Vitamin",
    thumbnail: "thumbnails/episode-16.jpg",
    url: "https://lnkd.in/p/gmAwqJ2r",
  },
  {
    episode: 15,
    title: "Value Proposition vs Product Positioning vs Product Differentiation",
    thumbnail: "thumbnails/episode-15.jpg",
    url: "https://lnkd.in/p/gYHteT9F",
  },
  {
    episode: 14,
    title: "Product Differentiation",
    thumbnail: "thumbnails/episode-14.jpg",
    url: "https://lnkd.in/p/gCYNYVA7",
  },
  {
    episode: 13,
    title: "Product Positioning",
    thumbnail: "thumbnails/episode-13.jpg",
    url: "https://lnkd.in/p/gJKGGbam",
  },
  {
    episode: 12,
    title: "Value Proposition",
    thumbnail: "thumbnails/episode-12.jpg",
    url: "https://lnkd.in/p/gdSXwGuD",
  },
  {
    episode: 11,
    title: "Problem-Solution Fit",
    thumbnail: "thumbnails/episode-11.jpg",
    url: "https://lnkd.in/p/gDrNEkUs",
  },
  {
    episode: 10,
    title: "JTBD (Jobs To Be Done)",
    thumbnail: "thumbnails/episode-10.jpg",
    url: "https://lnkd.in/p/grbBkZkY",
  },
  {
    episode: 9,
    title: "Empathy Mapping",
    thumbnail: "thumbnails/episode-9.jpg",
    url: "https://lnkd.in/p/g4B7qxcH",
  },
  {
    episode: 8,
    title: "Customer Discovery",
    thumbnail: "thumbnails/episode-8.jpg",
    url: "https://lnkd.in/p/gWFhCCWc",
  },
  {
    episode: 7,
    title: "ICP (Ideal Customer Profile)",
    thumbnail: "thumbnails/episode-7.jpg",
    url: "https://lnkd.in/p/gTd6u3Xu",
  },
  {
    episode: 6,
    title: "Market Segmentation",
    thumbnail: "thumbnails/episode-6.jpg",
    url: "https://lnkd.in/p/gbQPMZgy",
  },
  {
    episode: 5,
    title: "Competitive Analysis",
    thumbnail: "thumbnails/episode-5.jpg",
    url: "https://lnkd.in/p/g2wSwiJW",
  },
  {
    episode: 4,
    title: "Market Research (Part-2)",
    thumbnail: "thumbnails/episode-4.jpg",
    url: "https://lnkd.in/p/gjwXazUt",
  },
  {
    episode: 3,
    title: "Market Research (Part-1)",
    thumbnail: "thumbnails/episode-3.jpg",
    url: "https://lnkd.in/p/gAPMm3dr",
  },
  {
    episode: 2,
    title: "Problem Validation",
    thumbnail: "thumbnails/episode-2.jpg",
    url: "https://lnkd.in/p/edvgygsE",
  },
  {
    episode: 1,
    title: "Opportunity Recognition",
    thumbnail: "thumbnails/episode-1.png",
    url: "https://lnkd.in/p/gdWCcRKt",
  },
];
