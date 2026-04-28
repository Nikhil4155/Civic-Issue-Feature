import { useState } from 'react';
import ReportImageButton from './ReportImageButton';

export default function IssueCard({ issue, user, onVote, onDelete }) {
  const isHomeWard = user.homeWard === issue.ward;
  const isResolved = issue.status === 'Resolved';
  const isCreator = issue.createdBy?.userId === user.id;
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    onDelete(issue._id);
    setShowDeleteConfirm(false);
  };

  // Show "Reported by Unknown" for old issues without createdBy
  const reporterName = issue.createdBy?.userName || 'Unknown';
  const isKnownCreator = issue.createdBy?.userId && issue.createdBy.userId !== 'unknown';

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden relative">
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center p-4 rounded-xl">
          <div className="bg-white rounded-lg p-6 max-w-sm">
            <h4 className="text-lg font-bold text-gray-900 mb-2">Delete Issue?</h4>
            <p className="text-gray-600 text-sm mb-4">
              Are you sure you want to delete this issue? This action cannot be undone.
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header with Category, Ward, and Urgency Score */}
      <div className="p-5 pb-3">
        <div className="flex justify-between items-start mb-3">
          <div className="flex gap-2 flex-wrap">
            <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
              {issue.category}
            </span>
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
              Ward {issue.ward}
            </span>
            <span
              className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                isResolved
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {issue.status}
            </span>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white font-bold text-xl px-5 py-2 rounded-xl shadow-lg">
            {issue.urgencyScore.toFixed(1)}
          </div>
        </div>

        {/* Issue Title and Description */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">{issue.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{issue.description}</p>

        {/* Created By */}
        <div className="mb-3 text-xs text-gray-500 flex items-center gap-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <span>Reported by {reporterName}</span>
          {isCreator && isKnownCreator && (
            <span className="ml-1 text-blue-600 font-semibold">(You)</span>
          )}
        </div>

        {/* Location */}
        {issue.location?.address && (
          <div className="mb-3 text-sm text-gray-500 flex items-start gap-2 bg-gray-50 p-2 rounded-lg">
            <span className="text-base">📍</span>
            <span className="line-clamp-2 flex-1">{issue.location.address}</span>
          </div>
        )}
      </div>

      {/* Images - Full Width, Larger Display */}
      {issue.images && issue.images.length > 0 && (
        <div className="mb-4">
          {issue.images.length === 1 ? (
            // Single image - full width
            <div className="relative group">
              <img
                src={issue.images[0]}
                alt="Issue"
                className="w-full h-64 object-cover cursor-pointer hover:opacity-95 transition"
                onClick={() => window.open(issue.images[0], '_blank')}
              />
              <ReportImageButton issueId={issue._id} imageIndex={0} />
            </div>
          ) : issue.images.length === 2 ? (
            // Two images - side by side
            <div className="grid grid-cols-2 gap-1">
              {issue.images.map((img, index) => (
                <div key={index} className="relative group">
                  <img
                    src={img}
                    alt={`Issue ${index + 1}`}
                    className="w-full h-48 object-cover cursor-pointer hover:opacity-95 transition"
                    onClick={() => window.open(img, '_blank')}
                  />
                  <ReportImageButton issueId={issue._id} imageIndex={index} />
                </div>
              ))}
            </div>
          ) : (
            // Multiple images - grid layout
            <div className="grid grid-cols-2 gap-1">
              {issue.images.slice(0, 4).map((img, index) => (
                <div key={index} className="relative group">
                  <img
                    src={img}
                    alt={`Issue ${index + 1}`}
                    className={`w-full object-cover cursor-pointer hover:opacity-95 transition ${
                      index === 0 && issue.images.length === 3 ? 'col-span-2 h-56' : 'h-40'
                    }`}
                    onClick={() => window.open(img, '_blank')}
                  />
                  <ReportImageButton issueId={issue._id} imageIndex={index} />
                </div>
              ))}
            </div>
          )}
          {issue.images.length > 4 && (
            <div className="px-5 pt-2">
              <p className="text-xs text-gray-500 font-medium">
                +{issue.images.length - 4} more image(s) - click to view
              </p>
            </div>
          )}
        </div>
      )}

      {/* Bottom Section */}
      <div className="px-5 pb-5">
        {/* Vote Counts */}
        <div className="flex gap-5 mb-4 text-sm flex-wrap">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4l-8 8h5v8h6v-8h5z"/>
            </svg>
            <span className="font-bold text-gray-900">{issue.upvotes}</span>
            <span className="text-gray-500">Upvotes</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            <span className="font-bold text-gray-900">{issue.verifications}</span>
            <span className="text-gray-500">Verified</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
            <span className="font-bold text-gray-900">{issue.disputes}</span>
            <span className="text-gray-500">Disputed</span>
          </div>
        </div>

        {/* Voting Buttons */}
        {!isResolved ? (
          <div className="flex gap-2">
            <button
              onClick={() => onVote(issue._id, 'upvote')}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-3 rounded-lg transition flex items-center justify-center gap-1.5 text-sm shadow-sm hover:shadow-md"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 4l-8 8h5v8h6v-8h5z"/>
              </svg>
              Upvote
            </button>

            {isHomeWard && (
              <>
                <button
                  onClick={() => onVote(issue._id, 'resolved')}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-3 rounded-lg transition flex items-center justify-center gap-1.5 text-sm shadow-sm hover:shadow-md"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Resolved
                </button>
                <button
                  onClick={() => onVote(issue._id, 'dispute')}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-3 rounded-lg transition flex items-center justify-center gap-1.5 text-sm shadow-sm hover:shadow-md"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                  </svg>
                  Dispute
                </button>
              </>
            )}
          </div>
        ) : (
          // Resolved Issue - Show Delete Button only to creator
          <div className="space-y-2">
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center gap-2 text-green-700 font-semibold">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                This issue has been resolved
              </div>
            </div>
            {isCreator && isKnownCreator && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-3 rounded-lg transition flex items-center justify-center gap-1.5 text-sm shadow-sm hover:shadow-md"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                </svg>
                Delete My Issue
              </button>
            )}
          </div>
        )}

        {isHomeWard && !isResolved && (
          <div className="mt-3 flex items-center gap-1.5 text-xs text-green-600 font-semibold bg-green-50 px-3 py-2 rounded-lg">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            This is in your home ward
          </div>
        )}
      </div>
    </div>
  );
}
