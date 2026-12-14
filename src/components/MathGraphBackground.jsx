import { motion, useReducedMotion } from 'framer-motion';

function MathGraphBackground() {
  const reduceMotion = useReducedMotion();
  const loop = (duration, delay = 0) => ({
    duration,
    delay,
    repeat: Infinity,
    repeatType: 'mirror',
    ease: 'easeInOut',
  });
  const motionProps = (animate, transition) => (
    reduceMotion ? {} : { animate, transition }
  );

  return (
    <div className="math-backdrop pointer-events-none fixed inset-x-0 top-16 bottom-0 z-0 overflow-hidden select-none md:top-20" aria-hidden="true">
      <svg
        className="math-tessellation absolute -inset-[8%] h-[116%] w-[116%] text-purple-700 dark:text-violet-300"
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id="triangle-mesh" width="180" height="156" patternUnits="userSpaceOnUse">
            <path d="M0 156L90 0L180 156M0 156H180M90 0L0 0M90 0L180 0M0 0L90 156M180 0L90 156" stroke="currentColor" strokeWidth="0.9" />
          </pattern>
        </defs>
        <rect width="1200" height="900" fill="url(#triangle-mesh)" />
      </svg>

      <motion.svg
        className="math-network absolute -inset-[8%] h-[116%] w-[116%] text-purple-800 dark:text-violet-300"
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        {...motionProps({ x: [-18, 20], y: [12, -15] }, loop(24))}
      >
        <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
          <motion.path
            d="M72 170L166 74L260 170L354 74L448 170L542 74"
            {...motionProps({ pathLength: [0.1, 1] }, loop(9))}
          />
          <motion.path
            d="M72 170L72 360L166 265L260 360L260 170L354 265L448 170L448 360L542 265"
            {...motionProps({ pathLength: [1, 0.12] }, loop(12, 1.5))}
          />
          <motion.path
            d="M682 178L776 82L870 178L964 82L1058 178L1152 82"
            {...motionProps({ pathLength: [0.08, 1] }, loop(11, 2))}
          />
          <motion.path
            d="M682 178L682 368L776 273L870 368L870 178L964 273L1058 178L1058 368L1152 273"
            {...motionProps({ pathLength: [1, 0.1] }, loop(13, 0.8))}
          />
          <motion.path
            d="M78 620L168 528L258 620L348 528L438 620L528 528"
            {...motionProps({ pathLength: [0.12, 1] }, loop(10, 1))}
          />
          <motion.path
            d="M678 642L772 546L866 642L960 546L1054 642L1148 546"
            {...motionProps({ pathLength: [1, 0.12] }, loop(12, 2.5))}
          />
        </g>

        <g fill="currentColor">
          <motion.circle className="math-node" cx="166" cy="74" r="3.5" {...motionProps({ scale: [0.7, 1.7, 0.7], opacity: [0.45, 1, 0.45] }, loop(3.8))} />
          <motion.circle className="math-node" cx="260" cy="170" r="3.5" {...motionProps({ scale: [1.6, 0.7, 1.6], opacity: [1, 0.45, 1] }, loop(4.6, 0.8))} />
          <motion.circle className="math-node" cx="354" cy="74" r="3.5" {...motionProps({ scale: [0.7, 1.8, 0.7], opacity: [0.4, 1, 0.4] }, loop(3.4, 1.3))} />
          <motion.circle className="math-node" cx="448" cy="170" r="3.5" {...motionProps({ scale: [1.5, 0.65, 1.5], opacity: [1, 0.45, 1] }, loop(4.2, 1.8))} />
          <motion.circle className="math-node" cx="776" cy="82" r="3.5" {...motionProps({ scale: [0.7, 1.7, 0.7], opacity: [0.45, 1, 0.45] }, loop(4.1, 0.4))} />
          <motion.circle className="math-node" cx="870" cy="178" r="3.5" {...motionProps({ scale: [1.6, 0.7, 1.6], opacity: [1, 0.45, 1] }, loop(3.6, 1.1))} />
          <motion.circle className="math-node" cx="964" cy="82" r="3.5" {...motionProps({ scale: [0.7, 1.8, 0.7], opacity: [0.4, 1, 0.4] }, loop(4.4, 1.7))} />
          <motion.circle className="math-node" cx="1058" cy="178" r="3.5" {...motionProps({ scale: [1.5, 0.65, 1.5], opacity: [1, 0.45, 1] }, loop(3.9, 2.2))} />
          <motion.circle className="math-node" cx="168" cy="528" r="3.5" {...motionProps({ scale: [0.7, 1.7, 0.7], opacity: [0.45, 1, 0.45] }, loop(4.3, 0.6))} />
          <motion.circle className="math-node" cx="348" cy="528" r="3.5" {...motionProps({ scale: [1.6, 0.7, 1.6], opacity: [1, 0.45, 1] }, loop(3.7, 1.5))} />
          <motion.circle className="math-node" cx="772" cy="546" r="3.5" {...motionProps({ scale: [0.7, 1.8, 0.7], opacity: [0.4, 1, 0.4] }, loop(4, 0.9))} />
          <motion.circle className="math-node" cx="960" cy="546" r="3.5" {...motionProps({ scale: [1.5, 0.65, 1.5], opacity: [1, 0.45, 1] }, loop(4.5, 1.9))} />
        </g>

        <motion.g
          className="math-polygon"
          stroke="currentColor"
          strokeWidth="1.6"
          {...motionProps({ rotate: [-18, 20], x: [-12, 14], y: [8, -10] }, loop(12))}
        >
          <path d="M50 470L75 425L125 425L150 470L125 515L75 515Z" />
        </motion.g>
        <motion.g
          className="math-polygon"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          {...motionProps({ rotate: [16, -24], x: [10, -14], y: [-8, 12] }, loop(10, 1.5))}
        >
          <path d="M1030 720L1070 650L1110 720Z" />
        </motion.g>
        <motion.g
          className="math-polygon"
          stroke="currentColor"
          strokeWidth="1.6"
          {...motionProps({ rotate: [-12, 22], x: [-10, 12], y: [10, -8] }, loop(14, 2.5))}
        >
          <path d="M100 250L130 220L160 250L130 280Z" />
        </motion.g>
      </motion.svg>
    </div>
  );
}

export default MathGraphBackground;
