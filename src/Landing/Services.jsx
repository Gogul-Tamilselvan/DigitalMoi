import React from 'react';
import { Spade,Timer, Receipt, Scan } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Spade,
      title: "User-Friendly Interface",
      description: "Designed with simplicity in mind, ensuring an intuitive and seamless user experience.",
      color: "bg-blue-500"
    },
    {
      icon: Timer,
      title: "Save Time with Efficiency",
      description: "Achieve more in less time with optimized workflows.",
      color: "bg-purple-500"
    },
    {
      icon: Receipt,
      title: "Effortless Print Options",
      description: "Easily print documents with a single click, tailored to your needs.",
      color: "bg-green-500"
    },
    {
      icon: Scan,
      title: "QR Code Generation:",
      description: "Users can easily view their information by scanning",
      color: "bg-red-500"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Features</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-14 h-14 ${service.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
