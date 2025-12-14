import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Icons } from './Icons';
import { generatePPT } from '../utils/pptGenerator';

interface PlanDisplayProps {
  content: string;
  productName?: string;
}

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ content, productName }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    alert('Brand Plan copied to clipboard!');
  };

  const handleDownloadMd = () => {
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = `${productName || 'Brand'}_Plan.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadPPT = async () => {
    setIsDownloading(true);
    try {
      await generatePPT(content, productName || 'Pharma Brand');
    } catch (e) {
      console.error(e);
      alert("Failed to generate PPT");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden h-full flex flex-col animate-fadeIn">
      <div className="bg-slate-50 border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-2 text-slate-700">
          <Icons.FileText className="w-5 h-5 text-teal-600" />
          <h2 className="font-bold text-lg">Generated Brand Plan</h2>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={handleDownloadPPT}
            disabled={isDownloading}
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors border border-teal-200"
            title="Download PowerPoint"
          >
            {isDownloading ? <Icons.RefreshCw className="w-4 h-4 animate-spin" /> : <Icons.Presentation className="w-4 h-4" />}
            <span>PPTX</span>
          </button>
          <div className="w-px h-6 bg-slate-300 mx-1 self-center"></div>
          <button 
            onClick={handleCopy}
            className="p-2 text-slate-500 hover:text-teal-600 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200"
            title="Copy to Clipboard"
          >
            <Icons.Copy className="w-5 h-5" />
          </button>
          <button 
            onClick={handleDownloadMd}
            className="p-2 text-slate-500 hover:text-teal-600 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200"
            title="Download Markdown"
          >
            <Icons.Download className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="p-8 overflow-y-auto custom-scrollbar flex-grow bg-white">
        <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-h1:text-teal-700 prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2 prose-h2:mt-8 prose-li:marker:text-teal-500">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};