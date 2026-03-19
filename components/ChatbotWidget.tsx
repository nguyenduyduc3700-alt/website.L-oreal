'use client'

import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 w-96 h-96 bg-white rounded-lg shadow-2xl border border-loreal-gold/20 flex flex-col z-40 md:bottom-24 md:right-8">
          {/* Header */}
          <div className="bg-loreal-black text-white p-4 rounded-t-lg flex items-center justify-between">
            <div>
              <h3 className="font-semibold">L'Oréal Beauty Assistant</h3>
              <p className="text-xs text-gray-300">Always here to help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-700 rounded transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Content - Embedded Iframe */}
          <div className="flex-1 overflow-hidden rounded-b-lg">
            <iframe
              src="https://cdn.botpress.cloud/webchat/v3.5/shareable.html?configUrl=https://files.bpcontent.cloud/2026/01/29/00/20260129000232-7FEPJ10P.json"
              className="w-full h-full border-none"
              title="L'Oréal Customer Support Chat"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 p-4 bg-loreal-gold text-loreal-black rounded-full shadow-lg hover:scale-110 transition-transform hover:bg-loreal-black hover:text-loreal-gold"
        aria-label="Open chat"
        title="Chat with our beauty expert"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </>
  )
}
