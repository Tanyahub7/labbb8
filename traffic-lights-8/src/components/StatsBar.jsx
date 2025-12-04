import { useContext } from "react";
import { TrafficLightsContext } from "../context/TrafficLightsContext";

const StatsBar = () => {
  const { verticalLights, horizontalLights } = useContext(TrafficLightsContext);

  const renderStats = (title, data) => (
    <div style={{ marginBottom: "10px" }}>
      <strong>{title}: </strong>
      {data.map(l => (
        <span key={l.id} style={{ color: l.color, margin: "0 5px", fontWeight: "bold" }}>
           {l.description} ({l.count})
        </span>
      ))}
    </div>
  );

  return (
    <div style={{ 
      border: "1px solid #ccc", 
      padding: "15px", 
      backgroundColor: "white", // Білий фон
      color: "black", 
      marginBottom: "20px",
      borderRadius: "10px",
      
      // --- ЦЕНТРУВАННЯ ---
      textAlign: "center",      // Текст по центру
      minWidth: "300px",        // Мінімальна ширина
      maxWidth: "500px",        // Не надто широка
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)" // Гарна тінь
    }}>
      {renderStats("Вертикальний", verticalLights)}
      {renderStats("Горизонтальний", horizontalLights)}
    </div>
  );
};

export default StatsBar;