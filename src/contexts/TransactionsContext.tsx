import { createContext, useEffect, useState, type ReactNode } from 'react'

interface Transaction {
    id: number;
    description: string;
    type: 'input' | 'output';
    price: number;
    category: string;
    createdAt: string;
}

interface TransactionContextType {
    transactions: Transaction[];
}

interface TransactionsProviderProps {
    children: ReactNode
}

// eslint-disable-next-line react-refresh/only-export-components
export const TransactionsContext = createContext<TransactionContextType>({} as TransactionContextType)

export function TransactionsProvider({ children }: TransactionsProviderProps) {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    
    async function loadTransactions() {
        const response = await fetch('http://localhost:3333/transactions')
        const data = await response.json()
        setTransactions(data)
    }

    useEffect(() => {            
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadTransactions()
    }, [])

    return (
        <TransactionsContext.Provider value={{ transactions }}>
            {children}
        </TransactionsContext.Provider>
    )
}