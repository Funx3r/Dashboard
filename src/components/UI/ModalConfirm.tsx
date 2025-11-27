import React from "react";

type props = {
    Open: boolean;
    OnClose: () => void;
    OnDownload: () => void;
    OnBack: () => void;
    Filename?: string;
}

const ModalConfirm: React.FC<props> = ({ Open, OnClose, OnDownload, OnBack, Filename}) => {
    if (!Open) return null;

    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-xl p-6 relative">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h3 className="text-xl font-semibold">Dokumen Berhasil Dibuat</h3>
          <p className="text-sm text-gray-500 text-center">
            File dokumen sudah dibuat. Anda bisa mengunduhnya sekarang.
          </p>
          <div className="flex gap-3 mt-2">
            <button onClick={OnBack} className="px-4 py-2 bg-gray-100 rounded">Kembali Ke Dashboard</button>
            <button onClick={OnDownload} className="px-4 py-2 bg-indigo-600 text-white rounded">
              Unduh Word
            </button>
          </div>
          <button onClick={OnClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">✕</button>
          {Filename && <p className="text-xs text-gray-400 mt-2">File: {Filename}</p>}
        </div>
      </div>
    </div>
  );
};

export default ModalConfirm;