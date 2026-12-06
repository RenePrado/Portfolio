import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionReveal';
import { useArchitecturalReveal } from '../useArchitecturalReveal';

const GALLERY_ITEMS = [
  {
    index: '01',
    caption: 'Atrium architecture',
    location: 'Metro Manila',
    src: 'https://res.cloudinary.com/ejgrpxy1/image/upload/f_auto,q_auto,w_800,c_limit/v1796493784/Offline_1.jpg',
  },
  {
    index: '02',
    caption: 'Coastal horizon',
    location: 'PH',
    src: 'https://res.cloudinary.com/ejgrpxy1/image/upload/f_auto,q_auto,w_800,c_limit/v1796493784/Offline_2.jpg',
  },
  {
    index: '03',
    caption: 'Weekend bowling',
    location: 'QC, PH',
    src: 'https://res.cloudinary.com/ejgrpxy1/image/upload/f_auto,q_auto,w_800,c_limit/v1796493783/Offline_3.jpg',
  },
  {
    index: '04',
    caption: 'Treadmill session',
    location: 'QC, PH',
    src: 'https://res.cloudinary.com/ejgrpxy1/image/upload/f_auto,q_auto,w_800,c_limit/v1796493784/Offline_4.jpg',
  },
  {
    index: '05',
    caption: 'Poolside reset',
    location: 'Metro Manila',
    src: 'https://res.cloudinary.com/ejgrpxy1/image/upload/f_auto,q_auto,w_800,c_limit/v1796493784/Offline_5.jpg',
  },
  {
    index: '06',
    caption: 'Evening lounge',
    location: 'Metro Manila',
    src: 'https://res.cloudinary.com/ejgrpxy1/image/upload/f_auto,q_auto,w_800,c_limit/v1796493784/Offline_6.jpg',
  },
];

const TRACK_ITEMS = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

function FilmFrame({ item }) {
  return (
    <figure className="group mr-6 w-[240px] shrink-0 sm:w-[275px]">
      <div className="overflow-hidden rounded-sm border border-black/15 bg-[#EFE9E0]/60 transition-colors duration-300 group-hover:border-[#C25934]/60 dark:border-white/15 dark:bg-white/[0.03] dark:group-hover:border-[#C25934]/60">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            {item.src ? (
              <img
                src={item.src}
                alt={item.caption}
                width={600}
                height={750}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover"
              />
            ) : null}
          </div>
        </div>
      </div>
    </figure>
  );
}

export default function Offline() {
  const reduceMotion = useReducedMotion();
  const { ref, isVisible } = useArchitecturalReveal();

  return (
    <motion.section
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      id="offline"
      className="section-y scroll-mt-24"
    >
      <div className="container-x">
        <SectionHeader>Offline</SectionHeader>
        <p className="-mt-6 mb-2 text-sm text-ink2">
          A few snapshots from life away from the screen.
        </p>
        <div className="relative w-full overflow-x-auto pt-2 motion-safe:overflow-hidden">
          <div className="flex w-max animate-filmstrip hover:[animation-play-state:paused]">
            {TRACK_ITEMS.map((item, i) => (
              <FilmFrame key={`${item.index}-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
