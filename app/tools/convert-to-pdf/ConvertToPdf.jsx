'use client';

import { useState } from 'react';
import { PDFDocument, rgb } from 'pdf-lib';
import { FaFileUpload, FaDownload } from 'react-icons/fa';

const ConvertToPdf = () => {
  const [file, setFile] = useState(null);
  const [convertedPdfUrl, setConvertedPdfUrl] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleConvertToPdf = async () => {
    if (!file) {
      alert('Please select an image file to convert.');
      return;
    }

    const imageBytes = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.create();
    const image = await pdfDoc.embedPng(imageBytes);
    const page = pdfDoc.addPage([image.width, image.height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: image.width,
      height: image.height,
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);

    setConvertedPdfUrl(url);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Convert Image to PDF</h1>
      <div className="card bg-base-100 shadow-xl max-w-lg mx-auto">
        <div className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Select an image file (PNG)</span>
            </label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-64 bg-base-200 rounded-lg border-2 border-dashed border-base-300 cursor-pointer hover:bg-base-300">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FaFileUpload className="w-10 h-10 mb-3 text-gray-400" />
                  <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Select a single PNG image</p>
                </div>
                <input type="file" className="hidden" onChange={handleFileChange} accept="image/png" />
              </label>
            </div>
          </div>
          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary" onClick={handleConvertToPdf} disabled={!file}>Convert to PDF</button>
          </div>
          {convertedPdfUrl && (
            <div className="mt-4 text-center">
              <h3 className="text-lg font-bold mb-2">Conversion Complete!</h3>
              <a href={convertedPdfUrl} download={`converted-${file.name}.pdf`} className="btn btn-success mt-2">
                <FaDownload className="mr-2" />
                Download PDF
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConvertToPdf;