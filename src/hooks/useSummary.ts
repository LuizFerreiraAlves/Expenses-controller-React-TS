import { useContext } from 'react'
import { TransactionsContext } from '../contexts/TransactionsContext'

export function useSummary() {
    const { transactions } = useContext(TransactionsContext)

    const summary = transactions.reduce(
        (accumulator, transaction) => {
            const price = transaction.price

            if (transaction.type === 'input') {
                accumulator.input += price
                accumulator.total += price
            } else {
                accumulator.output += price
                accumulator.total -= price
            }

            return accumulator
        }, 
        { 
            input: 0, 
            output: 0, 
            total: 0 
        }
    )

    return summary
}