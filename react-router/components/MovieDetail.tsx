import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Star, Tag } from 'lucide-react';
import { MOVIES } from '../constants';

const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Find the movie safely
  const movie = MOVIES.find((m) => m.id === Number(id));

  // Handle case where movie isn't found
  if (!movie) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
        <h2 className="text-3xl font-bold mb-4">Movie Not Found</h2>
        <Link to="/" className="px-6 py-2 bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 animate-in fade-in duration-500">
      
      {/* Back Button Overlay - Sticky for accessibility */}
      <div className="sticky top-16 z-40 bg-gray-900/90 backdrop-blur border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3">
             <Link 
              to="/"
              className="inline-flex items-center text-gray-300 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Poster & Quick Info */}
          <div className="lg:col-span-1">
            <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-800 mb-6">
              <img 
                src={movie.posterURL} 
                alt={movie.title} 
                className="w-full h-auto object-cover"
              />
            </div>
            
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-700 pb-4">
                <span className="text-gray-400">Rating</span>
                <div className="flex items-center text-yellow-500 font-bold text-lg">
                  <Star className="w-5 h-5 mr-1 fill-current" />
                  {movie.rating} / 10
                </div>
              </div>
              
              <div className="flex items-center justify-between border-b border-gray-700 pb-4">
                <span className="text-gray-400">Year</span>
                <div className="flex items-center text-white font-medium">
                  <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                  {movie.year}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-400">Genre</span>
                <div className="flex items-center text-white font-medium">
                  <Tag className="w-4 h-4 mr-2 text-gray-500" />
                  {movie.genre}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Trailer, Description */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                {movie.title}
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed font-light">
                {movie.description}
              </p>
            </div>

            {/* Video Container */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <span className="w-1 h-6 bg-red-600 rounded-full block"></span>
                Official Trailer
              </h3>
              
              <div className="relative w-full pt-[56.25%] bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-800 group">
                {/* 16:9 Aspect Ratio Container */}
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`${movie.trailerURL}?autoplay=0&rel=0&modestbranding=1`}
                  title={`${movie.title} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;