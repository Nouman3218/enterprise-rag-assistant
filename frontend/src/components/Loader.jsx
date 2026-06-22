import { motion } from "framer-motion";
import { FaRobot } from "react-icons/fa";

export default function Loader() {

  return (

    <motion.div

      className="typing-loader"

      initial={{
        opacity: 0,
        y: 15
      }}

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: 0.25
      }}

    >

      <div className="loader-avatar">

        <FaRobot size={24} />

      </div>

      <div className="loader-content">

        <span className="loader-text">

          Enterprise AI is thinking...

        </span>

        <div className="loader-dots">

          <span></span>

          <span></span>

          <span></span>

        </div>

      </div>

    </motion.div>

  );

}