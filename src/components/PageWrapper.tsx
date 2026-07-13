/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode, useEffect } from 'react';
import { motion } from 'motion/react';

interface PageWrapperProps {
  children: ReactNode;
  id?: string;
  key?: any;
}

export default function PageWrapper({ children, id }: PageWrapperProps) {
  useEffect(() => {
    // Scroll to top on navigation to ensure premium experience
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [id]);

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] // Custom quintic ease-out curve like high-end iOS/Apple layouts
      }}
      className="w-full min-h-screen"
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  key?: any;
}

export function ScrollReveal({ children, delay = 0, className = '', direction = 'up' }: RevealProps) {
  const getVariants = () => {
    const offset = 40;
    const initialPos = {
      up: { y: offset },
      down: { y: -offset },
      left: { x: offset },
      right: { x: -offset }
    };

    return {
      hidden: {
        opacity: 0,
        ...initialPos[direction]
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration: 0.8,
          delay: delay,
          ease: [0.16, 1, 0.3, 1]
        }
      }
    };
  };

  return (
    <motion.div
      variants={getVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
