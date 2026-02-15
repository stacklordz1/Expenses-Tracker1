import React, { useEffect, useState } from 'react'
import Toast from './components/Toast'
import Header from './components/Header'
import SummaryCard from './components/SummaryCard'
import ExpenseForm from './components/ExpenseForm'
import FilterTab from './components/FilterTab'
import ExpenseList from './components/ExpenseList'



const App = () => {
  const [formData, setFormData] = useState(
    {
      description: '',
      amount: '',
      category: '',
      date: '',
      type: 'income'
    }
  )
  const [editingId, setIsEditingId] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState([]);

  // load from localstorage
  useEffect(() => {
    const storedExpenses = localStorage.getItem('expenses');
    if (storedExpenses) {
      setExpenses(JSON.parse(storedExpenses))
    }
  }, [])
  // save to localstorage
  useEffect(() => {

    localStorage.setItem('expenses', JSON.stringify(expenses))

  }, [expenses])

  // Toast notification logic
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    const toast = { id, message, type }
    setToast((prev) => [...prev, toast])

    setTimeout(() => {
      setToast((prev) => prev.filter((t) => t.id !== id))
    }, 3000);
  }
  const RemoveToast = (id) => {
    setToast((prev) => prev.filter((t) => t.id !== id))
  }

  //  calculate total income
  const totalIncome = expenses.
    filter((exp) => exp.type === 'income')
    .reduce((acc, exp) => acc + exp.amount, 0)

  //  Total income
  const totalExpenses = expenses.
    filter((exp) => exp.type === 'expense')
    .reduce((acc, exp) => acc + exp.amount, 0)

  // balance
  const balance = totalIncome - totalExpenses

  // filtered expenses
  const filteredExpenses = expenses.filter((exp) => {
    if (filter === 'all') return true;
    return exp.type === filter;
  })

  // handle edit
  const handleEdit = (expense) => {
    setFormData({
      description: expense.description,
      amount: expense.amount.toString(),
      category: expense.category,
      date: expense.date,
      type: expense.type
    })
    setIsEditingId(expense.id)
    showToast('You can now edit the entry', 'info')
  }
  // handle delete
  const handleDelete = (id) => {
    const expenseToDelete = expenses.find((exp) => exp.id === id);
    setExpenses(expenses.filter((exp) => exp.id !== id))
    showToast(`${expenseToDelete.type === 'income' ? 'Income' : 'Expense'} 
      Deleted:  ${expenseToDelete.description}`, 'error')
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900 p-4 font-bold font-serif'>
      {/* Toast */}
      <Toast Toast={toast} RemoveToast={RemoveToast} />


      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Header />

        {/* Summary Cards */}
        <SummaryCard totalIncome={totalIncome} totalExpenses={totalExpenses}
          balance={balance}
        />

        <div className={`grid grid-cols-1 xl:grid-cols-5 gap-8`}>
          {/* Expense form */}
          <div className="xl:col-span-2">
            <ExpenseForm formData={formData}
              setFormData={setFormData}
              editingId={editingId}
              setIsEditingId={setIsEditingId}
              expenses={expenses}
              setExpenses={setExpenses}
              showToast={showToast}
            />
          </div>

          <div className='xl:col-span-3'>
            <div className='bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10
            shadow-2xl overflow-hidden'>
              <FilterTab filter={filter} setFilter={setFilter} />

              {/* Expense list */}
              <ExpenseList filteredExpenses={filteredExpenses} handleEdit={handleEdit} handleDelete={handleDelete} />

            </div>
          </div>
        </div>
      </div>


    </div>
  )
}

export default App