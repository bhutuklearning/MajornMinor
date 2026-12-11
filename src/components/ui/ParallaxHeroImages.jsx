import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion';

const IMAGE_POSITIONS = [
  { className: 'left-[2%] top-[14%] hidden w-[18%] rotate-[-6deg] xl:block', depth: 0.8 },
  { className: 'right-[2%] top-[16%] hidden w-[18%] rotate-[6deg] xl:block', depth: 0.65 },
  { className: 'left-[2%] bottom-[12%] hidden w-[18%] rotate-[5deg] xl:block', depth: 0.55 },
  { className: 'right-[2%] bottom-[11%] hidden w-[18%] rotate-[-5deg] xl:block', depth: 0.75 }
];

function ParallaxImage({ src, position, pointerX, pointerY, index }) {
  const x = useTransform(pointerX, [-1, 1], [-position.depth * 24, position.depth * 24]);
  const y = useTransform(pointerY, [-1, 1], [-position.depth * 18, position.depth * 18]);

  return (
    <motion.div
      aria-hidden="true"
      className={`absolute aspect-[4/3] overflow-hidden rounded-2xl border border-surface/80 bg-surface shadow-xl ${position.className}`}
      style={{ x, y }}
    >
      <img
        src={src}
        alt=""
        loading={index < 4 ? 'eager' : 'lazy'}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

export default function ParallaxHeroImages({ images, mobileImages = images, backgroundImage, children }) {
  const reducedMotion = useReducedMotion();
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 70, damping: 24 });
  const pointerY = useSpring(rawPointerY, { stiffness: 70, damping: 24 });

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    rawPointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    rawPointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  };

  const resetPointer = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-hero-ink px-4 pt-24 pb-10 sm:px-6 sm:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={backgroundImage}
          alt=""
          className="h-full w-full scale-105 object-cover opacity-60 blur-sm"
        />
        <div className="absolute inset-0 bg-hero-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-br from-hero-ink/35 via-transparent to-hero-ink/35" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        {images.slice(0, IMAGE_POSITIONS.length).map((src, index) => (
          <ParallaxImage
            key={`${src}-${index}`}
            src={src}
            index={index}
            position={IMAGE_POSITIONS[index]}
            pointerX={pointerX}
            pointerY={pointerY}
          />
        ))}
      </div>
      <div className="relative z-10 flex w-full flex-col items-center">
        {children}
        <div className="mt-2 flex w-full max-w-[14rem] items-center justify-center gap-3 px-4 xl:hidden">
          {mobileImages.slice(0, 2).map((src, index) => (
            <div
              key={`${src}-mobile-${index}`}
              className={`aspect-[4/3] w-1/2 overflow-hidden rounded-xl border border-surface/80 bg-surface shadow-xl ${
                index === 0 ? '-rotate-3' : 'rotate-3'
              }`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
