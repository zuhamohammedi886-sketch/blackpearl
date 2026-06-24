import React from 'react';
import { motion } from 'framer-motion';
import { MonitorSmartphone, Smartphone, TrendingUp, Truck, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: "web-dev",
      icon: <MonitorSmartphone size={40} className="text-primary" />,
      title: "Web Development",
      subtitle: "Your Digital Storefront",
      description: "Your website is the heart of your online market. We build stunning, high-converting platforms designed to turn visitors into loyal customers and scale your brand globally.",
      features: ["Custom React & Next.js Apps", "Scalable Backend Architectures", "Award-Winning UI/UX Design", "High-Conversion E-commerce"],
    },
    {
      id: "mobile-dev",
      icon: <Smartphone size={40} className="text-primary" />,
      title: "Mobile App Development",
      subtitle: "Direct Customer Access",
      description: "Keep your business in your customers' pockets. We build intuitive, powerful mobile applications that drive engagement, retention, and seamless transactions on the go.",
      features: ["Native iOS (Swift)", "Native Android (Kotlin)", "React Native / Flutter", "Performance Optimization"],
    },
    {
      id: "marketing",
      icon: <TrendingUp size={40} className="text-primary" />,
      title: "Growth & Marketing",
      subtitle: "Market Domination",
      description: "We ensure your online market gets seen. Our data-driven marketing strategies aggressively expand your reach, capture high-intent leads, and multiply your revenue.",
      features: ["Technical & Content SEO", "High-ROI PPC Campaigns", "Viral Social Strategies", "Conversion Rate Optimization"],
    },
    {
      id: "logistics",
      icon: <Truck size={40} className="text-primary" />,
      title: "Operations & Logistics",
      subtitle: "Frictionless Fulfillment",
      description: "Scale without the headache. We manage your end-to-end logistics and supply chain operations, ensuring your physical product delivery matches the excellence of your digital market.",
      features: ["Algorithmic Route Optimization", "Automated Inventory Systems", "Global Fulfillment Routing", "ERP Integration"],
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen relative z-10"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-32 relative">
        <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -top-10 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            Architecting <span className="text-primary/80 italic">Growth.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            We don't just build software. We construct your entire online market, drive targeted traffic, and seamlessly manage your physical logistics.
          </p>
        </motion.div>
      </div>

      {/* Services Stack */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-32">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}
            >
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="glass-card aspect-square md:aspect-[4/3] rounded-[2rem] flex items-center justify-center p-12 relative overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                  {/* Abstract background shapes inside card */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-32 h-32 rounded-full glass flex items-center justify-center shadow-[0_0_50px_rgba(230,213,184,0.1)]"
                  >
                    {React.cloneElement(service.icon, { size: 48 })}
                  </motion.div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 space-y-8 relative">
                <div>
                  <span className="text-gray-500 uppercase tracking-widest text-sm font-semibold">{service.subtitle}</span>
                  <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">{service.title}</h2>
                  <p className="text-xl text-gray-400 font-light leading-relaxed">{service.description}</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  {service.features.map((feature, fIndex) => (
                    <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }} key={fIndex} className="flex items-start">
                      <CheckCircle className="text-primary w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                      <span className="text-gray-300 font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>
                
                <div className="pt-8">
                  <a href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white/5 hover:bg-primary hover:text-black text-white rounded-full font-semibold transition-all duration-300 border border-white/10 hover:border-transparent group">
                    Initiate Project
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Services;
