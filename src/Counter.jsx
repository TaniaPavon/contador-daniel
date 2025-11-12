import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [alert, setAlert] = useState("");

  const increment = () => {
    setCount(prev => prev + 1);
    setAlert("✅ Contador incrementado");
    setTimeout(() => setAlert(""), 1000);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(prev => prev - 1);
      setAlert("⚠️ Contador decrementado");
      setTimeout(() => setAlert(""), 1000);
    } else {
      setAlert("❌ No se puede decrementar menos de 0");
      setTimeout(() => setAlert(""), 1000);
    }
  };

  const reset = () => {
    setCount(0);
    setAlert("🔄 Contador reiniciado");
    setTimeout(() => setAlert(""), 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-4xl font-bold mb-4">Contador</h1>
        <p className="text-6xl font-mono mb-4">{count}</p>

        {alert && (
          <div className="mb-4 p-2 bg-blue-200 text-blue-800 rounded">
            {alert}
          </div>
        )}

        <div className="flex gap-4 justify-center">
          <button
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            onClick={increment}
          >
            + Incrementar
          </button>

          <button
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            onClick={decrement}
          >
            - Decrementar
          </button>

          <button
            className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500"
            onClick={reset}
          >
            🔄 Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
}
