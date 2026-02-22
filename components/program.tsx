'use client';

import { GraduationCap, Code, Cpu, Database, Brain } from 'lucide-react';
import SubHeading from './subheading';
import Heading from './heading';


const programs = [
  {
    icon: GraduationCap,
    title: 'M.Sc. in Computer Science',
    duration: '2 Years',
    description:
      'The M. Sc in Computer Science is a two years (four semesters) course. Admission to M.Sc. computer science is granted to students who have qualified in the B.Sc. Computer Science (Hons.) and is strictly on the basis of the rules laid down by the government. The maximum seat capacity of this course is 37 students.',
    highlights: [
      'Machine Learning',
      'Artificial Intelligence',
      'Advanced Algorithms',
      'Research Methods',
    ],
  },
  {
    icon: Code,
    title: 'Master of Computer Application(MCA)',
    duration: '2 Years',
    description:
      'The Master of Computer Applications (MCA) Program is a three years (six semesters) course open to graduates in any stream having studied Mathematics up to 10+2 level. The program is a right mix of Core and Application areas approved by AICTE.Admission to MCA course is made on the basis of performance in joint entrance examination for computer application (JECA) held by the West Bengal Joint Entrance Examination Board with a maximum seat capacity of 60 students.',
    highlights: [
      'Data Structures',
      'Algorithms',
      'Web Development',
      'Database Systems',
    ],
  },
  {
    icon: Cpu,
    title: 'Ph.D. in Computer Science',
    duration: '3-5 Years',
    description:
      'Doctoral program for research in cutting-edge areas of computer science and technology.',
    highlights: [
      'Research Focus',
      'Publications',
      'Innovation',
      'Expert Guidance',
    ],
  },
  {
    icon: Brain,
    title: 'M.TECH',
    duration: '2 Years',
    description:
      'The Master of Technology (M.Tech) Program is a three years (six semesters) course open to graduates in any stream having studied Mathematics up to 10+2 level. The program is a right mix of Core and Application areas approved by AICTE.Admission to MCA course is made on the basis of performance in joint entrance examination for computer application (JECA) held by the West Bengal Joint Entrance Examination Board with a maximum seat capacity of 60 students.',
    highlights: [
      'Data Structures',
      'Algorithms',
      'Web Development',
      'Database Systems',
    ],
  },
  {
    icon: Database,
    title: 'Certificate Programs',
    duration: '6 Months',
    description:
      'Short-term specialized courses in emerging technologies and industry-relevant skills.',
    highlights: [
      'Cloud Computing',
      'Cybersecurity',
      'Data Science',
      'Mobile Development',
    ],
  },
];

export function Programs() {
  return (

    <section id="programs" className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">

          <Heading as="h2" className="text-gray-900 mb-4">

            <span className="bg-gradient-primary !bg-clip-text text-transparent">
              Academic
            </span>

            <span className="text-foreground"> Programs</span>

          </Heading>
          <SubHeading
            as="p"
            className="text-xs text-muted-foreground max-w-2xl mx-auto"
          >
            Explore our diverse range of programs designed to prepare you for a
            successful career in technology
          </SubHeading>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-blue-600" size={28} />
                </div>
                <h3 className="text-gray-900 mb-2 text-xl">{program.title}</h3>
                <p className="text-sm text-blue-600 mb-3">{program.duration}</p>
                <p className="text-neutral-600 leading-6 line-clamp-5 mb-4">
                  {program.description}
                </p>
                <div className="flex w-full flex-wrap gap-4">
                  {program.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
