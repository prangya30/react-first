import { useEffect, useState } from "react";

/**
 * Custom hook that tracks the browser's online/offline network status.
 * @returns {boolean} True when the browser is online, false when offline.
 */
const useOnlineStatus = () => {
  const [onlineStatus, setOnlineStatus] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setOnlineStatus(true);
    const handleOffline = () => setOnlineStatus(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return onlineStatus;
};

export default useOnlineStatus;
