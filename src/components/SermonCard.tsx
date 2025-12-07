import React from 'react';
import { motion } from 'framer-motion';
import { Play, Download, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';

interface SermonCardProps {
  id: string;
  title: string;
  speaker: string;
  date: Date;
  duration: string;
  thumbnail: string;
  type: 'audio' | 'video';
  description: string;
}

const SermonCard: React.FC<SermonCardProps> = ({
  title,
  speaker,
  date,
  duration,
  thumbnail,
  type,
  description
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden group">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-white bg-opacity-90 rounded-full p-4 hover:bg-opacity-100 transition-all duration-200 transform hover:scale-110">
            <Play className="w-8 h-8 text-[#050E3C] ml-1" />
          </button>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-[#050E3C] text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
            {type}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
            {duration}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-500 text-sm">
            <User className="w-4 h-4 mr-2" />
            <span>{speaker}</span>
          </div>
          
          <div className="flex items-center text-gray-500 text-sm">
            <Calendar className="w-4 h-4 mr-2" />
            <span>{format(date, 'MMMM d, yyyy')}</span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button className="flex-1 bg-[#050E3C] text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors duration-200 flex items-center justify-center space-x-2">
            <Play className="w-4 h-4" />
            <span>Play</span>
          </button>
          
          <button className="px-4 py-2 border border-[#050E3C] text-[#050E3C] rounded-lg hover:bg-[#050E3C] hover:text-white transition-colors duration-200">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SermonCard;