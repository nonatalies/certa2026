import { useState } from "react";
import { parseCSV, normalizeData } from "../utils/parseFile";

export default function FileUploadCard({ year, onDataLoaded }) {
  const [drag, setDrag] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const handleFile = async (file) => {
    if (!file.name.endsWith(".csv")) return;

    try {
      const rows = await parseCSV(file);
      const clean = normalizeData(rows);

      onDataLoaded(year, clean);
      setLoaded(true);
    } catch {
      alert("Ошибка файла");
    }
  };

  return (
    <div
      className={`upload-card ${drag ? "drag" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        handleFile(e.dataTransfer.files[0]);
      }}
    >
      <h3>{year} ГОД</h3>

      <label className="file-btn">
        ВЫБРАТЬ ФАЙЛ
        <input
          type="file"
          accept=".csv"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </label>

      {loaded && <p className="success">✅ Загружено</p>}
    </div>
  );
}