import { createContext, useState, useEffect } from "react";
import axios from "axios";
import PropTypes from "prop-types";

export const TrafficLightsContext = createContext();

export const TrafficLightsProvider = ({ children }) => {
  // Тепер у нас два стани для лампочок
  const [verticalLights, setVerticalLights] = useState([]);
  const [horizontalLights, setHorizontalLights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Завантаження даних
  useEffect(() => {
    axios.get("http://localhost:3001/api/lights")
      .then((response) => {
        setVerticalLights(response.data.vertical);
        setHorizontalLights(response.data.horizontal);
        setIsLoading(false);
      })
      .catch((error) => console.error("Помилка:", error));
  }, []);

  // Оновлена функція кліку
  // Тепер вона приймає TYPE (vertical/horizontal) і ID
  const handleLightClick = (type, id) => {
    // Оновлюємо інтерфейс миттєво
    if (type === "vertical") {
      setVerticalLights(prev => prev.map(l => l.id === id ? { ...l, count: l.count + 1 } : l));
    } else {
      setHorizontalLights(prev => prev.map(l => l.id === id ? { ...l, count: l.count + 1 } : l));
    }

    // Відправляємо на наш API
    axios.patch(`http://localhost:3001/api/lights/${type}/${id}`)
      .catch(error => console.error("Помилка збереження:", error));
  };

  return (
    <TrafficLightsContext.Provider value={{
      verticalLights,
      horizontalLights,
      handleLightClick,
      isLoading
    }}>
      {children}
    </TrafficLightsContext.Provider>
  );
};

TrafficLightsProvider.propTypes = { children: PropTypes.node };