'use client';

import { motion } from 'framer-motion';
import { BookOpen, Users, Zap, Award } from 'lucide-react';

export default function FeaturesSection() {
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

  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Curriculum',
      description:
        'Industry-aligned courses covering programming, data science, AI, and software engineering.',
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description:
        'Learn from experienced professors with research publications and industry experience.',
    },
    {
      icon: Zap,
      title: 'Modern Labs',
      description:
        'State-of-the-art laboratories equipped with latest technologies and tools.',
    },
    {
      icon: Award,
      title: 'Student Success',
      description:
        'Our graduates are placed in leading tech companies globally with competitive packages.',
    },
  ];

  return (
    <section className="px-6 py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Why Choose Our Department?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We combine academic excellence with practical training to prepare
            students for the future.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="p-6 bg-card rounded-lg border border-border"
                variants={itemVariants}
                whileHover={{
                  borderColor: 'hsl(var(--primary))',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                  y: -5,
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                >
                  <Icon className="w-6 h-6 text-accent" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
