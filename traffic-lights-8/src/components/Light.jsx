import PropTypes from "prop-types";
import { motion } from "framer-motion"; // Бібліотека анімації
import { useState } from "react";

const Light = ({ color, onClick }) => {
  // Стан для анімації (чи моргаємо ми зараз?)
  const [isBlinking, setIsBlinking] = useState(false);

  const handleClick = () => {
    onClick(); // Викликаємо лічильник (батьківська функція)
    setIsBlinking(true); // Запускаємо анімацію
  };

  return (
    <motion.div
      onClick={handleClick}
      
      // АНІМАЦІЯ:
      animate={isBlinking ? {
        opacity: [1, 0.5, 1, 0.5, 1], // Моргання (прозорість)
        scale: [1, 1.2, 1, 1.2, 1],   // Пульсація (збільшення)
        filter: [
          "brightness(1)", 
          "brightness(2.5)", // Дуже яскраве світіння
          "brightness(1)", 
          "brightness(2.5)", 
          "brightness(1)"
        ]
      } : {}}
      
      // Час анімації (0.6 секунди)
      transition={{ duration: 0.6 }}
      
      // Коли закінчили моргати — вимикаємо стан, щоб можна було клікнути знову
      onAnimationComplete={() => setIsBlinking(false)}

      style={{
        backgroundColor: color,
        width: "80px", // Трохи збільшив, щоб було гарніше
        height: "80px",
        borderRadius: "50%",
        border: "3px solid #222",
        margin: "10px",
        cursor: "pointer",
        boxShadow: "0 0 10px rgba(0,0,0,0.5)"
      }}
    />
  );
};

Light.propTypes = {
  color: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired
};

export default Light;