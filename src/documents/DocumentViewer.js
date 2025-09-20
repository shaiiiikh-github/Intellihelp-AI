import React from 'react';
import { FiFileText, FiArrowLeft, FiPlus } from 'react-icons/fi';

const DocumentViewer = ({ machine, onOpenUploadModal }) => {
  if (!machine) {
    return (
      <div className="document-viewer-placeholder">
        <div>
          <FiArrowLeft size={40} />
          <p>Select a machine from the left to view its documents.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="document-viewer">
      <header className="document-viewer-header">
        <div className="header-content">
          <h3>{machine.name}</h3>
          <p>{machine.description}</p>
        </div>
        <button className="upload-btn" onClick={onOpenUploadModal}>
          <FiPlus /> Upload Document
        </button>
      </header>
      <h4>Associated Documents</h4>
      <ul className="document-list">
        {machine.documents.map((doc) => (
          <li key={doc.id} className="document-item">
            <FiFileText className="document-icon" />
            <div className="document-info">
              <p>{doc.name}</p>
              <span>{doc.type}</span>
            </div>
            <a href={doc.url} target="_blank" rel="noopener noreferrer" className="view-btn">
              View
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DocumentViewer;