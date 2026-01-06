import React, { useEffect, useState } from "react";
import axios from "axios";

function MessageList() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          "https://accijob-pager-default-rtdb.asia-southeast1.firebasedatabase.app/message.json"
        );

        if (res.data) {
          const arr = Object.entries(res.data)
            .map(([id, msg]) => ({ id, ...msg }))
            .reverse()
            .slice(0, 5);

          setMessages(arr);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchMessages();

    // 🔁 AUTO REFRESH EVERY 2 SECONDS
    const interval = setInterval(fetchMessages, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="message-container">
      {messages.map((msg) => (
        <div className="message-card" key={msg.id}>
          <div className="user-name">{msg.name}</div>
          <div className="user-message">{msg.message}</div>
        </div>
      ))}
    </div>
  );
}

export default MessageList;
