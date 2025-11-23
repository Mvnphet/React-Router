import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import MovieCard from './MovieCard';
import { MOVIES } from '../constants';

const Home: React.FC = () => {
  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState(0);

  const filteredMovies = useMemo(() => {
    return MOVIES.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(filterTitle.toLowerCase());
      const matchesRating = movie.rating >= filterRating;
      return matchesTitle && matchesRating;
    });
  }, [filterTitle, filterRating]);

  return (
    <div className="min-h-screen bg-gray-900 pb-12">
      {/* Hero / Filter Section */}
      <div className="bg-gray-800 border-b border-gray-700 py-8 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white mb-6">Explore Movies</h1>
          
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-600 rounded-lg leading-5 bg-gray-700 text-gray-100 placeholder-gray-400 focus:outline-none focus:bg-gray-600 focus:ring-2 focus:ring-red-500 transition duration-150 ease-in-out"
                placeholder="Search movies..."
                value={filterTitle}
                onChange={(e) => setFilterTitle(e.target.value)}
              />
            </div>

            {/* Rating Filter */}
            <div className="w-full md:w-auto flex items-center gap-2 bg-gray-700 p-2 rounded-lg border border-gray-600">
              <label htmlFor="rating-filter" className="text-gray-300 text-sm font-medium whitespace-nowrap pl-2">
                Min Rating:
              </label>
              <input
                id="rating-filter"
                type="number"
                min="0"
                max="10"
                step="0.5"
                value={filterRating}
                onChange={(e) => setFilterRating(Number(e.target.value))}
                className="w-20 bg-gray-600 text-white border border-gray-500 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Movie Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">No movies found matching your criteria.</p>
            <button 
              onClick={() => { setFilterTitle(''); setFilterRating(0); }}
              className="mt-4 text-red-500 hover:text-red-400 font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;