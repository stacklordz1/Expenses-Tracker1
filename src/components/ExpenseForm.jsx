import { AlertCircle, Plus, TrendingDown, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import { categories } from '../utils/catergories'

const ExpenseForm = ({
    formData,
    setFormData,
    editingId,
    setIsEditingId,
    expenses,
    setExpenses,
    showToast,
}) => {
    const [errors, setErrors] = useState({})

    const validateForm = () => {
        const newErrors = {}
        if (!formData.description) {
            newErrors.description = 'Description is required'
        }
        if (!formData.amount) {
            newErrors.amount = 'Amount is required'
        } else if (formData.amount <= 0) {
            newErrors.amount = 'Amount must be greater than zero'
        }
        if (!formData.category) {
            newErrors.category = 'Category is required'
        }
        if (!formData.date) {
            newErrors.date = 'Date is required'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = () => {
        if (!validateForm()) {
            showToast('Please fix the errors in the form', 'error')
            return
        }
        const expenseData = { ...formData, amount: parseFloat(formData.amount), id: editingId || Date.now() }
        if (editingId) {
            setExpenses(prev => prev.map(expense => expense.id === editingId ? expenseData : expense))
            setIsEditingId(null)
            showToast('Entry updated successfully', 'success')
        } else {
            setExpenses(prev => [...prev, expenseData])
            showToast(`${formData.type === 'income' ? 'Income' : 'Expense'} added successfully`, 'success')
        }
        setFormData({
            description: '',
            amount: '',
            category: '',
            date: '',
            type: 'income'
        })
        setErrors({}) // Clear errors after successful submission
    }
    const handleCancel = () => {
        setIsEditingId(null)
        setFormData({
            description: '',
            amount: '',
            category: '',
            date: '',
            type: 'income'
        })
        setErrors({})
        showToast('Edit cancelled', 'info')
    }

    return (

        <div className='bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white shadow-2xl'>
            <h2>
                <div className='text-2xl font-bold text-white mb-8 flex items-center'>
                    <div className='p-2 rounded-xl mr-3 bg-gradient-to-r
                        from-slate-600 to-sky-600'>
                        <Plus className='w-6 h-6 text-white' />
                    </div>
                    {/* Conditional Rendering text */}
                    {editingId ? 'Edit Entry' : 'Add New Entry'}
                </div>
            </h2>

            <div className='space-y-6'>
                <div>
                    <label className='block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide'>
                        Entry Type
                        <div className='flex space-x-4'>
                            <label className={`flex-1 flex items-center justify-center p-4 rounded-2xl
                                    border-2 cursor-pointer transition-all ${formData.type === 'expense'
                                    ? 'border-red-500 bg-red-500/10'
                                    : 'border-transparent hover:border-gray-600 hover:bg-gray-800/50'}`}>
                                <input type="radio"
                                    checked={formData.type === 'expense'}
                                    name='type' className='sr-only' value='expense'
                                    onChange={(e) => {
                                        setFormData({ ...formData, type: e.target.value, category: '' })
                                        setErrors({ ...errors, type: null, category: null })
                                    }} />
                                <TrendingDown className='w-5 h-5 mr-2' />
                                <span className='font-medium'>Expense</span>
                            </label>

                            <label className={`flex-1 flex items-center justify-center p-4 rounded-2xl
                                    border-2 cursor-pointer transition-all ${formData.type === 'income'
                                    ? 'border-green-500 bg-green-500/10'
                                    : 'border-transparent hover:border-gray-600 hover:bg-gray-800/50'}`}>
                                <input type="radio"
                                    checked={formData.type === 'income'}
                                    name='type' className='sr-only' value='income'
                                    onChange={(e) => {
                                        setFormData({ ...formData, type: e.target.value })
                                        setErrors({ ...errors, type: null })
                                    }} />
                                <TrendingUp className='w-5 h-5 mr-2' />
                                <span className='font-medium'>Income</span>
                            </label>
                        </div>
                    </label>
                </div>

                <div>
                    <label className='block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide'>
                        Description
                    </label>
                    <input type="text" placeholder="What's this For"
                        onChange={(e) => {
                            setFormData({ ...formData, description: e.target.value })
                            setErrors({ ...errors, description: null })

                        }}
                        value={formData.description}
                        className={`w-full px-6 py-4 bg-gray-800/50
                            border-2 rounded-2xl text-white placeholder-gray-500 focus:outline-none
                            ${formData.description
                                ? 'border-sky-600'
                                : 'border-gray-600 focus:border-white'} transition-all duration-200`}
                    />
                    {/* condition rendering */}
                    {errors.description && (
                        <p className='text-red-400 text-sm mt-2 flex items-center'>
                            <AlertCircle className='w-4 h-4 mr-1' /> {errors.description}
                        </p>
                    )}
                </div>

                <div>
                    <label className='block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide'>
                        Amount
                    </label>
                    <div className='relative'>
                        <span className='absolute left-6 translate-y-4 text-gray-400 text-lg'>$</span>
                        <input type="number"
                            onChange={(e) => {
                                setFormData({ ...formData, amount: e.target.value })
                                setErrors({ ...errors, amount: null })

                            }}
                            value={formData.amount}
                            className={`w-full pl-12 pr-6 py-4 bg-gray-800/50
                                border-2 rounded-2xl text-white placeholder-gray-500 focus:outline-none
                                ${formData.amount
                                    ? 'border-sky-600'
                                    : 'border-gray-600 focus:border-white'} transition-all duration-200`}
                            placeholder='0.00' />
                    </div>

                    {/* condition rendering */}
                    {errors.amount && (
                        <p className='text-red-400 text-sm mt-2 flex items-center'>
                            <AlertCircle className='w-4 h-4 mr-1' /> {errors.amount}
                        </p>
                    )}
                </div>

                <div>
                    <label className='block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide'>
                        Category
                    </label>
                    <select
                        value={formData.category}
                        onChange={(e) => {
                            setFormData({ ...formData, category: e.target.value })
                            setErrors({ ...errors, category: null })
                        }}
                        className={`w-full px-6 py-4 bg-gray-800/50 border-2 focus:outline-none rounded-2xl text-white
                        ${formData.category
                                ? 'border-sky-600'
                                : 'border-gray-600 focus:border-white'} transition-all duration-200`}>
                        <option className=''>Choose Category</option>
                        {categories[formData.type]?.map((category) => (
                            <option key={category} value={category} className='bg-black'>{category}</option>
                        ))}
                    </select>
                    {/* condition rendering */}
                    {errors.category && (
                        <p className='text-red-400 text-sm mt-2 flex items-center'>
                            <AlertCircle className='w-4 h-4 mr-1' /> {errors.category}
                        </p>
                    )}
                </div>

                <div>
                    <label className='block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide'>
                        Date
                    </label>
                    <input type="date"
                        onChange={(e) => {
                            setFormData({ ...formData, date: e.target.value })
                            setErrors({ ...errors, date: null })
                        }}
                        value={formData.date}
                        className={`w-full px-6 py-4 bg-gray-800/50
                                border-2 rounded-2xl text-white placeholder-gray-500 focus:outline-none
                                ${formData.date
                                ? 'border-sky-600'
                                : 'border-gray-600 focus:border-white'} transition-all duration-200`} />
                    {/* condition rendering */}
                    {errors.date && (
                        <p className='text-red-400 text-sm mt-2 flex items-center'>
                            <AlertCircle className='w-4 h-4 mr-1' /> {errors.date}
                        </p>
                    )}
                </div>

                <div>
                    <button type='button' className='flex-1 text-white px-6 py-4 rounded-2xl font-semibold bg-gradient-to-r
                        from-slate-600 to-sky-600 hover:from-slate-700 hover:to-sky-700 transition-all
                        duration-300 shadow-lg hover:shadow-xl hover:scale-105'
                        onClick={handleSubmit}>
                        {/* Conditional rendering */}
                        {editingId ? 'Update Entry' : 'Add Entry'}
                    </button>
                    {/* Conditional rendering */}
                    <button type='button' className='ml-4 flex-1 px-6 py-4 border-2 border-gray-600 text-gray-300
                          rounded-2xl hover:bg-gray-800/50 hover:border-gray-500 transition-all duration-200'
                        onClick={handleCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    )
}


export default ExpenseForm