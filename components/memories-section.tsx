'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const events = [
  {
    id: 1,
    title: 'Annual Tech Fest 2024',
    date: 'November 15, 2024',
    description:
      'Grand celebration of technology with workshops and competitions',
    image: '/event-tech-fest-conference.jpg',
  },
  {
    id: 2,
    title: 'Alumni Meet & Greet',
    date: 'October 20, 2024',
    description: 'Reconnecting with our successful alumni network',
    image: '/event-alumni-networking.jpg',
  },
  {
    id: 3,
    title: 'Hackathon 2024',
    date: 'September 10, 2024',
    description: '36-hour coding marathon with exciting prizes',
    image: '/event-hackathon-competition.jpg',
  },
  {
    id: 4,
    title: 'Guest Lecture Series',
    date: 'August 5, 2024',
    description: 'Industry experts sharing insights and experiences',
    image: '/event-guest-lecture-seminar.jpg',
  },
  {
    id: 5,
    title: 'Research Symposium',
    date: 'July 12, 2024',
    description: 'Showcase of student and faculty research projects',
    image: '/event-research-symposium.jpg',
  },
  {
    id: 6,
    title: 'Orientation 2024',
    date: 'June 1, 2024',
    description: 'Welcome session for new batch of students',
    image: '/event-orientation-students.jpg',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.3,
    },
  },
};

export default function MemoriesSection() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Department Memories & Events
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrate the moments that define our department's journey and
            success
          </p>
        </motion.div>

        {/* Events Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {events.map((event) => (
            <motion.div
              key={event.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative bg-card rounded-lg overflow-hidden shadow-md border border-border hover:border-accent/50 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden bg-muted">
                <motion.div
                  variants={imageVariants}
                  whileHover="hover"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="w-full h-full"
                >
                  <Image
                    src={event.image || '/placeholder.svg'}
                    alt={event.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-5">
                <motion.p
                  className="text-sm text-accent font-semibold mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  {event.date}
                </motion.p>
                <motion.h3
                  className="text-xl font-bold text-foreground mb-2 line-clamp-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  {event.title}
                </motion.h3>
                <motion.p
                  className="text-sm text-muted-foreground line-clamp-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  {event.description}
                </motion.p>
              </div>

              {/* Accent Border on Hover */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-accent"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
