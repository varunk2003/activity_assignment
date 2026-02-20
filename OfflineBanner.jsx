import React, { useEffect, useState } from "react";

const OfflineBanner = () => {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    window.addEventListener("online", () => setOnline(true));
    window.addEventListener("offline", () => setOnline(false));
  }, []);

  if (online) return null;

  return <div className="offline">You are Offline</div>;
};

export default OfflineBanner;
