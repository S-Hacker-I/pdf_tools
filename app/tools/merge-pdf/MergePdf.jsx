'use client';

import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { FaFileUpload } from 'react-icons/fa';

const MergePdf = () => {
  const [files, setFiles] = useState([]);
  const [mergedPdf, setMergedPdf] = useState(null);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      alert('Please select at least two PDF files to merge.');
      return;
    }

    const mergedPdfDoc = await PDFDocument.create();
    for (const file of files) {
      const pdfBytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const copiedPages = await mergedPdfDoc.copyPages(pdfDoc, pdfDoc.getPageIndices());
      copiedPages.forEach((page) => {
        mergedPdfDoc.addPage(page);
      });
    }

    const mergedPdfBytes = await mergedPdfDoc.save();
    const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    setMergedPdf(url);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Merge PDF Files</h1>
      <div className="card bg-base-100 shadow-xl max-w-lg mx-auto">
        <div className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Select PDF files</span>
            </label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-64 bg-base-200 rounded-lg border-2 border-dashed border-base-300 cursor-pointer hover:bg-base-300">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FaFileUpload className="w-10 h-10 mb-3 text-gray-400" />
                  <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Select multiple PDF files</p>
                </div>
                <input type="file" className="hidden" multiple onChange={handleFileChange} accept=".pdf" />
              </label>
            </div>
          </div>
          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary" onClick={handleMerge} disabled={files.length === 0}>Merge PDFs</button>
          </div>
          {mergedPdf && (
            <div className="mt-4 text-center">
              <a href={mergedPdf} download="merged.pdf" className="btn btn-success">Download Merged PDF</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MergePdf;