import { useState } from 'react';

export default function ReportImageButton({ issueId, imageIndex }) {
  const [showModal, setShowModal] = useState(false);
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleReport = () => {
    // In production, this would send to backend
    console.log('Image reported:', { issueId, imageIndex, reason });
    setSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
      setSubmitted(false);
      setReason('');
    }, 2000);
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="absolute top-2 left-2 bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
        title="Report inappropriate image"
      >
        🚩 Report
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            {!submitted ? (
              <>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Report Image</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Why are you reporting this image?
                </p>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
                >
                  <option value="">Select a reason...</option>
                  <option value="inappropriate">Inappropriate content</option>
                  <option value="irrelevant">Not related to the issue</option>
                  <option value="spam">Spam or advertisement</option>
                  <option value="offensive">Offensive or hateful</option>
                  <option value="other">Other</option>
                </select>
                <div className="flex gap-2">
                  <button
                    onClick={handleReport}
                    disabled={!reason}
                    className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white font-medium py-2 px-4 rounded-lg transition"
                  >
                    Submit Report
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded-lg transition"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="text-green-600 text-4xl mb-2">✓</div>
                <p className="text-gray-900 font-semibold">Report submitted</p>
                <p className="text-sm text-gray-600">Thank you for helping keep our community safe</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
