import { Toaster } from 'react-hot-toast'
import ExpenseList from './components/ExpenseList'
import AddExpenseForm from './components/AddExpenseForm'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Expense Tracker</h1>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <AddExpenseForm />
        <ExpenseList />
      </main>
    </div>
  )
}

export default App
