export const socialPlatforms = [
  // Major Social Networks
  {
    name: "Facebook",
    category: "Social Network",
    userBase: "2.9B users",
    riskLevel: "critical" as const,
    checkPatterns: ["facebook.com/", "fb.com/"],
  },
  {
    name: "Instagram",
    category: "Photo Sharing",
    userBase: "2B users",
    riskLevel: "high" as const,
    checkPatterns: ["instagram.com/", "instagr.am/"],
  },
  {
    name: "Twitter/X",
    category: "Microblogging",
    userBase: "450M users",
    riskLevel: "medium" as const,
    checkPatterns: ["twitter.com/", "x.com/"],
  },
  {
    name: "LinkedIn",
    category: "Professional",
    userBase: "900M users",
    riskLevel: "medium" as const,
    checkPatterns: ["linkedin.com/in/", "linkedin.com/pub/"],
  },
  {
    name: "TikTok",
    category: "Video Sharing",
    userBase: "1B users",
    riskLevel: "high" as const,
    checkPatterns: ["tiktok.com/@"],
  },
  {
    name: "YouTube",
    category: "Video Platform",
    userBase: "2.7B users",
    riskLevel: "medium" as const,
    checkPatterns: ["youtube.com/c/", "youtube.com/user/", "youtube.com/@"],
  },
  {
    name: "Snapchat",
    category: "Messaging",
    userBase: "750M users",
    riskLevel: "high" as const,
    checkPatterns: ["snapchat.com/add/"],
  },
  {
    name: "WhatsApp",
    category: "Messaging",
    userBase: "2B users",
    riskLevel: "critical" as const,
    checkPatterns: ["wa.me/", "whatsapp.com/"],
  },
  {
    name: "Telegram",
    category: "Messaging",
    userBase: "700M users",
    riskLevel: "medium" as const,
    checkPatterns: ["t.me/", "telegram.me/"],
  },
  {
    name: "Discord",
    category: "Gaming/Community",
    userBase: "150M users",
    riskLevel: "medium" as const,
    checkPatterns: ["discord.gg/", "discordapp.com/users/"],
  },

  // Professional Networks
  {
    name: "GitHub",
    category: "Developer",
    userBase: "100M users",
    riskLevel: "low" as const,
    checkPatterns: ["github.com/"],
  },
  {
    name: "GitLab",
    category: "Developer",
    userBase: "30M users",
    riskLevel: "low" as const,
    checkPatterns: ["gitlab.com/"],
  },
  {
    name: "Stack Overflow",
    category: "Q&A",
    userBase: "50M users",
    riskLevel: "low" as const,
    checkPatterns: ["stackoverflow.com/users/"],
  },
  {
    name: "Behance",
    category: "Creative",
    userBase: "20M users",
    riskLevel: "low" as const,
    checkPatterns: ["behance.net/"],
  },
  {
    name: "Dribbble",
    category: "Design",
    userBase: "12M users",
    riskLevel: "low" as const,
    checkPatterns: ["dribbble.com/"],
  },

  // Dating & Social
  {
    name: "Tinder",
    category: "Dating",
    userBase: "75M users",
    riskLevel: "high" as const,
    checkPatterns: ["tinder.com/@"],
  },
  {
    name: "Bumble",
    category: "Dating",
    userBase: "42M users",
    riskLevel: "high" as const,
    checkPatterns: ["bumble.com/"],
  },
  {
    name: "Match.com",
    category: "Dating",
    userBase: "30M users",
    riskLevel: "high" as const,
    checkPatterns: ["match.com/"],
  },
  {
    name: "eHarmony",
    category: "Dating",
    userBase: "10M users",
    riskLevel: "medium" as const,
    checkPatterns: ["eharmony.com/"],
  },

  // Content & Media
  {
    name: "Reddit",
    category: "Forum",
    userBase: "430M users",
    riskLevel: "medium" as const,
    checkPatterns: ["reddit.com/user/", "reddit.com/u/"],
  },
  {
    name: "Pinterest",
    category: "Visual Discovery",
    userBase: "450M users",
    riskLevel: "low" as const,
    checkPatterns: ["pinterest.com/", "pinterest.co.uk/"],
  },
  {
    name: "Tumblr",
    category: "Microblogging",
    userBase: "135M users",
    riskLevel: "medium" as const,
    checkPatterns: ["tumblr.com/"],
  },
  {
    name: "Medium",
    category: "Publishing",
    userBase: "120M users",
    riskLevel: "low" as const,
    checkPatterns: ["medium.com/@"],
  },
  {
    name: "Quora",
    category: "Q&A",
    userBase: "400M users",
    riskLevel: "low" as const,
    checkPatterns: ["quora.com/profile/"],
  },

  // Gaming
  {
    name: "Steam",
    category: "Gaming",
    userBase: "120M users",
    riskLevel: "low" as const,
    checkPatterns: ["steamcommunity.com/id/", "steamcommunity.com/profiles/"],
  },
  {
    name: "Twitch",
    category: "Streaming",
    userBase: "140M users",
    riskLevel: "medium" as const,
    checkPatterns: ["twitch.tv/"],
  },
  {
    name: "Xbox Live",
    category: "Gaming",
    userBase: "100M users",
    riskLevel: "low" as const,
    checkPatterns: ["xbox.com/"],
  },
  {
    name: "PlayStation Network",
    category: "Gaming",
    userBase: "110M users",
    riskLevel: "low" as const,
    checkPatterns: ["playstation.com/"],
  },

  // Music & Entertainment
  {
    name: "Spotify",
    category: "Music",
    userBase: "450M users",
    riskLevel: "low" as const,
    checkPatterns: ["open.spotify.com/user/"],
  },
  {
    name: "SoundCloud",
    category: "Music",
    userBase: "76M users",
    riskLevel: "low" as const,
    checkPatterns: ["soundcloud.com/"],
  },
  {
    name: "Last.fm",
    category: "Music",
    userBase: "30M users",
    riskLevel: "low" as const,
    checkPatterns: ["last.fm/user/"],
  },

  // Regional/International
  {
    name: "WeChat",
    category: "Messaging",
    userBase: "1.3B users",
    riskLevel: "high" as const,
    checkPatterns: ["wechat.com/"],
  },
  {
    name: "Weibo",
    category: "Microblogging",
    userBase: "550M users",
    riskLevel: "medium" as const,
    checkPatterns: ["weibo.com/"],
  },
  {
    name: "VKontakte",
    category: "Social Network",
    userBase: "100M users",
    riskLevel: "medium" as const,
    checkPatterns: ["vk.com/"],
  },
  {
    name: "Odnoklassniki",
    category: "Social Network",
    userBase: "45M users",
    riskLevel: "medium" as const,
    checkPatterns: ["ok.ru/"],
  },

  // Business & Finance
  {
    name: "AngelList",
    category: "Startup",
    userBase: "8M users",
    riskLevel: "low" as const,
    checkPatterns: ["angel.co/"],
  },
  {
    name: "Crunchbase",
    category: "Business",
    userBase: "75M users",
    riskLevel: "low" as const,
    checkPatterns: ["crunchbase.com/person/"],
  },

  // Niche Platforms
  {
    name: "Flickr",
    category: "Photo Sharing",
    userBase: "90M users",
    riskLevel: "low" as const,
    checkPatterns: ["flickr.com/people/"],
  },
  {
    name: "DeviantArt",
    category: "Art Community",
    userBase: "45M users",
    riskLevel: "low" as const,
    checkPatterns: ["deviantart.com/"],
  },
  {
    name: "Goodreads",
    category: "Books",
    userBase: "90M users",
    riskLevel: "low" as const,
    checkPatterns: ["goodreads.com/user/"],
  },
  {
    name: "Strava",
    category: "Fitness",
    userBase: "100M users",
    riskLevel: "medium" as const,
    checkPatterns: ["strava.com/athletes/"],
  },
  {
    name: "MyFitnessPal",
    category: "Health",
    userBase: "200M users",
    riskLevel: "medium" as const,
    checkPatterns: ["myfitnesspal.com/profile/"],
  },

  // Professional Services
  {
    name: "Upwork",
    category: "Freelancing",
    userBase: "18M users",
    riskLevel: "low" as const,
    checkPatterns: ["upwork.com/freelancers/"],
  },
  {
    name: "Fiverr",
    category: "Freelancing",
    userBase: "4M users",
    riskLevel: "low" as const,
    checkPatterns: ["fiverr.com/"],
  },

  // Forums & Communities
  {
    name: "4chan",
    category: "Anonymous Forum",
    userBase: "22M users",
    riskLevel: "high" as const,
    checkPatterns: ["4chan.org/"],
  },
  {
    name: "8kun",
    category: "Anonymous Forum",
    userBase: "1M users",
    riskLevel: "high" as const,
    checkPatterns: ["8kun.top/"],
  },

  // Messaging Apps
  {
    name: "Signal",
    category: "Secure Messaging",
    userBase: "40M users",
    riskLevel: "low" as const,
    checkPatterns: ["signal.org/"],
  },
  {
    name: "Viber",
    category: "Messaging",
    userBase: "260M users",
    riskLevel: "medium" as const,
    checkPatterns: ["viber.com/"],
  },

  // Video Platforms
  {
    name: "Vimeo",
    category: "Video Platform",
    userBase: "200M users",
    riskLevel: "low" as const,
    checkPatterns: ["vimeo.com/"],
  },
  {
    name: "Dailymotion",
    category: "Video Platform",
    userBase: "300M users",
    riskLevel: "low" as const,
    checkPatterns: ["dailymotion.com/"],
  },
];