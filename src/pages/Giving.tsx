import React from 'react';
import { motion } from 'framer-motion';
import { Heart, CreditCard, Banknote, Smartphone, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const GivingPage = () => {
  const givingOptions = [
    {
      icon: CreditCard,
      title: 'Online Giving',
      description: 'Give securely online using your debit or credit card.',
      link: '/give/start' // Now directs to the multistep donation flow
    },
    {
      icon: Banknote,
      title: 'Bank Transfer',
      description: 'Send your giving directly through bank transfer.',
      link: '/give/start' // All now funnel into donation flow
    },
    {
      icon: Smartphone,
      title: 'Mobile & USSD Giving',
      description: 'Give quickly using your mobile phone or USSD code.',
      link: '/give/start'
    }
  ];

  const donationTypes = [
    {
      icon: Gift,
      title: 'Tithes & Offerings',
      description: 'Honor God with your tithes and support the ministry through offerings.'
    },
    {
      icon: Heart,
      title: 'Partnership & Missions',
      description: 'Support church missions, outreach, and community impact projects.'
    },
    {
      icon: Banknote,
      title: 'Seed & Thanksgiving',
      description: 'A special expression of gratitude and faith.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#050E3C] to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Heart className="w-16 h-16 mx-auto mb-6 text-red-400" />
            <h1 className="text-5xl font-bold mb-6">Giving & Donations</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Your generosity fuels our mission. Every gift helps us spread the gospel, 
              reach communities, and transform lives through Christ.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ways to Give</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose a giving category that best matches your form of worship and generosity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {donationTypes.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300 text-center"
              >
                <item.icon className="w-14 h-14 mx-auto text-[#050E3C] mb-6" />
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Giving Methods */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Giving Methods</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Select the most convenient way for you to give.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {givingOptions.map((option, index) => (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 text-center cursor-pointer"
              >
                <Link to={option.link} className="block">
                  <option.icon className="w-14 h-14 mx-auto text-[#050E3C] mb-6" />
                  <h3 className="text-2xl font-semibold mb-3">{option.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {option.description}
                  </p>
                  <span className="text-[#050E3C] font-semibold hover:underline">
                    Give Now →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#050E3C] text-white">
        <div className="max-w-5xl mx-auto text-center px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Thank You for Your Generosity
          </motion.h2>

          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-10">
            Every seed you sow supports our ministry, outreach, missions, building projects, 
            and transformation of lives. We deeply appreciate you.
          </p>

          <Link
            to="/give/start"
            className="bg-white text-[#050E3C] px-10 py-4 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105 inline-block"
          >
            Give Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GivingPage;
