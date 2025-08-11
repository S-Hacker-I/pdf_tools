'use client';

import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { FaFileUpload } from 'react-icons/fa';

const SplitPdf = () => {
  const [file, setFile] = useState(null);
  const [splitPdfs, setSplitPdfs] = useState([]);
  const [ranges, setRanges] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSplit = async () => {
    if (!file) {
      alert('Please select a PDF file to split.');
      return;
    }

    const pdfBytes = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);

    const pageRanges = ranges.split(',').map(r => r.trim());
    const splitPdfDocs = [];

    for (const range of pageRanges) {
      const newPdfDoc = await PDFDocument.create();
      const pagesToCopy = [];
      if (range.includes('-')) {
        const [start, end] = range.split('-').map(Number);
        for (let i = start; i <= end; i++) {
          pagesToCopy.push(i - 1);
        }
      } else {
        pagesToCopy.push(Number(range) - 1);
      }

      const copiedPages = await newPdfDoc.copyPages(pdfDoc, pagesToCopy);
      copiedPages.forEach(page => newPdfDoc.addPage(page));
      const pdfBytes = await newPdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      splitPdfDocs.push(url);
    }

    setSplitPdfs(splitPdfDocs);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Split PDF File</h1>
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
          <div className="form-control mt-4">
            <label className="label">
              <span className="label-text">Page ranges (e.g., 1-3, 5, 7-9)</span>
            </label>
            <input type="text" placeholder="Enter page ranges" className="input input-bordered" value={ranges} onChange={(e) => setRanges(e.target.value)} />
          </div>
          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary" onClick={handleSplit} disabled={!file}>Split PDF</button>
          </div>
          {splitPdfs.length > 0 && (
            <div className="mt-4 text-center">
              <h3 className="text-lg font-bold mb-2">Split PDFs:</h3>
              <ul>
                {splitPdfs.map((url, index) => (
                  <li key={index} className="mb-2">
                    <a href={url} download={`split-${index + 1}.pdf`} className="btn btn-success">Download Split {index + 1}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SplitPdf;