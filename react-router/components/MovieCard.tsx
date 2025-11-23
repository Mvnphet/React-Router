import React from 'react';
import { Link } from 'react-router-dom';
import { Star, PlayCircle } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link 
      to={`/movie/${movie.id}`}
      className="group relative bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:bg-gray-750 block"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={movie.posterURL} 
          alt={movie.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <PlayCircle className="w-16 h-16 text-white drop-shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300" />
        </div>
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 border border-white/10">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold text-white">{movie.rating}</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-bold text-white truncate mb-1 group-hover:text-red-400 transition-colors">
          {movie.title}
        </h3>
        <div className="flex justify-between items-center text-sm text-gray-400">
          <span>{movie.genre}</span>
          <span>{movie.year}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;