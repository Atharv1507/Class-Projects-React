export default function FilterBar({
  bloodGroups,
  selectedBloodGroup,
  onBloodGroupChange,
  searchCity,
  onSearchCityChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4"> Filter & Search</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Blood Group Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Blood Group
          </label>
          <select
            value={selectedBloodGroup}
            onChange={(e) => onBloodGroupChange(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
          >
            {bloodGroups.map(group => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>

        {/* City Search */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Search by City
          </label>
          <input
            type="text"
            value={searchCity}
            onChange={(e) => onSearchCityChange(e.target.value)}
            placeholder="e.g., New York"
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
          />
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
          >
            <option value="none">None</option>
            <option value="availability">Availability</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {(selectedBloodGroup !== 'All' || searchCity || sortBy !== 'none') && (
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedBloodGroup !== 'All' && (
            <span className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
               Blood: {selectedBloodGroup}
              <button
                onClick={() => onBloodGroupChange('All')}
                className="hover:text-red-600 font-bold"
              >
                x
              </button>
            </span>
          )}
          {searchCity && (
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              City: {searchCity}
              <button
                onClick={() => onSearchCityChange('')}
                className="hover:text-blue-600 font-bold"
              >
                x
              </button>
            </span>
          )}
          {sortBy !== 'none' && (
            <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
              ↕ Sort: {sortBy === 'availability' ? 'Availability' : 'Name'}
              <button
                onClick={() => onSortChange('none')}
                className="hover:text-purple-600 font-bold"
              >
                x
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  )
}
