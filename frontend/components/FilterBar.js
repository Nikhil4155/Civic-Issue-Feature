import { useState } from 'react';

const CATEGORIES = [
  'All',
  'Roads',
  'Safety',
  'Sanitation',
  'Lighting',
  'Water Supply',
  'Drainage',
  'Parks',
  'Other',
];

const URGENCY_LEVELS = [
  { label: 'All', min: -Infinity, max: Infinity, color: 'gray' },
  { label: 'Low', min: 0, max: 10, color: 'green' },
  { label: 'Medium', min: 11, max: 30, color: 'yellow' },
  { label: 'High', min: 31, max: 50, color: 'orange' },
  { label: 'Critical', min: 51, max: Infinity, color: 'red' },
];

export default function FilterBar({ onFilterChange }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedUrgency, setSelectedUrgency] = useState('All');
  const [wardSearch, setWardSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    onFilterChange({
      category: category === 'All' ? null : category,
      urgency: selectedUrgency === 'All' ? null : URGENCY_LEVELS.find(u => u.label === selectedUrgency),
      ward: wardSearch,
    });
  };

  const handleUrgencyChange = (urgency) => {
    setSelectedUrgency(urgency);
    onFilterChange({
      category: selectedCategory === 'All' ? null : selectedCategory,
      urgency: urgency === 'All' ? null : URGENCY_LEVELS.find(u => u.label === urgency),
      ward: wardSearch,
    });
  };

  const handleWardSearch = (value) => {
    setWardSearch(value);
    onFilterChange({
      category: selectedCategory === 'All' ? null : selectedCategory,
      urgency: selectedUrgency === 'All' ? null : URGENCY_LEVELS.find(u => u.label === selectedUrgency),
      ward: value,
    });
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedUrgency('All');
    setWardSearch('');
    onFilterChange({ category: null, urgency: null, ward: '' });
  };

  const activeFiltersCount = 
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedUrgency !== 'All' ? 1 : 0) +
    (wardSearch ? 1 : 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden w-full flex items-center justify-between bg-blue-500 text-white px-4 py-2 rounded-lg mb-4"
      >
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
          </svg>
          Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </span>
        <svg className={`w-5 h-5 transition-transform ${showFilters ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M7 10l5 5 5-5z"/>
        </svg>
      </button>

      <div className={`space-y-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
        {/* Ward Search */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Search by Ward
          </label>
          <div className="relative">
            <input
              type="text"
              value={wardSearch}
              onChange={(e) => handleWardSearch(e.target.value)}
              placeholder="Enter ward number (e.g., 5, 10, 14)"
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <svg className="absolute left-3 top-3 w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
          </div>
        </div>

        {/* Urgency Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Filter by Urgency
          </label>
          <div className="flex flex-wrap gap-2">
            {URGENCY_LEVELS.map((level) => (
              <button
                key={level.label}
                onClick={() => handleUrgencyChange(level.label)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
                  selectedUrgency === level.label
                    ? level.color === 'gray'
                      ? 'bg-gray-600 text-white'
                      : level.color === 'green'
                      ? 'bg-green-500 text-white'
                      : level.color === 'yellow'
                      ? 'bg-yellow-500 text-white'
                      : level.color === 'orange'
                      ? 'bg-orange-500 text-white'
                      : 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {level.label}
                {level.label !== 'All' && (
                  <span className="ml-1 text-xs opacity-75">
                    ({level.min === -Infinity ? '0' : level.min}-{level.max === Infinity ? '∞' : level.max})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Filter by Category
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex justify-end">
            <button
              onClick={clearFilters}
              className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
