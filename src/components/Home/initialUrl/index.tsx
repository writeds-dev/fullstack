"use client";
import { useEffect } from "react";

export default function InitialUrl() {

  useEffect(() => {
    if (typeof window !== "undefined") {
          const initialUrl = window.location.href;
          localStorage.setItem('initial_url', initialUrl);
    }
  }, []);

  return null;
}
