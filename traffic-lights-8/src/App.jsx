import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TrafficLightsProvider } from "./context/TrafficLightsContext";
import Header from "./components/Header";
import TrafficLights from "./components/TrafficLights";
import StatsBar from "./components/StatsBar";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";

function App() {
  // Стиль для обгортки сторінки
  const pageWrapperStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // Центрує по горизонталі (зліва-направо)
    width: "100%",        // Займає всю ширину
    minHeight: "100vh",   // Займає всю висоту
    paddingTop: "20px"    // Відступ від меню
  };

  // Стиль для вмісту конкретної сторінки
  const contentStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // Центрує елементи всередині (заголовок, статистику, світлофор)
    gap: "20px",          // Відстань між елементами
    width: "100%"
  };

  return (
    <TrafficLightsProvider>
      <BrowserRouter>
        <Header />
        
        {/* Головний контейнер */}
        <div style={pageWrapperStyle}>
          
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/vertical" element={
              <div style={contentStyle}>
                <h2 style={{ color: "white" }}>Вертикальний режим</h2>
                <StatsBar />
                <TrafficLights type="vertical" isHorizontal={false} />
              </div>
            } />

            <Route path="/horizontal" element={
              <div style={contentStyle}>
                 <h2 style={{ color: "white" }}>Горизонтальний режим</h2>
                 <StatsBar />
                <TrafficLights type="horizontal" isHorizontal={true} />
              </div>
            } />

            <Route path="*" element={<ErrorPage />} />
          </Routes>

        </div>
      </BrowserRouter>
    </TrafficLightsProvider>
  );
}

export default App;