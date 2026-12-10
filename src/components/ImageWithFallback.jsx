import { useState } from "react";
import { ImageOff } from "lucide-react";

export default function ImageWithFallback({ src, alt, className, fallbackSrc, loading }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (src?.trim() && failedSrc !== src) {
    return (
      <img
        key={src}
        src={src}
        alt={alt}
        loading={loading}
        className={className}
        onError={() => setFailedSrc(src)}
      />
    );
  }

  return (
    <div className={`${className} flex min-h-32 flex-col items-center justify-center gap-2 bg-orange-50 p-4 text-center text-sm text-gray-600`}>
      {fallbackSrc ? (
        <img src={fallbackSrc} alt="" className="min-h-0 max-h-36 w-full object-contain" />
      ) : (
        <ImageOff aria-hidden="true" size={28} />
      )}
      <span>Photo unavailable</span>
    </div>
  );
}
