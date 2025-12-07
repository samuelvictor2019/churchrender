import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Users, Music, MapPin, Calendar, Heart } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const GetInvolvedYouth = () => {
  const programs = [
    // {
    //   icon: Zap,
    //   title: 'Sunday Youth Service',
    //   description: 'High-energy worship, relevant teaching, and authentic community for teens.',
    //   time: 'Sunday 6:00 PM'
    // },
    // {
    //   icon: Users,
    //   title: 'Small Groups',
    //   description: 'Weekly small group meetings for deeper relationships and Bible study.',
    //   time: 'Wednesday 7:00 PM'
    // },
    {
      icon: Music,
      title: 'Youth Worship Team',
      description: 'Opportunities to serve through music, tech, and creative arts.',
      time: 'Ongoing'
    },
    // {
    //   icon: MapPin,
    //   title: 'Mission Trips',
    //   description: 'Annual mission trips to serve communities and grow in faith.',
    //   time: 'Summer Program'
    // },
    {
      icon: Calendar,
      title: 'Youth Events',
      description: 'Fun activities, retreats, and special events throughout the year.',
      time: 'Monthly Events'
    },
    {
      icon: Heart,
      title: 'Mentorship Program',
      description: 'One-on-one mentoring relationships with caring adult leaders.',
      time: 'Ongoing'
    }
  ];

  const activities = [
    {
      title: 'Relevant Teaching',
      description: 'Biblical messages that address real-life issues teens face today.'
    },
    {
      title: 'Authentic Worship',
      description: 'Contemporary music and worship experiences that connect with young hearts.'
    },
    {
      title: 'Community Service',
      description: 'Opportunities to make a difference in our local community and beyond.'
    },
    {
      title: 'Leadership Development',
      description: 'Training and opportunities for teens to develop their leadership skills.'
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
            <Zap className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Youth Ministry</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              A dynamic community where youths can explore their faith, build authentic relationships, 
              and discover their God-given purpose in a fun and supportive environment.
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
              We offer various programs designed to help youths grow spiritually, 
              build friendships, and develop their unique gifts and talents.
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

      {/* What We Offer Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">What We Offer</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our youth ministry is designed to meet teenagers where they are and help them 
                navigate the challenges of adolescence while growing in their relationship with Christ.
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
                src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&h=500&fit=crop"
                alt="Youth ministry"
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      {/* <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated team of leaders is passionate about investing in the lives of teenagers 
              and helping them discover their potential in Christ.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Pastor Mike Brown',
                role: 'Youth Pastor',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
                bio: 'Mike has been working with youth for over 10 years and is passionate about helping teens discover their purpose.'
              },
              {
                name: 'Jessica Davis',
                role: 'Youth Leader',
                image: 'https://placehold.co/300x300',
                bio: 'Jessica leads our small groups and has a heart for mentoring young women in their faith journey.'
              },
              {
                name: 'David Wilson',
                role: 'Worship Leader',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
                bio: 'David leads our youth worship team and helps teens express their faith through music and creativity.'
              }
            ].map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{leader.name}</h3>
                  <p className="text-[#050E3C] font-medium mb-3">{leader.role}</p>
                  <p className="text-gray-600">{leader.bio}</p>
                </div>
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
            <h2 className="text-4xl font-bold mb-4">Ready to Join Us?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Whether you're new to faith or have been following Jesus for years, there's a place 
              for you in our youth ministry. Come check us out this Sunday!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Join Us Sunday
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#050E3C] transition-all duration-300 transform hover:scale-105">
                Contact Youth Pastor
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetInvolvedYouth;