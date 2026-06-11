import { useRef, useState } from "react";

export function useDragAndDrop(onFile) {
  const [dragging, setDragging] = useState(false);
  const counter = useRef(0);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();

    counter.current += 1;
    setDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();

    counter.current -= 1;
    if (counter.current <= 0) {
      counter.current = 0;
      setDragging(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    counter.current = 0;
    setDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) onFile(file);
  };

  return {
    dragging,
    dragProps: {
      onDragEnter: handleDragEnter,
      onDragLeave: handleDragLeave,
      onDragOver: handleDragOver,
      onDrop: handleDrop,
    },
  };
}