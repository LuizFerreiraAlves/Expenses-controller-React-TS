import * as Dialog from '@radix-ui/react-dialog'

import { CloseButton, Content, Overlay, TransactionType, TransactionTypeButton } from './styles'
import { ArrowCircleDown, ArrowCircleUp, X } from 'phosphor-react'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { TransactionsContext } from '../../contexts/TransactionsContext'
import { useContextSelector } from 'use-context-selector'

const newTransactionFormSchema = z.object({
    description: z.string(),
    price: z.number(),
    category: z.string(),
    type: z.enum(['input', 'output']),
})

type NewTransactionFormInputs = z.infer<typeof newTransactionFormSchema>

export function NewTransactionModal() {
    const createTransaction = useContextSelector(TransactionsContext, (context) => {
        return context.createTransaction
    })

    const {
        control,
        register, 
        handleSubmit,
        formState: { isSubmitting },
        reset,
    } = useForm<NewTransactionFormInputs>({
        resolver: zodResolver(newTransactionFormSchema),
        defaultValues: {
            type: 'input'
        }
    })

    async function handleCreateNewTransaction(data: NewTransactionFormInputs) {
        const { description, price, category, type } = data

        await createTransaction({
            description,
            price,
            category,
            type,
        })

        reset()
    }

    return (
        <Dialog.Portal>
            <Overlay />

            <Content>
                <Dialog.Title>New transaction</Dialog.Title>

                <CloseButton asChild>
                    <X size={24} />
                </CloseButton>
                
                <form onSubmit={handleSubmit(handleCreateNewTransaction)}>
                    <input 
                        type="text" 
                        placeholder="Description" 
                        required
                        {...register('description')}
                    />

                    <input 
                        type="number" 
                        placeholder="Price" 
                        required
                        {...register('price', { valueAsNumber: true })}
                    />

                    <input 
                        type="text" 
                        placeholder="Category" 
                        required
                        {...register('category')}
                    />

                    <Controller 
                        control={control}
                        name="type"
                        render={({ field }) => {
                            return (
                                <TransactionType 
                                    onValueChange={field.onChange} 
                                    value={field.value}
                                >
                                    <TransactionTypeButton variant='input' value='input'>
                                        <ArrowCircleUp size={24} />
                                        Input
                                    </TransactionTypeButton>

                                    <TransactionTypeButton variant='output' value='output'>
                                        <ArrowCircleDown size={24} />
                                        Output
                                    </TransactionTypeButton>
                                </TransactionType>
                            )
                        }}
                    />                    

                    <button type="submit" disabled={isSubmitting}>
                        Register
                    </button>
                </form>                
            </Content>
        </Dialog.Portal>
    )
}