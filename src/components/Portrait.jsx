import { useState } from "react";
export default function Portrait({ name, src }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(" ").map((w) => w[0]).join("");
  return (
    <figure className="portrait">
      {failed ? (
        <div className="portrait-fallback" role="img" aria-label="Portrait placeholder: add public/portrait.jpg">
          <span>{initials}</span>
          <small>Add your photo as public/portrait.jpg</small>
        </div>
      ) : (
        <img src={src} alt={`Portrait of ${name}`} onError={() => setFailed(true)} />
      )}
    </figure>
  );
}
