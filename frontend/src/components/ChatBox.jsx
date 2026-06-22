import { useState, useEffect, useRef } from "react";

import { askQuestion } from "../services/api";

import Message from "./Message";
import Source from "./Source";
import Loader from "./Loader";

export default function ChatBox() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [source, setSource] = useState([]);

  const [loading, setLoading] = useState(false);

  const [sessionId, setSessionId] = useState("");

  const bottomRef = useRef(null);

  useEffect(() => {

    let session = localStorage.getItem(
      "chat_session_id"
    );

    if (!session) {

      session = crypto.randomUUID();

      localStorage.setItem(
        "chat_session_id",
        session
      );

    }

    setSessionId(session);

  }, []);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading]);

  const newChat = () => {

    const session = crypto.randomUUID();

    localStorage.setItem(
      "chat_session_id",
      session
    );

    setSessionId(session);

    setMessages([]);

    setSource([]);

  };

  const handleSend = async () => {

    if (!question.trim() || loading) return;

    const userQuestion = question;

    setMessages((prev) => [

      ...prev,

      {

        role: "user",

        content: userQuestion,

      },

    ]);

    setQuestion("");

    setLoading(true);

    try {

      const result = await askQuestion(

        userQuestion,

        sessionId

      );

      if (result.session_id) {

        setSessionId(result.session_id);

        localStorage.setItem(

          "chat_session_id",

          result.session_id

        );

      }

      let currentAnswer = "";

      setMessages((prev) => [

        ...prev,

        {

          role: "assistant",

          content: "",

        },

      ]);

      for (

        let i = 0;

        i < result.answer.length;

        i++

      ) {

        currentAnswer += result.answer[i];

        setMessages((prev) => {

          const copy = [...prev];

          copy[copy.length - 1] = {

            role: "assistant",

            content: currentAnswer,

          };

          return copy;

        });

        await new Promise(

          (resolve) =>

            setTimeout(resolve, 8)

        );

      }

      setSource(result.sources || []);

    }

    catch (error) {

      console.log(error);

      setMessages((prev) => [

        ...prev,

        {

          role: "assistant",

          content:

            "❌ Unable to get response from server.",

        },

      ]);

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="chat">

      <div

        style={{

          display: "flex",

          justifyContent: "space-between",

          alignItems: "center",

          marginBottom: "15px",

        }}

      >

        <h2>

          Enterprise AI Chat

        </h2>

        <button

          onClick={newChat}

        >

          New Chat

        </button>

      </div>

      <div className="messages">

        {

          messages.length === 0 && (

            <div className="welcome">

              <h1>

                🤖 Enterprise RAG Assistant

              </h1>

              <p>

                Upload your PDFs and ask intelligent questions.

              </p>

            </div>

          )

        }

        {

          messages.map((msg, index) => (

            <Message

              key={index}

              role={msg.role}

              content={msg.content}

            />

          ))

        }

        {

          loading && <Loader />

        }

        <div ref={bottomRef}></div>

      </div>

      <Source source={source} />

      <div className="input-area">

        <textarea

          rows={2}

          placeholder="Ask anything about your documents..."

          value={question}

          onChange={(e) =>

            setQuestion(e.target.value)

          }

          onKeyDown={(e) => {

            if (

              e.key === "Enter" &&

              !e.shiftKey

            ) {

              e.preventDefault();

              handleSend();

            }

          }}

        />

        <button

          onClick={handleSend}

          disabled={loading}

        >

          {

            loading

              ? "Thinking..."

              : "Send"

          }

        </button>

      </div>

    </div>

  );

}