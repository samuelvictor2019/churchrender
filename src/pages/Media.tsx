import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Headphones, Video, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SermonCard from '../components/SermonCard';

const Media = () => {
  const [selectedType, setSelectedType] = useState('All');

  const sermons = [
    {
      id: '1',
      title: 'Walking in Faith',
      speaker: 'Pastor John Smith',
      date: new Date('2025-01-19'),
      duration: '45:30',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop',
      type: 'video' as const,
      description: 'Discover what it means to walk by faith and not by sight in our daily lives.'
    },
    {
      id: '2',
      title: 'The Power of Prayer',
      speaker: 'Pastor Sarah Johnson',
      date: new Date('2025-01-12'),
      duration: '38:15',
      thumbnail: 'https://images.unsplash.com/photo-1438032005730-c779502df39b?w=500&h=300&fit=crop',
      type: 'audio' as const,
      description: 'Understanding the transformative power of prayer in our relationship with God.'
    },
    {
      id: '3',
      title: 'Love Your Neighbor',
      speaker: 'Pastor John Smith',
      date: new Date('2025-01-05'),
      duration: '42:20',
      thumbnail: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&h=300&fit=crop',
      type: 'video' as const,
      description: 'Exploring what it truly means to love our neighbors as ourselves.'
    },
    {
      id: '4',
      title: 'Finding Hope in Difficult Times',
      speaker: 'Pastor Michael Brown',
      date: new Date('2024-12-29'),
      duration: '35:45',
      thumbnail: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&h=300&fit=crop',
      type: 'audio' as const,
      description: 'How to maintain hope and trust in God during life\'s challenging seasons.'
    },
    {
      id: '5',
      title: 'The Gift of Grace',
      speaker: 'Pastor John Smith',
      date: new Date('2024-12-22'),
      duration: '40:10',
      thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=300&fit=crop',
      type: 'video' as const,
      description: 'Understanding God\'s amazing grace and how it transforms our lives.'
    },
    {
      id: '6',
      title: 'Building Strong Relationships',
      speaker: 'Pastor Sarah Johnson',
      date: new Date('2024-12-15'),
      duration: '37:30',
      thumbnail: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=500&h=300&fit=crop',
      type: 'audio' as const,
      description: 'Biblical principles for building healthy, lasting relationships with others.'
    }
  ];

  const filterOptions = ['All', 'Video', 'Audio'];

  const filteredSermons = selectedType === 'All' 
    ? sermons 
    : sermons.filter(sermon => sermon.type === selectedType.toLowerCase());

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
            <Play className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Sermons & Media</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Access our library of inspiring sermons and teachings. Whether you prefer audio or video, 
              you can grow in your faith anytime, anywhere.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Filter by type:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedType(option)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 flex items-center space-x-2 ${
                    selectedType === option
                      ? 'bg-[#050E3C] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {option === 'Video' && <Video className="w-4 h-4" />}
                  {option === 'Audio' && <Headphones className="w-4 h-4" />}
                  {option === 'All' && <Play className="w-4 h-4" />}
                  <span>{option}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sermon Section */}
      {filteredSermons.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Message</h2>
              <p className="text-gray-600">Our most recent sermon</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <SermonCard {...filteredSermons[0]} />
            </motion.div>
          </div>
        </section>
      )}

      {/* Sermons Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {selectedType === 'All' ? 'All Messages' : `${selectedType} Messages`}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse our collection of {selectedType.toLowerCase() === 'all' ? '' : selectedType.toLowerCase()} messages 
              and find inspiration for your faith journey.
            </p>
          </motion.div>

          {filteredSermons.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSermons.slice(1).map((sermon, index) => (
                <motion.div
                  key={sermon.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <SermonCard {...sermon} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No {selectedType.toLowerCase()} messages found.</p>
            </div>
          )}
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Stay Connected</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Subscribe to our podcast or follow us on social media to never miss a message. 
              Get notified when new sermons are available.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#050E3C] text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                <Headphones className="w-5 h-5" />
                <span>Subscribe to Podcast</span>
              </button>
              
              <button className="border-2 border-[#050E3C] text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-[#050E3C] hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                <Video className="w-5 h-5" />
                <span>Watch on YouTube</span>
              </button>
            </div>
          </motion.div>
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
            <h2 className="text-4xl font-bold mb-4">Experience It Live</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              While our online messages are great, nothing compares to experiencing worship 
              and community in person. Join us this Sunday!
            </p>
            <button className="bg-white text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Plan Your Visit
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Media;