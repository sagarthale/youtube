import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LikeVideo from "../Pages/LikeVideo";
import Comment from "../Pages/Comment";
import publicInstance from "../utils/publicInstance";
import userInstance from "../utils/userInstance";
import Subcribe from "../Pages/Subcribe";
import RecomdedVideo from "../componets/RecomdedVideo";
import { addToHistory } from "../utils/historyStorage";

const Video = () => {

  const { Id } = useParams();

  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);

  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await publicInstance.get(
          "/videos",
          {
            params: {
              part: "snippet,statistics,contentDetails",
              id: Id,
              key: import.meta.env.VITE_YOUTUBE_API_KEY,
            },
          },
        );

        setVideo(response.data.items[0]);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchVideo();

  }, [Id]);

  useEffect(() => {
  if (video) {
    addToHistory(video);
  }
}, [video]);

  useEffect(() => {
  const fetchComments = async () => {
    try {
      const response = await userInstance.get("/commentThreads", {
        params: {
          part: "snippet,replies",
          videoId: Id,
          maxResults: 20,
          textFormat: "plainText",
        },
      });

      const threads = response.data.items || [];

      console.log(
  "COMMENT DETAILS:",
  threads.map((item) => ({
    id: item.snippet.topLevelComment.id,
    text: item.snippet.topLevelComment.snippet.textDisplay,
    totalReplyCount: item.snippet.totalReplyCount,
    replies: item.replies,
  }))
);

      const updatedComments = await Promise.all(
        threads.map(async (item) => {
          const commentId = item.snippet.topLevelComment.id;

          if (item.snippet.totalReplyCount === 0) {
            return item;
          }

          try {
            const replyResponse = await userInstance.get("/comments", {
              params: {
                part: "snippet",
                parentId: commentId,
                maxResults: 100,
                textFormat: "plainText",
              },
            });

            return {
              ...item,
              replies: {
                comments: replyResponse.data.items || [],
              },
            };
          } catch (error) {
            console.log(error.response?.data || error.message);
            return item;
          }
        })
      );

      setComments(updatedComments);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  fetchComments();
}, [Id]);

  if (!video) return <p>Loading...</p>;

  return (
    <div className="video-page">

      <div className="video-content-layout">

        <div className="video-main">

          <div className="video-player">
            <iframe
              src={`https://www.youtube.com/embed/${Id}`}
              title="YouTube video player"
              allowFullScreen
            ></iframe>
          </div>

          <h2 className="video-title">{video.snippet.title}</h2>

          <div className="video-actions">

            <div className="channel-info">

              <div className="channel-avatar">
                {video.snippet.channelTitle}
              </div>

              <div>
                <h4>{video.snippet.channelTitle}</h4>
                <p>Channel</p>
              </div>

              <Subcribe channelId={video.snippet.channelId} />

            </div>

            <LikeVideo video={video} />

          </div>

          <div className="video-description">

            <p>{video.statistics.viewCount} views</p>

            <p className={showMore ? "description expanded" : "description"}>
              {video.snippet.description}
            </p>

            <button
              className="show-more"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "Show less" : "Show more"}
            </button>

          </div>

          <Comment
            comments={comments}
            videoId={Id}
          />

        </div>

        <div className="video-sidebar">

          <RecomdedVideo
            title={video.snippet.title}
            currentVideoId={Id}
          />

        </div>

      </div>

    </div>
  );
};

export default Video;