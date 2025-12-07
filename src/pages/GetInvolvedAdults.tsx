import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Heart, Hand, Coffee, Globe } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const GetInvolvedAdults = () => {
  const programs = [
    // {
    //   icon: BookOpen,
    //   title: 'Bible Study Groups',
    //   description: 'Weekly Bible studies for men, women, and mixed groups focusing on spiritual growth.',
    //   time: 'Various Times'
    // },
    // {
    //   icon: Coffee,
    //   title: 'Life Groups',
    //   description: 'Small groups that meet in homes for fellowship, prayer, and mutual support.',
    //   time: 'Weekly Meetings'
    // },
    {
      icon: Heart,
      title: 'Marriage Ministry',
      description: 'Programs designed to strengthen marriages and support couples at every stage.',
      time: 'Monthly Events'
    },
    // {
    //   icon: Hand,
    //   title: 'Volunteer Teams',
    //   description: 'Opportunities to serve in various ministries using your gifts and talents.',
    //   time: 'Ongoing'
    // },
    {
      icon: Globe,
      title: 'Missions Team',
      description: 'Local and international mission opportunities to serve communities in need.',
      time: 'Quarterly Trips'
    },
    {
      icon: Heart,
      title: 'Mentorship Program',
      description: 'One-on-one mentoring relationships with caring adult leaders.',
      time: 'Ongoing'
    }
  ];

  const ministryAreas = [
    {
      title: 'Worship Team',
      description: 'Musicians, vocalists, and technical support for our worship services.',
      opportunities: ['Vocals', 'Instruments', 'Sound/Tech', 'Media']
    },
    {
      title: 'Hospitality',
      description: 'Welcome guests and create a warm, inviting atmosphere for all visitors.',
      opportunities: ['Greeters', 'Ushers', 'Coffee Team', 'Guest Services']
    },
    {
      title: 'Children & Youth',
      description: 'Support our next generation through teaching and mentoring opportunities.',
      opportunities: ['Teachers', 'Small Group Leaders', 'Event Helpers', 'Mentors']
    },
    {
      title: 'Community Outreach',
      description: 'Serve our local community through various outreach programs and events.',
      opportunities: ['Food Pantry', 'Community Events', 'Prison Ministry', 'Hospital Visits']
    }
  ];

  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#050E3C] to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Users className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Adult Ministry</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Discover meaningful ways to grow in faith, build lasting relationships, and make a 
              difference in your community through our adult ministry programs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer a variety of programs designed to help adults at every stage of life 
              grow spiritually and connect with others in meaningful ways.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-[#050E3C] rounded-full flex items-center justify-center mb-4">
                  <program.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{program.title}</h3>
                <p className="text-gray-600 mb-3">{program.description}</p>
                <p className="text-[#050E3C] font-medium">{program.time}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministry Areas Section */}
      {/* <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ways to Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Use your gifts and talents to serve others and make a difference in our church 
              and community through these ministry opportunities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ministryAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{area.title}</h3>
                <p className="text-gray-600 mb-6">{area.description}</p>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Opportunities:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {area.opportunities.map((opportunity) => (
                      <div
                        key={opportunity}
                        className="bg-gray-100 rounded-lg px-3 py-2 text-sm text-gray-700"
                      >
                        {opportunity}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Life Stages Section */}
      {/* <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Every Stage of Life</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No matter what stage of life you're in, we have programs and communities 
              designed to support and encourage you in your faith journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Young Adults (18-35)',
                description: 'Navigate early career, relationships, and life decisions with a community of peers.',
                features: ['Career guidance', 'Relationship support', 'Social events', 'Service opportunities']
              },
              {
                title: 'Families (All Ages)',
                description: 'Support for parents and families at every stage of the parenting journey.',
                features: ['Parenting classes', 'Family events', 'Marriage support', 'Children\'s programs']
              },
              {
                title: 'Senior Adults (55+)',
                description: 'Wisdom, fellowship, and continued growth in the golden years of life.',
                features: ['Bible studies', 'Social activities', 'Travel opportunities', 'Mentoring programs']
              }
            ].map((stage, index) => (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{stage.title}</h3>
                <p className="text-gray-600 mb-6">{stage.description}</p>
                
                <ul className="space-y-2">
                  {stage.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[#050E3C] rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Call to Action */}
      <section className="py-20 bg-[#050E3C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Find Your Place</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Whether you're looking to grow in your faith, serve others, or build meaningful 
              relationships, we'd love to help you find your place in our adult ministry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Join a Life Group
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#050E3C] transition-all duration-300 transform hover:scale-105">
                Explore Volunteer Opportunities
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetInvolvedAdults;