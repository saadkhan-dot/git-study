import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center min-h-[200px]">
      <div className="animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600 h-10 w-10" />
    </div>
  );
}
