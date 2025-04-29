import React, { useState } from "react"

const Avatar = ({ src, alt = "avatar", size = 40, fallbackText = "👤" }) => {
  const [error, setError] = useState(false)

  return (
    <div
      className="rounded-full overflow-hidden bg-gray-200 flex items-center justify-center text-white text-sm font-medium"
      style={{
        width: typeof size === "number" ? `${size}px` : size,
        height: typeof size === "number" ? `${size}px` : size,
      }}
    >
      {!error ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setError(true)}
        />
      ) : (
        <span>{fallbackText}</span>
      )}
    </div>
  )
}

export default Avatar
