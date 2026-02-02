import { WasherDryerResult } from '../logic/washerDryerCalculations';

interface BreakdownTableProps {
    result: WasherDryerResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Installation Labor</td>
                        <td>{formatCurrency(result.laborLow)}</td>
                        <td>{formatCurrency(result.laborHigh)}</td>
                    </tr>
                    {(result.hookupLow > 0 || result.hookupHigh > 0) && (
                        <tr>
                            <td>Gas Hookup</td>
                            <td>{formatCurrency(result.hookupLow)}</td>
                            <td>{formatCurrency(result.hookupHigh)}</td>
                        </tr>
                    )}
                    {(result.ventingLow > 0 || result.ventingHigh > 0) && (
                        <tr>
                            <td>Venting Installation</td>
                            <td>{formatCurrency(result.ventingLow)}</td>
                            <td>{formatCurrency(result.ventingHigh)}</td>
                        </tr>
                    )}
                    {(result.stackingLow > 0 || result.stackingHigh > 0) && (
                        <tr>
                            <td>Stacking Kit</td>
                            <td>{formatCurrency(result.stackingLow)}</td>
                            <td>{formatCurrency(result.stackingHigh)}</td>
                        </tr>
                    )}
                    {(result.removalLow > 0 || result.removalHigh > 0) && (
                        <tr>
                            <td>Old Unit Removal</td>
                            <td>{formatCurrency(result.removalLow)}</td>
                            <td>{formatCurrency(result.removalHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
