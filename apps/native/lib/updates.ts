import * as Updates from "expo-updates";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

export function useUpdateCheck() {
  const [isChecking, setIsChecking] = useState(false);
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);

  useEffect(() => {
    if (__DEV__ || Platform.OS === "web") {
      return;
    }

    let isMounted = true;
    setIsChecking(true);

    Updates.checkForUpdateAsync()
      .then(async (result) => {
        if (!isMounted) return;
        setIsUpdateAvailable(result.isAvailable);
        if (result.isAvailable) {
          await Updates.fetchUpdateAsync();
          await Updates.reloadAsync();
        }
      })
      .catch(() => {
        if (isMounted) setIsUpdateAvailable(false);
      })
      .finally(() => {
        if (isMounted) setIsChecking(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { isChecking, isUpdateAvailable };
}
