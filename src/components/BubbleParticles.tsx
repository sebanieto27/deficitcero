import { motion } from 'framer-motion';
import './BubbleParticles.css';

interface BubbleParticlesProps {
  trigger: boolean;
}

export const BubbleParticles = ({ trigger }: BubbleParticlesProps) => {
  if (!trigger) return null;

  const particles = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="particles-container">
      {particles.map((i) => {
        const angle = (i / particles.length) * Math.PI * 2;
        const distance = 60 + Math.random() * 40;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        return (
          <motion.div
            key={i}
            className="particle"
            initial={{ 
              x: 0, 
              y: 0, 
              scale: 1, 
              opacity: 1 
            }}
            animate={{
              x,
              y,
              scale: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          />
        );
      })}
    </div>
  );
};
