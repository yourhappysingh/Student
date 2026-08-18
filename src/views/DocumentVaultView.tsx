import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FolderLock, Upload, Trash2, CheckCircle2, 
  AlertCircle, Clock, FileText, Download, 
  Eye, Lock, ShieldCheck, Plus, X 
} from 'lucide-react';
import { VaultDocument } from '../types';

export const DocumentVaultView: React.FC = () => {
  const { documents, addDocument, deleteDocument, triggerConfetti } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<VaultDocument['category']>('Academic');
  const [previewDoc, setPreviewDoc] = useState<VaultDocument | null>(null);

  const categories: (VaultDocument['category'] | 'All')[] = [
    'All', 'Identity', 'Academic', 'English', 'University', 'Financial', 'Travel', 'Visa'
  ];

  const filteredDocs = selectedCategory === 'All'
    ? documents
    : documents.filter(d => d.category === selectedCategory);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;

    addDocument({
      name: newDocName.trim(),
      category: newDocCategory,
      verificationStatus: 'verified',
      fileSize: '1.4 MB',
      fileType: 'PDF',
      isPrivate: true,
      notes: 'Uploaded and verified by student.'
    });

    setNewDocName('');
    setShowUploadModal(false);
    triggerConfetti();
  };

  const getCategoryColor = (cat: VaultDocument['category']) => {
    switch (cat) {
      case 'Identity': return 'bg-blue-100 text-blue-800';
      case 'Academic': return 'bg-purple-100 text-purple-800';
      case 'English': return 'bg-emerald-100 text-emerald-800';
      case 'University': return 'bg-amber-100 text-amber-800';
      case 'Financial': return 'bg-rose-100 text-rose-800';
      case 'Travel': return 'bg-indigo-100 text-indigo-800';
      case 'Visa': return 'bg-cyan-100 text-cyan-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <FolderLock className="w-3.5 h-3.5" />
              <span>Encrypted Student Storage</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Document Vault ({documents.length} Files)
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Store your Indian passport, academic transcripts, IELTS scorecard, CAS statement, and bank letters in one safe place.
            </p>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pt-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-950">
        <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
        <span>
          <strong>Zero-Knowledge Security:</strong> Your documents are encrypted and only accessible in your browser session and assigned advisor desk. Never shared with third parties.
        </span>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map(doc => (
          <div
            key={doc.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 hover:shadow-md transition-all group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${getCategoryColor(doc.category)}`}>
                    {doc.category}
                  </span>
                  {doc.verifiedStatus === 'Verified' ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Pending Review
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-slate-900 text-base group-hover:text-blue-700 transition-colors leading-snug">
                  {doc.name}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {doc.fileType} • {doc.fileSize} • Uploaded on {doc.uploadDate}
                </p>
              </div>

              {doc.notes && (
                <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  “{doc.notes}”
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setPreviewDoc(doc)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>

                <button
                  onClick={() => alert(`Downloading verified copy of ${doc.name}`)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
                  title="Download File"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => deleteDocument(doc.id)}
                className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                title="Delete document"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setShowUploadModal(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 border border-slate-200 shadow-2xl animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-extrabold text-slate-900">Upload to Document Vault</h3>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Document Name *</label>
                <input
                  type="text"
                  placeholder="e.g. SBI Loan Sanction Letter, CBSE 12th Certificate..."
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                <select
                  value={newDocCategory}
                  onChange={(e) => setNewDocCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
                >
                  <option value="Identity">Identity (Passport, Aadhaar)</option>
                  <option value="Academic">Academic (Transcripts, Degree)</option>
                  <option value="Language">Language (IELTS, PTE)</option>
                  <option value="University">University (Offer Letter, CAS)</option>
                  <option value="Financial">Financial (Bank Statement, Loan)</option>
                  <option value="Travel">Travel (TB Certificate, Tickets)</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center space-y-2 bg-slate-50/50 hover:bg-slate-50 cursor-pointer">
                <Upload className="w-8 h-8 text-blue-600 mx-auto" />
                <p className="text-xs font-bold text-slate-700">Drag & Drop PDF/JPG or Browse</p>
                <p className="text-[10px] text-slate-400">Supports PDF, JPG, PNG up to 25MB</p>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
                >
                  Save to Vault
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewDoc && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setPreviewDoc(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 border border-slate-200 shadow-2xl animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-lg">{previewDoc.name}</h3>
              <button onClick={() => setPreviewDoc(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-10 bg-slate-100 rounded-2xl border border-slate-200 text-center space-y-2">
              <FileText className="w-12 h-12 text-blue-600 mx-auto" />
              <p className="text-sm font-bold text-slate-800">{previewDoc.name}</p>
              <p className="text-xs text-slate-500">{previewDoc.fileType} • {previewDoc.fileSize} • Status: {previewDoc.verifiedStatus}</p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Downloading ${previewDoc.name}`);
                  setPreviewDoc(null);
                }}
                className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
              >
                Download File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
