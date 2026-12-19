"use client";

import { useEffect } from "react";
import { initializeAnalytics } from "@/app/firebase";

export default function FirebaseAnalytics() {
  useEffect(() => {
    void initializeAnalytics();
  }, []);

  return null;
}
