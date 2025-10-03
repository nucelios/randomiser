import { useState, useEffect } from "react";
import "./App.css";
import logo from "./assets/logo.png";
import bg from "./assets/bg.jpg";

// удобный хелпер
const getSaved = <T,>(key: string, defaultValue: T): T => {
  const saved = localStorage.getItem(key);
  if (saved !== null) {
    try {
      return JSON.parse(saved) as T;
    } catch {
      return (saved as unknown) as T;
    }
  }
  return defaultValue;
};

function App() {
  // сразу подставляем сохранённые значения
  const [min, setMin] = useState<number>(() => getSaved("randomizer_min", 1));
  const [max, setMax] = useState<number>(() => getSaved("randomizer_max", 350));
  const [count, setCount] = useState<number>(() => getSaved("randomizer_count", 5));
  const [unique, setUnique] = useState<boolean>(() => getSaved("randomizer_unique", true));
  const [numbers, setNumbers] = useState<number[]>(() => getSaved("randomizer_numbers", []));

  // Сохраняем при изменении
  useEffect(() => {
    localStorage.setItem("randomizer_min", JSON.stringify(min));
  }, [min]);

  useEffect(() => {
    localStorage.setItem("randomizer_max", JSON.stringify(max));
  }, [max]);

  useEffect(() => {
    localStorage.setItem("randomizer_count", JSON.stringify(count));
  }, [count]);

  useEffect(() => {
    localStorage.setItem("randomizer_unique", JSON.stringify(unique));
  }, [unique]);

  useEffect(() => {
    localStorage.setItem("randomizer_numbers", JSON.stringify(numbers));
  }, [numbers]);

  // генерация чисел
  const generateNumbers = () => {
    let result: number[] = [];
    if (unique) {
      const pool = Array.from({ length: max - min + 1 }, (_, i) => i + min);
      if (count > pool.length) return alert("Слишком мало чисел для выбора без повторов");
      for (let i = 0; i < count; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        result.push(pool[idx]);
        pool.splice(idx, 1);
      }
    } else {
      for (let i = 0; i < count; i++) {
        result.push(Math.floor(Math.random() * (max - min + 1)) + min);
      }
    }
    setNumbers(result);
  };

  // сброс
  const resetAll = () => {
    setMin(1);
    setMax(100);
    setCount(5);
    setUnique(true);
    setNumbers([]);
    localStorage.clear();
  };

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>

      <div className="container">
        <div className="generator-block">
          <h1>Генератор случайных чисел</h1>
          <div className="form">
            <label>
              От:
              <input
                type="number"
                value={min}
                onChange={(e) => setMin(+e.target.value)}
              />
            </label>
            <label>
              До:
              <input
                type="number"
                value={max}
                onChange={(e) => setMax(+e.target.value)}
              />
            </label>
            <label>
              Количество:
              <input
                type="number"
                value={count}
                onChange={(e) => setCount(+e.target.value)}
              />
            </label>
            <label>
              <input
                type="checkbox"
                checked={unique}
                onChange={() => setUnique(!unique)}
              />
              Без повторов
            </label>
            <button onClick={generateNumbers}>Сгенерировать</button>
            <button onClick={resetAll} style={{ background: "#f44336", marginLeft: "10px" }}>
              Начать заново
            </button>
          </div>

          {/* Вывод результатов */}
          <div className="results">
            {numbers.length > 0 &&
              numbers.map((n, i) => (
                <div key={i} className="number">
                  {n}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
