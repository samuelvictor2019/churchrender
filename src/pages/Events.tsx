import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventCard from '../components/EventCard';

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const events = [
    {
      id: '1',
      title: 'Kingdom Diplomats Gathering',
      description: 'Join us for our weekly worship service filled with praise, prayer, and powerful preaching.',
      date: new Date('2025-01-26'),
      time: '10:00 AM',
      location: 'Main Sanctuary',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop',
      category: 'Conference'
    },
    {
      id: '2',
      title: 'Feast of Choice Pieces',
      description: 'An engaging Bible study session designed specifically for our youth community.',
      date: new Date('2025-01-28'),
      time: '7:00 PM',
      location: 'Youth Center',
      image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=500&h=300&fit=crop',
      category: 'Conference'
    },
    {
      id: '3',
      title: 'Kingdom Advancement City Summit',
      description: 'Join us as we serve our local community with love and compassion.',
      date: new Date('2025-01-30'),
      time: '9:00 AM',
      location: 'Community Center',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&h=300&fit=crop',
      category: 'Summit'
    },
    {
      id: '4',
      title: 'Hundredfold Summit',
      description: 'A time of fellowship and prayer for all women in our church community.',
      date: new Date('2025-02-01'),
      time: '10:00 AM',
      location: 'Fellowship Hall',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=300&fit=crop',
      category: 'Summit'
    },
    {
      id: '5',
      title: 'Crystal Waters',
      description: 'Monthly breakfast gathering for men to connect and share in God\'s word.',
      date: new Date('2025-02-03'),
      time: '8:00 AM',
      location: 'Fellowship Hall',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
      category: 'Concert'
    },
    {
      id: '6',
      title: 'Ethanim',
      description: 'Training session for volunteers in our children\'s ministry program.',
      date: new Date('2025-02-05'),
      time: '6:30 PM',
      location: 'Children\'s Wing',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=500&h=300&fit=crop',
      category: 'Conference'
    }
  ];

  const categories = ['All', 'Worship', 'Youth', 'Outreach', 'Fellowship', 'Children'];

  const filteredEvents = selectedCategory === 'All' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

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
            <Calendar className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Church Events</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Join us for these upcoming events and be part of our growing community. 
              There's something for everyone at Grace Church.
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
              <span className="text-gray-700 font-medium">Filter by category:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-[#050E3C] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <EventCard {...event} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No events found for the selected category.</p>
            </div>
          )}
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
            <h2 className="text-4xl font-bold mb-4">Don't Miss Out!</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Stay connected with our church community by joining our upcoming events. 
            </p>
            <button className="bg-white text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Contact Us for More Info
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;