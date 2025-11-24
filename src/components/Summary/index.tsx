import { SummaryCard, SummaryContainer } from './styles'
import { ArrowCircleDown, ArrowCircleUp, CurrencyDollar } from 'phosphor-react'
import { priceFormatter } from '../../utils/formatter'
import { useSummary } from '../../hooks/useSummary'

export function Summary() {
    const summary = useSummary()

    return (
        <SummaryContainer>
            <SummaryCard>
                <header>
                    <span>Inputs</span>
                    <ArrowCircleUp size={32} color="#00B37E" />
                </header>

                <strong>{priceFormatter.format(summary.input)}</strong>
            </SummaryCard>

            <SummaryCard>
                <header>
                    <span>Outputs</span>
                    <ArrowCircleDown size={32} color="#F75A68" />
                </header>

                <strong>{priceFormatter.format(summary.output)}</strong>
            </SummaryCard>

            <SummaryCard variant={summary.total >= 0 ? 'green' : 'red'}>
                <header>
                    <span>Total</span>
                    <CurrencyDollar size={32} color="#FFF" />
                </header>

                <strong>{priceFormatter.format(summary.total)}</strong>
            </SummaryCard>
        </SummaryContainer>
    )
}