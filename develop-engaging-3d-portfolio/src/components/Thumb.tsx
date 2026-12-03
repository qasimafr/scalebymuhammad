import { useRef, useState } from "react";
import { FALLBACKS, thumbUrl } from "../data";

type Props = {
  id: string;
  index: number;
  alt: string;
  className?: string;
};

/** Drive thumbnail with a generated film-texture plate as fallback. */
export default function Thumb({ id, index, alt, className = "" }: Props) {
  const [src, setSrc] = useState(() => thumbUrl(id));
  const stage = useRef(0);

  const handleError = () => {
    if (stage.current === 0) {
      stage.current = 1;
      setSrc(FALLBACKS[index % FALLBACKS.length]);
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
}
