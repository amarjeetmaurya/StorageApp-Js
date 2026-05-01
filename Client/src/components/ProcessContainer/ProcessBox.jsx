import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X, Upload, CheckCircle } from 'lucide-react';

const ProcessBox = ({ progressMap, items, handleCancelUpload }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isClosed, setIsClosed] = useState(false);

  // Filter items that are currently uploading or have progress
  const uploadingItems = items.filter(item => progressMap[item.id] !== undefined);
  
  const activeUploads = uploadingItems.filter(item => progressMap[item.id] < 100);
  const completedUploads = uploadingItems.filter(item => progressMap[item.id] === 100);

  // Check if all uploads are complete
  const allUploadsComplete = uploadingItems.length > 0 && activeUploads.length === 0;

  // Don't render if no uploads or user closed it
  if (uploadingItems.length === 0 || isClosed) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50">
      {/* Header */}
      <div 
        className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-t-lg border-b border-blue-200"
      >
        <div className="flex items-center gap-2">
          <Upload className="w-4 h-4 text-blue-600" />
          <span className="font-semibold text-gray-800">
            Uploads ({activeUploads.length} active, {completedUploads.length} done)
          </span>
        </div>
        
        <div className="flex items-center gap-1">
          {/* Expand/Collapse button - always visible */}
          <button 
            className="hover:bg-blue-200 p-1 rounded transition-colors"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Close button - ONLY shown when ALL uploads are complete */}
          {allUploadsComplete && (
            <button 
              className="hover:bg-red-100 p-1 rounded transition-colors ml-1"
              onClick={() => setIsClosed(true)}
              title="Close and remove"
            >
              <X className="w-5 h-5 text-red-600" />
            </button>
          )}
        </div>
      </div>

      {/* Content - Expandable/Collapsible */}
      {isExpanded && (
        <div className="max-h-96 overflow-y-auto">
          {/* Active Uploads */}
          {activeUploads.length > 0 && (
            <div className="p-3 space-y-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Active Uploads
              </h3>
              {activeUploads.map((item) => {
                const progress = progressMap[item.id] || 0;
                return (
                  <div key={item.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {Math.floor(progress)}% complete
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCancelUpload(item.id);
                        }}
                        className="ml-2 text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors"
                        title="Cancel upload"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full transition-all duration-300 rounded-full bg-blue-500"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Completed Uploads */}
          {completedUploads.length > 0 && (
            <div className="p-3 space-y-2 border-t border-gray-200">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Completed
              </h3>
              {completedUploads.map((item) => (
                <div key={item.id} className="bg-green-50 rounded-lg p-3 border border-green-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <p className="text-sm font-medium text-gray-900 truncate flex-1">
                      {item.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProcessBox;