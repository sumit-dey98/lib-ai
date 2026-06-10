"use client";

import {Loader2} from "lucide-react";

type LoadingOverlayProps = {
  title?: string;
  description?: string;
};

function LoadingOverlay({
                          title = "Preparing your manuscript",
                          description = "We are uploading your files and starting the synthesis process.",
                        }: LoadingOverlayProps) {
  return (
    <div className="loading-wrapper">
      <div className="loading-shadow-wrapper bg-(--bg-card) shadow-soft-lg">
        <div className="loading-shadow rounded-4xl bg-(--bg-card) p-8 text-center">
          <Loader2 className="loading-animation size-10 text-(--color-brand)"/>
          <div className="space-y-2">
            <h2 className="loading-title font-serif">{title}</h2>
            <p className="max-w-sm text-sm leading-6 text-(--text-secondary)">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export {LoadingOverlay};
