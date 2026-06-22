import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaComments,
  FaSpinner
} from "react-icons/fa";

import { getHistory } from "../services/api";

export default function ChatHistory() {

  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadHistory();

  }, []);

  const loadHistory = async () => {

    try {

      setLoading(true);

      const data = await getHistory();

      if (Array.isArray(data)) {

        const sorted = [...data]

          .sort(

            (a, b) =>

              new Date(b.created_at) -

              new Date(a.created_at)

          )

          .slice(0, 10);

        setHistory(sorted);

      } else {

        setHistory([]);

      }

    } catch (err) {

      console.error(err);

      toast.error("Unable to load chat history.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="chat-history">

      <h3>

        <FaComments />

        <span style={{ marginLeft: "8px" }}>

          Recent Chats

        </span>

      </h3>

      {

        loading ? (

          <div className="history-empty">

            <FaSpinner
              className="spin"
              size={26}
            />

            <p>Loading...</p>

          </div>

        ) : history.length === 0 ? (

          <div className="history-empty">

            No conversations yet.

          </div>

        ) : (

          history.map((chat) => (

            <div

              key={chat.id}

              className="history-item"

            >

              <div className="history-title">

                {

                  chat.title ||

                  "Untitled Chat"

                }

              </div>

              <div className="history-date">

                {

                  chat.created_at

                    ? new Date(

                        chat.created_at

                      ).toLocaleString()

                    : "-"

                }

              </div>

            </div>

          ))

        )

      }

    </div>

  );

}