
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import userInstance from "../utils/userInstance";

const Comment = ({ comments, videoId }) => {
  const accessToken = useSelector((state) => state.token.accessToken);

  const [commentText, setCommentText] = useState("");
  const [commentList, setCommentList] = useState(comments);
  const [myChannelId, setMyChannelId] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    setCommentList(comments);
  }, [comments]);

  useEffect(() => {
    if (!accessToken) return;

    const getMyChannel = async () => {
      try {
        const response = await userInstance.get("/channels", {
          params: {
            part: "id",
            mine: true,
          },
        });

        setMyChannelId(response.data.items[0].id);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    getMyChannel();
  }, [accessToken]);

  const addCommentHandler = async () => {
    if (!commentText.trim() || !accessToken) return;

    try {
      if (editId) {
        const response = await userInstance.put(
          "/comments",
          {
            id: editId,
            snippet: {
              textOriginal: commentText,
            },
          },
          {
            params: { part: "snippet" },
          }
        );

        console.log(response);

        setCommentList((prev) =>
          prev.map((item) =>
            item.snippet.topLevelComment.id === editId
              ? {
                  ...item,
                  snippet: {
                    ...item.snippet,
                    topLevelComment: response.data,
                  },
                }
              : item
          )
        );

        setEditId(null);
      } else {
        const response = await userInstance.post(
          "/commentThreads",
          {
            snippet: {
              videoId,
              topLevelComment: {
                snippet: {
                  textOriginal: commentText,
                },
              },
            },
          },
          {
            params: { part: "snippet" },
          }
        );

        setCommentList((prev) => [response.data, ...prev]);
      }

      setCommentText("");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const editCommentHandler = (comment) => {
    setEditId(comment.id);
    setCommentText(
      comment.snippet.textOriginal || comment.snippet.textDisplay
    );
  };

  const deleteCommentHandler = async (commentId) => {
    try {
      await userInstance.delete("/comments", {
        params: { id: commentId },
      });

      setCommentList((prev) =>
        prev.filter(
          (item) => item.snippet.topLevelComment.id !== commentId
        )
      );
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const likeCommentHandler = async (commentId) => {
    const selectedComment = commentList.find(
      (item) => item.snippet.topLevelComment.id === commentId
    );

    const currentRating =
      selectedComment.snippet.topLevelComment.snippet.viewerRating;

    const newRating = currentRating === "like" ? "dislike" : "like";

    try {
      const response = await userInstance.put(
        "/comments",
        {
          id: commentId,
          snippet: {
            viewerRating: newRating,
          },
        },
        {
          params: { part: "snippet" },
        }
      );

      setCommentList((prev) =>
        prev.map((item) =>
          item.snippet.topLevelComment.id === commentId
            ? {
                ...item,
                snippet: {
                  ...item.snippet,
                  topLevelComment: response.data,
                },
              }
            : item
        )
      );
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="comments-section">
      <input
        type="text"
        placeholder="Write a comment..."
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
      />

      <button onClick={addCommentHandler} disabled={!accessToken}>
        {editId ? "Update Comment" : "Post Comment"}
      </button>

      {commentList.map((item) => {
        const comment = item.snippet.topLevelComment;

        return (
          <div className="comment" key={item.id}>
            <h4>{comment.snippet.authorDisplayName}</h4>

            <p>{comment.snippet.textDisplay}</p>

            <div className="comment-actions">
              <button
                className="comment-btn"
                disabled={!accessToken || !comment.snippet.canRate}
                onClick={() => likeCommentHandler(comment.id)}
              >
                {comment.snippet.viewerRating === "like" ? "❤️" : "🤍"}
                {comment.snippet.likeCount || 0}
              </button>

              {myChannelId === comment.snippet.authorChannelId?.value && (
                <>
                  <button
                    className="comment-btn"
                    onClick={() => editCommentHandler(comment)}
                  >
                    Edit
                  </button>

                  <button
                    className="comment-btn"
                    onClick={() => deleteCommentHandler(comment.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Comment;
