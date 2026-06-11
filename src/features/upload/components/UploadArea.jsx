import { useRef } from "react";
import { useDragAndDrop } from "../hooks/useDragAndDrop.js";

export default function UploadArea({ onFile }) {
  const inputRef = useRef();
  const { dragging, dragProps } = useDragAndDrop(onFile);

  return (
    <div
      className={`upload-area ${dragging ? "upload-area--drag-over" : ""}`}
      onClick={() => inputRef.current.click()}
      {...dragProps}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        hidden
        onChange={(e) => onFile(e.target.files?.[0])}
      />

      <div className="upload-area__content">
        <span className={`material-symbols-outlined upload-area__icon ${dragging ? "upload-area__icon--active" : ""}`}>
          {dragging ? "file_open" : "description"}
        </span>

        <div className="upload-area__text">
          <p className="upload-area__title">
            {dragging ? "Отпустите файл" : "Добавить период"}
          </p>
          <span className="upload-area__subtitle">
            {dragging ? "Загрузить CSV файл" : "Перетащите CSV или кликните"}
          </span>
        </div>
      </div>
    </div>
  );
}