import React, { useState } from 'react';
import { FiX, FiUploadCloud } from 'react-icons/fi';

const UploadModal = ({ machineName, onUpload, onClose }) => {
  const [file, setFile] = useState(null);
  const [documentName, setDocumentName] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setDocumentName(selectedFile.name.split('.').slice(0, -1).join('.'));
    }
  };

  const handleUpload = () => {
    if (file && documentName) {
      onUpload({
        file: file,
        name: documentName + '.' + file.name.split('.').pop(),
        type: file.type || 'Document',
      });
      onClose();
    } else {
      alert('Please select a file and provide a document name.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Upload Document to {machineName}</h3>
        <div className="form-group">
          <label htmlFor="documentName">Document Name</label>
          <input
            type="text"
            id="documentName"
            value={documentName}
            onChange={(e) => setDocumentName(e.target.value)}
            placeholder="e.g., Safety Procedures"
          />
        </div>
        <div className="form-group">
          <label htmlFor="fileUpload">File</label>
          <input type="file" id="fileUpload" onChange={handleFileChange} />
        </div>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={handleUpload}>
            <FiUploadCloud /> Upload
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;