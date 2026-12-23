import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import userInstance from "../utils/userInstance";

const Subcribe = ({ channelId }) => {
  const accessToken = useSelector((state) => state.token.accessToken);

  const [subscribed, setSubscribed] = useState(false);
  const [subscriptionId, setSubscriptionId] = useState("");
 
  useEffect(() => {
    if (!accessToken || !channelId) return;

    const checkSubscription = async () => {
      try {
        const response = await userInstance.get(
          "/subscriptions",
          {
            params: {
              part: "snippet",
              mine: true,
              forChannelId: channelId,
            },
          }
        );

        if (response.data.items.length > 0) {
          setSubscribed(true);
          setSubscriptionId(response.data.items[0].id);
        } else {
          setSubscribed(false);
          setSubscriptionId("");
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    checkSubscription();
  }, [accessToken, channelId]);

  const subscribeHandler = async () => {
    try {
      if (subscribed) {
        await userInstance.delete(
          "/subscriptions",
          {
            params: {
              id: subscriptionId,
            },
          }
        );

        setSubscribed(false);
        setSubscriptionId("");
      } else {
        const response = await userInstance.post(
          "/subscriptions",
          {
            snippet: {
              resourceId: {
                kind: "youtube#channel",
                channelId: channelId,
              },
            },
          },
          {
            params: {
              part: "snippet",
            },
          }
        );

        setSubscribed(true);
        setSubscriptionId(response.data.id);
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="subscribe-container">
      <button
        className={`subscribe-btn ${subscribed ? "subscribed" : ""}`}
        onClick={subscribeHandler}
        disabled={!accessToken}
      >
        {subscribed ? "Subscribed" : "Subscribe"}
      </button>
    </div>
  );
};

export default Subcribe;
