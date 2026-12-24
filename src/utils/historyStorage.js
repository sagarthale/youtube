
const HISTORY_KEY = "youtube_history";

export const addToHistory = (video) => {
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

  const updatedHistory = [
    video,
    ...history.filter((item) => item.id !== video.id),
  ];

  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
};

export const getHistory = () => {
  return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
};

export const removeFromHistory = (videoId) => {
  const history = getHistory();

  const updatedHistory = history.filter(
    (item) => item.id !== videoId
  );

  localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
};

export const clearHistory = () => {
  localStorage.removeItem(HISTORY_KEY);
};
