import React from 'react';

const FilterTab = ({ filter, setFilter }) => {
  return (
    <div className='p-8 border-b border-white/10'>
      <div className='flex space-x-2 bg-gray-800/50 rounded-2xl p-2'>
        {['All', 'Income', 'Expense'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f.toLowerCase())}
            className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 capitalize ${
              f.toLowerCase() === filter
                ? 'bg-gradient-to-tr from-slate-500 to-sky-700 text-white'
                : 'text-gray-400 hover:bg-gray-700/50 hover:text-white transition-all duration-200'
            }`}
          >
            {f === 'All' ? 'All Entries' : f}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterTab;
