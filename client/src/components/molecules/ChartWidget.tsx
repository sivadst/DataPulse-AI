import DataCard from './DataCard'
import { mockKPIs } from '../../lib/mockData'

export default function KPIGrid() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockKPIs.map((kpi) => (
                <DataCard key={kpi.label} data={kpi} />
            ))}
        </div>
    )
}