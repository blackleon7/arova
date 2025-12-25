export default function Home() {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 bg-yellow-100 border-b border-yellow-300 text-yellow-800 text-sm">
        <p className="font-bold">Disclaimer:</p>
        <p>
          Arova is an AI assistant and not a medical professional. Information
          provided is not a substitute for professional medical advice. Always
          consult with a qualified healthcare provider for any medical concerns.
        </p>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Chat messages will go here */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-start">
            <div className="bg-gray-200 rounded-lg p-3 max-w-xs">
              <p>Hello! How can I help you today?</p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-blue-500 text-white rounded-lg p-3 max-w-xs">
              <p>I have a question about my child's sleep schedule.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 p-2 border border-gray-300 rounded-lg"
          />
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
