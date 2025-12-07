import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Hand } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MinistryCard from '../components/MinistryCard';

const GetInvolved = () => {
  const ministries = [
    {
      title: 'Children\'s Ministry',
      description: 'A fun and safe environment where children can learn about God\'s love through engaging activities, Bible stories, and age-appropriate worship. Our dedicated volunteers create memorable experiences that help young hearts grow in faith.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop',
      link: '/get-involved/children',
      ageRange: 'Ages 0-12'
    },
    {
      title: 'Youth Ministry',
      description: 'An exciting community for teenagers to explore their faith, build lasting friendships, and discover their purpose. Through dynamic worship, relevant teaching, and fun activities, we help young people navigate life with Christ.',
      image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&h=400&fit=crop',
      link: '/get-involved/youth',
      ageRange: 'Ages 13-18'
    },
    {
      title: 'Adult Ministry',
      description: 'Opportunities for adults to grow spiritually, serve others, and build meaningful relationships. From Bible studies to service projects, we offer various ways for adults to deepen their faith and make a difference.',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop',
      link: '/get-involved/adults',
      ageRange: 'Ages 18+'
    }
  ];

  const opportunities = [
    {
      icon: Users,
      title: 'Small Groups',
      description: 'Join a small group to build deeper relationships and grow in faith together.'
    },
    {
      icon: Heart,
      title: 'Volunteer Teams',
      description: 'Use your gifts and talents to serve in various ministry areas throughout the church.'
    },
    {
      icon: Hand,
      title: 'Community Service',
      description: 'Make a difference in our local community through outreach and service projects.'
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
            <h1 className="text-5xl font-bold mb-6">Get Involved</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Discover your place in our church family. Whether you're looking to grow in faith, 
              serve others, or build relationships, there's a place for you at Grace Church.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ministries by Age Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ministries for Every Age</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From our youngest members to our most seasoned saints, we have ministries 
              designed to help everyone grow in their relationship with God.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {ministries.map((ministry, index) => (
              <motion.div
                key={ministry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <MinistryCard {...ministry} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to Get Involved Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ways to Get Involved</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              There are many ways to connect and contribute to our church community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {opportunities.map((opportunity, index) => (
              <motion.div
                key={opportunity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-[#050E3C] rounded-full flex items-center justify-center mx-auto mb-6">
                  <opportunity.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{opportunity.title}</h3>
                <p className="text-gray-600 leading-relaxed">{opportunity.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Steps Section */}
      <section className="py-20 bg-[#050E3C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Take the Next Step?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              We'd love to help you find your place in our church family. Contact us to learn more 
              about our ministries and how you can get involved.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
                <p className="text-gray-200">Join us for Sunday worship at 10:00 AM</p>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Connect</h3>
                <p className="text-gray-200">Fill out a connection card or contact our office</p>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Serve</h3>
                <p className="text-gray-200">Find your ministry and start making a difference</p>
              </div>
            </div>
            
            <button className="mt-8 bg-white text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Contact Us Today
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetInvolved;