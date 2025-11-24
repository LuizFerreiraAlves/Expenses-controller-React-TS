import { SummaryCard, SummaryContainer } from './styles'
import { ArrowCircleDown, ArrowCircleUp, CurrencyDollar } from 'phosphor-react'

export function Summary() {
    return (
        <SummaryContainer>
            <SummaryCard>
                <header>
                    <span>Inputs</span>
                    <ArrowCircleUp size={32} color="#00B37E" />
                </header>

                <strong>U$ 17.400,00</strong>
            </SummaryCard>

            <SummaryCard>
                <header>
                    <span>Outputs</span>
                    <ArrowCircleDown size={32} color="#F75A68" />
                </header>

                <strong>U$ 17.400,00</strong>
            </SummaryCard>

            <SummaryCard variant='green'>
                <header>
                    <span>Total</span>
                    <CurrencyDollar size={32} color="#FFF" />
                </header>

                <strong>U$ 17.400,00</strong>
            </SummaryCard>
        </SummaryContainer>
    )
}