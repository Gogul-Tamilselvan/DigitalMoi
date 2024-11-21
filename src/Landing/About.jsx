import React from 'react';
import { Users, Target, Zap } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Our diverse team brings years of experience across multiple industries."
    },
    {
      icon: Target,
      title: "Clear Vision",
      description: "We focus on delivering measurable results that align with your goals."
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround without compromising on quality and attention to detail."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Who We Are</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're a team of passionate creators dedicated to building exceptional digital solutions
            that make a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <item.icon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">{item.title}</h3>
              <p className="text-gray-600 text-center">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
