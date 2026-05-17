import { useState, useEffect } from 'react'
import { getExpenses } from '../services/api'

function ExpenseList() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getExpenses()
      .then((res) => setExpenses(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="text-center text-gray-500 py-8">Loading...</div>
  }

  if (expenses.length === 0) {
    return (
      <div className="text-center text-gray-500 py-8">
        No expenses yet. Add one above!
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Date</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Description</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Category</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">{expense.date}</td>
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">{expense.description}</td>
                <td className="px-4 py-3 text-sm">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-medium">
                    {expense.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 text-right font-semibold">
                  ${Number(expense.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ExpenseList
