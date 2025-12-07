import React from 'react';
import { motion } from 'framer-motion';
import { Baby, Users, BookOpen, Music, Palette, Heart } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const GetInvolvedChildren = () => {
  const programs = [
    {
      icon: Baby,
      title: 'Star Seeds (0-13 years)',
      description: 'A safe, loving environment for our youngest members with trained caregivers.',
      time: 'Sunday 10:00 AM'
    },
    // {
    //   icon: BookOpen,
    //   title: 'Preschool Ministry (3-5 years)',
    //   description: 'Bible stories, songs, and activities designed for curious little minds.',
    //   time: 'Sunday 10:00 AM'
    // },
    {
      icon: Users,
      title: 'Destiny Arrows (13-17 years)',
      description: 'Interactive lessons, games, and worship experiences for school-age children.',
      time: 'Sunday 10:00 AM'
    },
    // {
    //   icon: Music,
    //   title: 'Children\'s Choir',
    //   description: 'Learn worship songs and perform during special church services.',
    //   time: 'Wednesday 6:00 PM'
    // },
    {
      icon: Palette,
      title: 'Summer Bootcamp',
      description: 'Annual summer program filled with crafts, games, and Bible adventures.',
      time: 'Summer Program'
    },
    // {
    //   icon: Heart,
    //   title: 'Kids Service Projects',
    //   description: 'Age-appropriate ways for children to serve others and show God\'s love.',
    //   time: 'Monthly Events'
    // }
  ];

  const activities = [
    {
      title: 'Bible Stories',
      description: 'Engaging storytelling that brings Scripture to life for young hearts.'
    },
    {
      title: 'Worship & Music',
      description: 'Fun songs and movements that help children express their love for God.'
    },
    {
      title: 'Arts & Crafts',
      description: 'Creative activities that reinforce biblical lessons and encourage imagination.'
    },
    {
      title: 'Games & Activities',
      description: 'Interactive games that teach important values while having fun.'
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
            <Baby className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Children's Ministry</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              A place where children can discover God's love, make friends, and grow in faith 
              through fun, age-appropriate activities and caring relationships.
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
              We offer various programs designed to meet children at their developmental stage 
              and help them grow in their relationship with Jesus.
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

      {/* What We Do Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">What We Do</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our children's ministry is designed to create a fun, safe, and nurturing environment 
                where kids can learn about God's love through engaging activities and meaningful relationships.
              </p>
              
              <div className="space-y-6">
                {activities.map((activity, index) => (
                  <motion.div
                    key={activity.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-2 h-2 bg-[#050E3C] rounded-full mt-3 flex-shrink-0"></div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{activity.title}</h3>
                      <p className="text-gray-600">{activity.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=500&fit=crop"
                alt="Children in ministry"
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safety & Care Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Safety & Care</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your child's safety and well-being are our top priorities. We maintain the highest 
              standards of care and security in all our children's programs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Background Checks',
                description: 'All volunteers undergo thorough background screening'
              },
              {
                title: 'Secure Check-in',
                description: 'Safe and secure check-in/check-out system for all children'
              },
              {
                title: 'Trained Teacher',
                description: 'Our team is trained in child safety and emergency procedures'
              },
              {
                title: 'Age-Appropriate',
                description: 'Programs designed specifically for each age group'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white rounded-lg shadow-lg"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-[#050E3C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Join Our Children's Ministry</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              We'd love to welcome your child into our ministry family. Come visit us this Sunday 
              and see how we're helping children grow in their faith.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Visit This Sunday
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#050E3C] transition-all duration-300 transform hover:scale-105">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetInvolvedChildren;