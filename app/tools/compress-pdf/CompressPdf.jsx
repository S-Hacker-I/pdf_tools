'use client';

import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { FaFileUpload, FaDownload } from 'react-icons/fa';

const CompressPdf = () => {
  const [file, setFile] = useState(null);
  const [compressedPdfUrl, setCompressedPdfUrl] = useState(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setOriginalSize(selectedFile.size);
    }
  };

  const handleCompress = async () => {
    if (!file) {
      alert('Please select a PDF file to compress.');
      return;
    }

    const pdfBytes = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    
    // This is a basic attempt to "compress" by re-saving the document.
    // For more advanced compression, a library like Ghostscript would be needed on the server-side.
    const newPdfDoc = await PDFDocument.create();
    const copiedPages = await newPdfDoc.copyPages(pdfDoc, pdfDoc.getPageIndices());
    copiedPages.forEach(page => newPdfDoc.addPage(page));

    const compressedBytes = await newPdfDoc.save();
    const blob = new Blob([compressedBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);

    setCompressedPdfUrl(url);
    setCompressedSize(compressedBytes.length);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Compress PDF File</h1>
      <div className="card bg-base-100 shadow-xl max-w-lg mx-auto">
        <div className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Select a PDF file</span>
            </label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-64 bg-base-200 rounded-lg border-2 border-dashed border-base-300 cursor-pointer hover:bg-base-300">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FaFileUpload className="w-10 h-10 mb-3 text-gray-400" />
                  <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Select a single PDF file</p>
                </div>
                <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf" />
              </label>
            </div>
          </div>
          {file && (
            <div className="text-center mt-4">
              <p>Original size: {(originalSize / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          )}
          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary" onClick={handleCompress} disabled={!file}>Compress PDF</button>
          </div>
          {compressedPdfUrl && (
            <div className="mt-4 text-center">
              <h3 className="text-lg font-bold mb-2">Compression Complete!</h3>
              <p>Compressed size: {(compressedSize / 1024 / 1024).toFixed(2)} MB</p>
              <a href={compressedPdfUrl} download={`compressed-${file.name}`} className="btn btn-success mt-2">
                <FaDownload className="mr-2" />
                Download Compressed PDF
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompressPdf;