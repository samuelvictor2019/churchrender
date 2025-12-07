import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MinistryCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  ageRange?: string;
}

const MinistryCard: React.FC<MinistryCardProps> = ({
  title,
  description,
  image,
  link,
  ageRange
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        {ageRange && (
          <div className="absolute top-4 right-4">
            <span className="bg-[#050E3C] text-white px-3 py-1 rounded-full text-sm font-medium">
              {ageRange}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        
        <Link
          to={link}
          className="inline-flex items-center space-x-2 text-[#050E3C] font-semibold hover:text-opacity-80 transition-colors duration-200 group"
        >
          <span>Learn More</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default MinistryCard;