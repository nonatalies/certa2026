import { useState } from "react";
import UploadArea from "./UploadArea.jsx";
import YearModal from "./YearModal.jsx";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.jsx";

export default function UploadSection({ datasets, onLoad }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [pendingYear, setPendingYear] = useState(null);

  const handleFile = (f) => {
    if (!f.name.endsWith(".csv")) {
      alert("Только CSV");
      return;
    }
    setFile(f);
    setModalOpen(true);
  };

  const handleConfirm = (year) => {
    setModalOpen(false);

    if (datasets[year]) {
      setPendingYear(year);
      setConfirmOpen(true);
    } else {
      onLoad(file, year);
    }
  };

  const handleOverwrite = () => {
    setConfirmOpen(false);
    onLoad(file, pendingYear);
    setPendingYear(null);
  };

  const handleCancel = () => {
    setConfirmOpen(false);
    setPendingYear(null);
  };

  return (
    <div className="card">
      <UploadArea onFile={handleFile} />

      <YearModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirm}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Год уже существует"
        message={`Год ${pendingYear} уже есть в базе данных. Хотите перезаписать?`}
        onConfirm={handleOverwrite}
        onCancel={handleCancel}
      />
    </div>
  );
}