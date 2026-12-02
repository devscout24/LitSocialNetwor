import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { GradientWave, LitLogo } from "@/components/lit-brand";
import { supabase } from "@/lib/supabase";

function extractAuthParams(url: string) {
  const params = new URLSearchParams();
  const queryIdx = url.indexOf("?");
  const hashIdx = url.indexOf("#");

  if (queryIdx !== -1) {
    const queryStr =
      hashIdx !== -1 && hashIdx > queryIdx
        ? url.slice(queryIdx + 1, hashIdx)
        : url.slice(queryIdx + 1);
    new URLSearchParams(queryStr).forEach((v, k) => params.set(k, v));
  }
  if (hashIdx !== -1) {
    const hashStr = url.slice(hashIdx + 1);
    new URLSearchParams(hashStr).forEach((v, k) => params.set(k, v));
  }
  return params;
}

export default function AuthCallbackScreen() {
  const router = useRouter();
  const [statusText, setStatusText] = useState("Completing sign-in...");

  useEffect(() => {
    let active = true;

    async function handleCallback() {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          const params = extractAuthParams(initialUrl);
          const code = params.get("code");
          const accessToken = params.get("access_token");
          const refreshToken = params.get("refresh_token");

          if (code) {
            await supabase.auth.exchangeCodeForSession(code);
          } else if (accessToken && refreshToken) {
            await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });
          }
        }
      } catch (err) {
        console.warn("Auth callback error:", err);
        if (active) {
          setStatusText("Returning to LIT Social...");
        }
      } finally {
        if (active) {
          router.replace("/");
        }
      }
    }

    handleCallback();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <View style={styles.root}>
      <GradientWave height={275} />
      <LitLogo />
      <ActivityIndicator color="#ED4113" size="small" style={{ marginTop: 20 }} />
      <Text style={styles.text}>{statusText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#07070E",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  text: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 14,
  },
});
