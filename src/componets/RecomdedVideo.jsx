import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import userInstance from "../utils/userInstance";

const RecomdedVideo = ({ title, currentVideoId }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!title) return;

    const fetchVideos = async () => {
      try {
        setLoading(true);

        const response = await userInstance.get("/search", {
          params: {
            part: "snippet",
            q: title,
            type: "video",
            maxResults: 10,
          },
        });

        console.log("Title:", title);
        console.log("API Response:", response.data);

        const filteredVideos = response.data.items.filter(
          (item) => item.id.videoId !== currentVideoId
        );

        console.log("Filtered Videos:", filteredVideos);

        setVideos(filteredVideos);
      } catch (error) {
        console.log(
          JSON.stringify(error.response?.data, null, 2)
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [title, currentVideoId]);

  if (loading) {
    return <p>Loading recommended videos...</p>;
  }

  return (
    <div className="recommended-container">
      {videos.length === 0 ? (
        <p>No recommended videos found.</p>
      ) : (
        videos.map((item) => (
          <div
            className="recommended-card"
            key={item.id.videoId}
            onClick={() => navigate(`/video/${item.id.videoId}`)}
          >
            <img
              src={item.snippet.thumbnails.medium.url}
              alt={item.snippet.title}
            />

            <div className="recommended-info">
              <h4>{item.snippet.title}</h4>
              <p>{item.snippet.channelTitle}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default RecomdedVideo;