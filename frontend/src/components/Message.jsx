import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";

import {
  FaUserCircle,
  FaRobot,
  FaCopy,
  FaCheck
} from "react-icons/fa";

import { useState } from "react";

export default function Message({ role, content }) {

  const isUser = role === "user";

  const [copied, setCopied] = useState(false);

  const copyText = async () => {

    try {

      await navigator.clipboard.writeText(content || "");

      setCopied(true);

      toast.success("Copied to clipboard");

      setTimeout(() => {

        setCopied(false);

      }, 2000);

    } catch (err) {

      console.error(err);

      toast.error("Unable to copy.");

    }

  };

  return (

    <motion.div

      className={`message ${isUser ? "user-message" : "ai-message"}`}

      initial={{
        opacity: 0,
        y: 20
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.25
      }}

    >

      <div className="avatar">

        {

          isUser

            ? <FaUserCircle size={28} />

            : <FaRobot size={28} />

        }

      </div>

      <div className="message-content">

        <div className="message-header">

          <strong>

            {

              isUser

                ? "You"

                : "Enterprise AI"

            }

          </strong>

          {

            !isUser && (

              <button

                className="copy-btn"

                onClick={copyText}

                title="Copy response"

              >

                {

                  copied

                    ? <FaCheck />

                    : <FaCopy />

                }

              </button>

            )

          }

        </div>

        <div className="message-text">

          <ReactMarkdown

            components={{

              a: ({ node, ...props }) => (

                <a

                  {...props}

                  target="_blank"

                  rel="noopener noreferrer"

                />

              )

            }}

          >

            {

              content || ""

            }

          </ReactMarkdown>

        </div>

      </div>

    </motion.div>

  );

}