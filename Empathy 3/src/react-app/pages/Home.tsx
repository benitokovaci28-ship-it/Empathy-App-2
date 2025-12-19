import { useState, useEffect } from 'react';
import PrivacyPromise from '@/react-app/components/PrivacyPromise';
import Chat from './Chat';

export default function Home() {
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('privacyAccepted');
    if (!hasAccepted) {
      setShowPrivacy(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('privacyAccepted', 'true');
    setShowPrivacy(false);
  };

  if (showPrivacy) {
    return <PrivacyPromise onAccept={handleAccept} />;
  }

  return <Chat />;
}
