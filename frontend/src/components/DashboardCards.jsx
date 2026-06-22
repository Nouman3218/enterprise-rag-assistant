import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaFilePdf,
  FaLayerGroup,
  FaComments,
  FaDatabase,
} from "react-icons/fa";

import { getStats } from "../services/api";

export default function DashboardCards() {
  const [stats, setStats] = useState({
    documents: 0,
    chunks: 0,
    chats: 0,
    storage: "0 MB",
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getStats();

      setStats({
        documents: data.documents || 0,
        chunks: data.chunks || 0,
        chats: data.chats || 0,
        storage: data.storage || "0 MB",
      });
    } catch (error) {
      console.error("Failed to load stats:", error);
    }
  };

  const cards = [
    {
      title: "Documents",
      value: stats.documents,
      icon: <FaFilePdf />,
      color: "#2563eb",
    },
    {
      title: "Chunks",
      value: stats.chunks,
      icon: <FaLayerGroup />,
      color: "#8b5cf6",
    },
    {
      title: "Chats",
      value: stats.chats,
      icon: <FaComments />,
      color: "#10b981",
    },
    {
      title: "Storage",
      value: stats.storage,
      icon: <FaDatabase />,
      color: "#f59e0b",
    },
  ];

  return (
    <div className="dashboard-cards">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: index * 0.15,
          }}
          whileHover={{
            scale: 1.05,
            y: -8,
          }}
        >
          <div
            className="card-icon"
            style={{ background: card.color }}
          >
            {card.icon}
          </div>

          <div className="card-info">
            <h2>{card.value}</h2>
            <p>{card.title}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}