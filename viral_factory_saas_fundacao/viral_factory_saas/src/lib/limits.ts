// Regras de franquia sugeridas. O backend deve ser a única autoridade ao reservar gerações.
export const PLANS = {
  free: { monthlyVideos: 60, dailyVideos: 2 },
  essential: { monthlyVideos: 90, dailyVideos: 3 },
  creator: { monthlyVideos: 180, dailyVideos: 6 },
  pro: { monthlyVideos: 360, dailyVideos: 12 },
  studio: { monthlyVideos: 700, dailyVideos: 25 },
  intensive: { monthlyVideos: null, dailyVideos: 40, fairUse: true },
} as const;
