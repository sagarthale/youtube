
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import userInstance from "../utils/userInstance";

const LikeVideo = ({ video }) => {
  const accessToken = useSelector((state) => state.token.accessToken);

  const [videoRating, setVideoRating] = useState("");
    
  useEffect(() => {
    if (!accessToken) {
      setVideoRating("");
      return;
    }

    const getVideoRating = async () => {
      try {
        const response = await userInstance.get(
          "/videos/getRating",
          {
            params: {
              id: video.id,
            },
          }
        );

        setVideoRating(
          response.data.items[0].rating || "none"
        );
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    getVideoRating();
  }, [video.id, accessToken]);

  const videoLikeHandler = async () => {
    if (!accessToken) return;

    const newRating =
      videoRating === "like" ? "none" : "like";

    try {
      await userInstance.post(
        "/videos/rate",
        null,
        {
          params: {
            id: video.id,
            rating: newRating,
          },
        }
      );

      setVideoRating(newRating);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <button
      onClick={videoLikeHandler}
      disabled={!accessToken}
    >
      Like
      {videoRating === "like" ? "❤️" : "🤍"}
    </button>
  );
};

export default LikeVideo;
