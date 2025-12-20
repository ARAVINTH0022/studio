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
          background-color: hsla(var(--primary), 0.1);
          box-shadow: inset 0 0 25px hsl(var(--primary)),
            inset 10px 0 30px hsla(var(--primary), 0.8),
            inset -10px 0 30px hsl(var(--primary)), inset 10px 0 150px hsla(var(--primary), 0.7),
            inset -10px 0 150px hsl(var(--primary)),
            0 0 25px hsla(var(--primary), 0.8), -5px 0 30px hsl(var(--primary)),
            5px 0 30px hsl(var(--primary));
        }

        .globe.left {
          animation: rotate-left 20s linear infinite;
        }
        
        .globe.right {
          animation: rotate-right 20s linear infinite;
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
        }

        .globe:after {
          top: 50%;
          left: 50%;
          width: 120%;
          height: 120%;
          transform: translate(-50%, -50%);
        }

        .globe.left:before {
          animation: rotate-left 15s linear infinite;
        }
        
        .globe.right:before {
          animation: rotate-right 15s linear infinite;
        }

        .globe.left:after {
          animation: rotate-right 12s linear infinite;
        }
        
        .globe.right:after {
           animation: rotate-left 12s linear infinite;
        }

        @keyframes rotate-left {
          0% {
            transform: rotateY(0deg) rotateX(20deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(20deg);
          }
        }
        
        @keyframes rotate-right {
          0% {
            transform: rotateY(360deg) rotateX(20deg);
          }
          100% {
            transform: rotateY(0deg) rotateX(20deg);
          }
        }
      `}</style>
      <div className="globe left"></div>
      <div className="globe right"></div>
    </div>
  );
}
