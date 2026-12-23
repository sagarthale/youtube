import  { useEffect, useState } from "react";
import publicInstance from "../utils/publicInstance";
import { useNavigate } from "react-router-dom";
                                                        
const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null)
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await publicInstance.get(
          "/search",
          {
            params: {
              part: "snippet",
              q: "hindi",
              regionCode: "IN",
              type: "video",
              maxResults: 20,
              key:
                import.meta.env.VITE_YOUTUBE_API_KEY,
            },
          }
        );

        setVideos(response.data.items );
        console.log(response.data.items)
      } catch (err) {
        console.error("Error fetching videos:", err);
        setError(err.response.data.error.message );
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <ul className="video-grid">
        {videos.map((item) => {
          const videoId = item.id.videoId;
          const title = item.snippet.title ;
          const channelTitle = item.snippet.channelTitle ;
          const thumbnail =
            item.snippet.thumbnails.default.url;

          return (
            <li
              key={videoId}
              className="video-card"
              onClick={() => navigate(`/video/${videoId}`)}
            >
              {thumbnail && <img src={thumbnail} alt={title} className="card" />}
              <h4>{title}</h4>
              <p>{channelTitle}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Home;