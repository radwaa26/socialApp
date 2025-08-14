import React from 'react'

export default function LoadingScreen() {
  return (
    
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-500 to-indigo-600">
   
    <div className="flex space-x-2 mb-4">
      <div className="w-3 h-4 bg-white rounded-full animate-bounce"></div>
      <div className="w-3 h-4 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></div>
      <div className="w-3 h-4 bg-white rounded-full animate-bounce [animation-delay:0.4s]"></div>
    </div>

    
    <h1 className="text-white text-2xl font-semibold tracking-wide animate-pulse">
      Loading your content...
    </h1>
  </div>


  )
}

