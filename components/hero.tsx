'use client';

import { motion } from 'framer-motion';
import Container from './container';
import Heading from './heading';
import { Programs } from './program';
import AutomaticImageSlider from './image-slider';
import { ArrowRight, Award, BookOpen, Users } from 'lucide-react';


export default function Hero() {
  return (
    <section>
      <Container>
        <div className="w-full flex flex-col space-y-10 mx-auto">
          <div className="text-center mx-auto my-10">
            <Heading className="text-4xl md:text-5xl tracking-normal font-bold text-black mb-2">
              Welcome To
            </Heading>

            <Heading
              className="text-3xl md:text-6xl tracking-normal leading-12 font-extrabold bg-gradient-to-r  bg-clip-text text-transparent"
            >
              Department of Computer Science
            </Heading>
          </div>
          <div className="grid lg:grid-cols-2 gap-4 mt-8">
            <motion.div
              initial={{
                opacity: 0,
                x: -50,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="space-y-4 md:space-y-6 h-full flex flex-col  my-2"
            >
              <p className="text-gray-600 text-lg max-w-[450px]">
                Join Vidyasagar University's Computer Science Department and
                embark on a journey of innovation, research, and excellence. Our
                cutting-edge curriculum and world-class faculty prepare you for
                the challenges of the digital age.
              </p>

              <div className="grid grid-cols-3 gap-6 mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Award className="text-blue-600 " size={24} />
                  </div>
                  <div>
                    <p className="text-gray-900">NAAC A+</p>
                    <p className="text-sm text-gray-600">Accredited</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="text-blue-600" size={24} />


                  </div>
                  <div>
                    <p className="text-gray-900">500+</p>
                    <p className="text-sm text-gray-600">Students</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-900">30+</p>
                    <p className="text-sm text-gray-600">Faculty</p>
                  </div>
                </div>
              </div>
              <motion.div className="flex flex-col sm:flex-row gap-4 mt-6">
                <div className="flex flex-wrap gap-4">
                  <button className="bg-blue-600 group cursor-pointer text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                    Explore Programs
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-all duration-200"
                    />
                  </button>
                  <button className="border-2 cursor-pointer border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors">
                    Contact Us
                  </button>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative h-96 rounded-xl overflow-hidden"
              initial={{ scale: 0.95 }}
              whileHover={{ scale: 0.90 }}
            >
              <AutomaticImageSlider />
            </motion.div>
          </div>

          <Programs />
        </div>
      </Container>
    </section>
  );
}
