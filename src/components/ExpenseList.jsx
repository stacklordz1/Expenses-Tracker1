import { Calendar, DollarSign, Edit2, Tag, Trash2, TrendingDown, TrendingUp } from 'lucide-react';
import React from 'react';

const ExpenseList = ({ filteredExpenses, handleEdit, handleDelete }) => {
    return (
        <div className='p-8 max-h-96 overflow-y-auto'>
            {filteredExpenses.length === 0 ? (
                <div className='text-center py-16'>
                    <div className='p-6 rounded-3xl inline-block mb-6 bg-gradient-to-r from-gray-800/20 to-sky-700/20 border border-gray-700/50'>
                        <DollarSign className='w-16 h-16' />
                    </div>
                    <p className='text-gray-300 text-xl mb-2'>No Entries</p>
                    <p className='text-gray-300 text-xl mb-2'>Start by adding your first transaction</p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {filteredExpenses.map((exp) => (
                        <div
                            key={exp.id}
                            className='flex items-center justify-between p-6 bg-gray-800/30 rounded-2xl border border-gray-700/50 hover:bg-gray-800/50 hover:border-gray-600/50 transition-all duration-300'
                        >
                            <div className='flex items-center space-x-6'>
                                <div
                                    className={`p-3 rounded-2xl bg-gradient-to-tr ${exp.type === 'income'
                                            ? 'from-green-900/80 to-green-700/80'
                                            : 'from-red-900/80 to-red-700/80'
                                        }`}
                                >
                                    {exp.type === 'income' ? (
                                        <TrendingUp className='w-6 h-6 text-green-400' />
                                    ) : (
                                        <TrendingDown className='w-6 h-6 text-red-400' />
                                    )}
                                </div>
                                <div>
                                    <p className='font-semibold text-white text-lg'>{exp.description}</p>
                                    <div className='flex items-center space-x-6 text-sm text-gray-400 mt-1'>
                                        <span className='flex items-center'>
                                            <Tag className='w-4 h-4 mr-2' />
                                            {exp.category}
                                        </span>
                                        <span className='flex items-center'>
                                            <Calendar className='w-4 h-4 mr-2' />
                                            {new Date(exp.date).toLocaleDateString('en-IE', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric',
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className='flex items-center space-x-4'>
                                <span className={`font-bold text-xl ${exp.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                                    {exp.type === 'income' ? '+' : '-'}${Number(exp.amount).toFixed(2)}
                                </span>
                                <div className='flex space-x-2'>
                                    <button
                                        onClick={() => handleEdit(exp)}
                                        className='p-2 rounded-full bg-gray-700/50 hover:bg-sky-600/50 transition-colors cursor-pointer'
                                    >
                                        <Edit2 className='w-4 h-4 text-gray-300' />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(exp.id)}
                                        className='p-2 rounded-full bg-gray-700/50 hover:bg-red-600/50 transition-colors cursor-pointer'
                                    >
                                        <Trash2 className='w-4 h-4 text-gray-300' />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ExpenseList;
