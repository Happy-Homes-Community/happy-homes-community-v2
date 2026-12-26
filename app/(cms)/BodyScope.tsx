"use client";

import { useEffect } from "react";

// Outstatic scopes its admin CSS to #outstatic and renders dialogs/portals on <body>,
// so the id must sit on <body>. Adding it only while the CMS is mounted keeps that
// CSS from leaking onto the public site.
export default function BodyScope() {
  useEffect(() => {
    document.body.id = "outstatic";
    return () => {
      document.body.removeAttribute("id");
    };
  }, []);

  return null;
}
