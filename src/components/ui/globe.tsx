'use client';

// Inspired by https://codepen.io/Alca/pen/zzLKyW
export function Globe() {
  return (
    <div className="globe-container absolute inset-0 flex items-center justify-center">
      <style jsx>{`
        .globe-container {
          transform-style: preserve-3d;
        }
        .globe {
          position: relative;
          width: 80%;
          height: 80%;
          border-radius: 50%;
          transform-style: preserve-3d;
          animation: rotate 15s linear infinite;
          background-color: hsla(var(--primary), 0.1);
          box-shadow: inset 0 0 50px hsl(var(--primary)),
            inset 20px 0 60px hsl(var(--primary) / 0.8),
            inset -20px 0 60px #0ff, inset 20px 0 300px hsl(var(--primary) / 0.7),
            inset -20px 0 300px #0ff,
            0 0 50px hsla(var(--primary), 0.8), -10px 0 60px hsl(var(--primary)),
            10px 0 60px #0ff;
        }

        .globe:before,
        .globe:after {
          content: '';
          position: absolute;
          border-radius: 50%;
          box-sizing: border-box;
          border: 1px solid hsla(var(--primary), 0.5);
        }

        .globe:before {
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          animation: rotate 10s linear infinite;
        }

        .globe:after {
          top: 50%;
          left: 50%;
          width: 150%;
          height: 150%;
          transform: translate(-50%, -50%);
          animation: rotate 8s linear infinite reverse;
        }

        .circle {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: transparent;
          border-radius: 50%;
          transform-style: preserve-3d;
          animation: rotate 12s linear infinite;
        }
        
        .circle.reverse {
            animation: rotate 12s linear infinite reverse;
        }

        .circle:before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 120%;
          height: 120%;
          border-radius: 50%;
          border: 1px dashed hsl(var(--primary));
          transform: translate(-50%, -50%);
          animation: rotate 7s linear infinite;
        }

        @keyframes rotate {
          0% {
            transform: rotateY(0deg) rotateX(20deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(20deg);
          }
        }
      `}</style>
      <div className="globe">
        <div className="circle"></div>
        <div className="circle reverse"></div>
      </div>
    </div>
  );
}
