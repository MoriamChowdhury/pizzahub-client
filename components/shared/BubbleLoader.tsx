/*
  From Uiverse.io by LeonKohli - https://uiverse.io/LeonKohli/ordinary-rat-31
  MIT License, Copyright (c) LeonKohli (Leon Kohli)
*/

export default function BubbleLoader({
  className = "",
  size = 20,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`flex h-full items-center justify-center ${className}`}
    >
      <style>{`
        @keyframes pizzahub-bubble-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(2); opacity: 0.5; }
        }
      `}</style>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: size,
            height: size,
            margin: "0 5px",
            borderRadius: "50%",
            backgroundImage: "linear-gradient(to right, #ff6b81, #ff9a44)",
            animation: "pizzahub-bubble-pulse 1.5s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}