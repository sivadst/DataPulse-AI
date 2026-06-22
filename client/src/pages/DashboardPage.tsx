import { Routes, Route } from 'react-router-dom'
import DashboardLayout from '../components/organisms/DashboardLayout'
import WidgetGrid from '../components/organisms/WidgetGrid'
import { Card, CardContent } from '../components/atoms/Card'

function DashboardHome() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-100 mb-6">Dashboard</h1>
            <WidgetGrid />
        </div>
    )
}

function DatasetsPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-100 mb-6">Datasets</h1>
            <Card>
                <CardContent>
                    <p className="text-slate-400">No datasets uploaded yet. Upload your first dataset to begin analysis.</p>
                </CardContent>
            </Card>
        </div>
    )
}

function QueriesPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-100 mb-6">Queries</h1>
            <Card>
                <CardContent>
                    <p className="text-slate-400">No queries saved yet. Create your first SQL query.</p>
                </CardContent>
            </Card>
        </div>
    )
}

function ModelsPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold text-slate-100 mb-6">ML Models</h1>
            <Card>
                <CardContent>
                    <p className="text-slate-400">No models trained yet. Train your first machine learning model.</p>
                </CardContent>
            </Card>
        </div>
    )
}

export default function DashboardPage() {
    return (
        <DashboardLayout>
            <Routes>
                <Route path="/" element={<DashboardHome />} />
                <Route path="/datasets" element={<DatasetsPage />} />
                <Route path="/queries" element={<QueriesPage />} />
                <Route path="/models" element={<ModelsPage />} />
                <Route path="/notebooks" element={<QueriesPage />} />
                <Route path="/deployments" element={<ModelsPage />} />
                <Route path="/settings" element={<DashboardHome />} />
                <Route path="/team" element={<DashboardHome />} />
                <Route path="/billing" element={<DashboardHome />} />
            </Routes>
        </DashboardLayout>
    )
}