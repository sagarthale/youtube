
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import publicInstance from "../utils/publicInstance";

const Search = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.get("q");

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await publicInstance.get("/search", {
          params: {
            part: "snippet",
            q: query,
            type: "video",
            maxResults: 50,
            key: import.meta.env.VITE_YOUTUBE_API_KEY,
          },
        });

        setVideos(response.data.items);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    if (query) {
      fetchVideos();
    }
  }, [query]);

  return (
    <div>
      <ul className="video-grid">
        {videos.map((item) => {
          const videoId = item.id.videoId;
          const title = item.snippet.title;
          const channelTitle = item.snippet.channelTitle;
          const thumbnail = item.snippet.thumbnails.default.url;

          return (
            <li
              key={videoId}
              className="video-card"
              onClick={() => navigate(`/video/${videoId}`)}
            >
              {thumbnail && (
                <img src={thumbnail} alt={title} className="card" />
              )}
              <h4>{title}</h4>
              <p>{channelTitle}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Search;
