import { useContext } from "react";
import { TrafficLightsContext } from "../context/TrafficLightsContext";
import { motion } from "framer-motion";
import Light from "./Light";
import PropTypes from "prop-types";

const TrafficLights = ({ type, isHorizontal }) => {
  const { verticalLights, horizontalLights, handleLightClick, isLoading } = useContext(TrafficLightsContext);

  if (isLoading) return <p style={{color: "white"}}>Завантаження...</p>;

  // Вибираємо правильний масив
  const lights = type === "vertical" ? verticalLights : horizontalLights;

  // --- ВАЖЛИВА ПРАВКА: Перевірка на існування даних ---
  // Якщо lights чомусь undefined або null, показуємо повідомлення, а не ламаємо сайт
  if (!lights) {
      return <p style={{color: "red"}}>Помилка: Дані не знайдено (перевір сервер)</p>;
  }
  // ----------------------------------------------------

  const containerStyle = {
    display: "flex",
    flexDirection: isHorizontal ? "row" : "column",
    backgroundColor: "#333",
    padding: "20px",
    borderRadius: "20px",
    width: "fit-content",
    margin: "0 auto",
    gap: "15px"
  };

  return (
    <motion.div style={containerStyle} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {lights.map((light) => (
        <Light 
            key={light.id} 
            color={light.color} 
            onClick={() => handleLightClick(type, light.id)}
        />
      ))}
    </motion.div>
  );
};

TrafficLights.propTypes = {
  type: PropTypes.oneOf(["vertical", "horizontal"]).isRequired,
  isHorizontal: PropTypes.bool.isRequired
};

export default TrafficLights;