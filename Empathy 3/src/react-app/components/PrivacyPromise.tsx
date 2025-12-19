import { Shield } from 'lucide-react';

interface PrivacyPromiseProps {
  onAccept: () => void;
}

export default function PrivacyPromise({ onAccept }: PrivacyPromiseProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-br from-[#40E0D0] to-[#1E90FF] p-4 rounded-full">
            <Shield className="w-8 h-8 text-white" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Your Privacy Promise
        </h2>
        
        <div className="space-y-3 mb-6 text-gray-700">
          <p className="text-center">
            This is <strong>your private space</strong>.
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-[#1E90FF] mt-1">✓</span>
              <span>We never share your data, chats, or mood history with anyone</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E90FF] mt-1">✓</span>
              <span>Everything is encrypted and stored securely</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E90FF] mt-1">✓</span>
              <span>No judgment, no surveillance - just support</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E90FF] mt-1">✓</span>
              <span>You're in control of your journey</span>
            </li>
          </ul>
        </div>
        
        <button
          onClick={onAccept}
          className="w-full bg-gradient-to-r from-[#1E90FF] to-[#40E0D0] text-white font-semibold py-3 px-6 rounded-full hover:shadow-lg hover:shadow-[#1E90FF]/50 transition-all active:scale-95"
        >
          I understand, let's begin
        </button>
      </div>
    </div>
  );
}
