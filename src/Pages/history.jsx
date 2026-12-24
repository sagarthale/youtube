
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHistory, removeFromHistory, clearHistory } from "../utils/historyStorage";

const History = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleRemove = (videoId) => {
    removeFromHistory(videoId);
    setHistory(getHistory());
  };

  const handleClear = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <div className="history-page">
      <div className="history-header">
        <h2>Watch History</h2>

        {history.length > 0 && (
          <button className="clear-history" onClick={handleClear}>
            Clear All History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-history">
          <h3>No videos in history</h3>
          <p>Videos you watch will appear here.</p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((video) => (
            <div className="history-card" key={video.id}>
              <div
                className="history-thumbnail"
                onClick={() => navigate(`/video/${video.id}`)}
              >
                <img
                  src={video.snippet.thumbnails.medium.url}
                  alt={video.snippet.title}
                />
              </div>

              <div
                className="history-details"
                onClick={() => navigate(`/video/${video.id}`)}
              >
                <h3>{video.snippet.title}</h3>
                <p>{video.snippet.channelTitle}</p>
              </div>

              <button
                className="remove-history"
                onClick={() => handleRemove(video.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
