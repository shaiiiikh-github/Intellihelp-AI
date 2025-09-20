import React, { useState } from 'react';
import MachineList from './MachineList';
import DocumentViewer from './DocumentViewer';
import UploadModal from './UploadModal';
import './documents.css';
import { useAppContext } from '../AppContext';

const DocumentsPage = () => {
  const { machines, setMachines } = useAppContext();
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const handleMachineSelect = (machine) => {
    setSelectedMachine(machine);
  };

  const handleUploadDocument = (newDocumentData) => {
    const newFileUrl = URL.createObjectURL(newDocumentData.file);
    const newDocument = {
      id: Date.now(),
      name: newDocumentData.name,
      type: newDocumentData.type,
      url: newFileUrl,
    };
    setMachines(currentMachines =>
      currentMachines.map(machine =>
        machine.id === selectedMachine.id
          ? { ...machine, documents: [...machine.documents, newDocument] }
          : machine
      )
    );
  };

  return (
    <div className="documents-page">
      <MachineList
        machines={machines}
        onSelectMachine={handleMachineSelect}
        selectedMachineId={selectedMachine ? selectedMachine.id : null}
      />
      <DocumentViewer
        machine={selectedMachine}
        onOpenUploadModal={() => setIsUploadModalOpen(true)}
      />
      {isUploadModalOpen && selectedMachine && (
        <UploadModal
          machineName={selectedMachine.name}
          onUpload={handleUploadDocument}
          onClose={() => setIsUploadModalOpen(false)}
        />
      )}
    </div>
  );
};

export default DocumentsPage;