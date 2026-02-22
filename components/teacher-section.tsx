'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Teacher {
  id: number;
  name: string;
  title: string;
  specialization: string;
  image: string;
}

export default function TeachersSection() {
  const teachers: Teacher[] = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      title: 'Head of Department',
      specialization: 'Artificial Intelligence',
      image: '/professional-teacher-professor-male-portrait.jpg',
    },
    {
      id: 2,
      name: 'Prof. Anjali Sharma',
      title: 'Senior Faculty',
      specialization: 'Data Science',
      image: '/professional-teacher-professor-female-portrait.jpg',
    },
    {
      id: 3,
      name: 'Dr. Vikram Patel',
      title: 'Faculty',
      specialization: 'Web Development',
      image: '/professional-teacher-professor-male-portrait.jpg',
    },
    {
      id: 4,
      name: 'Dr. Priya Singh',
      title: 'Faculty',
      specialization: 'Cloud Computing',
      image: '/professional-teacher-professor-female-portrait.jpg',
    },
    {
      id: 5,
      name: 'Prof. Amit Gupta',
      title: 'Faculty',
      specialization: 'Database Systems',
      image: '/professional-teacher-professor-male-portrait.jpg',
    },
    {
      id: 6,
      name: 'Dr. Neha Verma',
      title: 'Faculty',
      specialization: 'Cybersecurity',
      image: '/professional-teacher-professor-female-portrait.jpg',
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
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="px-6 py-20 md:py-32 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Faculty
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet our experienced and dedicated faculty members leading the
            Computer Science Department.
          </p>
        </motion.div>

        {/* Teachers Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {teachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              className="bg-background rounded-xl overflow-hidden border border-border"
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {/* Teacher Image */}
              <motion.div
                className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={teacher.image || '/placeholder.svg'}
                  alt={teacher.name}
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Teacher Info */}
              <div className="p-6 space-y-3">
                <motion.h3
                  className="text-xl font-bold text-foreground"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {teacher.name}
                </motion.h3>
                <motion.p
                  className="text-accent font-semibold"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                >
                  {teacher.title}
                </motion.p>
                <motion.p
                  className="text-muted-foreground text-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Specialization: {teacher.specialization}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
