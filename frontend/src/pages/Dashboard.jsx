import { useState, useEffect } from 'react'
import { Users, TrendingUp, Calendar, BarChart3, Search } from 'lucide-react'
import KPICard from '../components/KPICard'
import LeadsTable from '../components/LeadsTable'
import { leadsAPI, statsAPI } from '../services/api'

const Dashboard = () => {
  const [leads, setLeads] = useState([])
  const [stats, setStats] = useState({
    total_leads: 0,
    today_leads: 0,
    leads_by_source: {},
    leads_by_status: {}
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalLeads, setTotalLeads] = useState(0)
  const [error, setError] = useState(null)
  const pageSize = 10

  useEffect(() => {
    fetchStats()
    fetchLeads()
  }, [])

  useEffect(() => {
    fetchLeads()
  }, [currentPage, searchQuery])

  const fetchStats = async () => {
    try {
      const data = await statsAPI.getStats()
      setStats(data)
      setError(null)
    } catch (error) {
      console.error('Error fetching stats:', error)
      if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
        setError('Backend server is not running. Please start it with: cd backend && python run.py')
      } else {
        setError(`Error: ${error.message}`)
      }
    }
  }

  const fetchLeads = async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {
        skip: (currentPage - 1) * pageSize,
        limit: pageSize,
        sort_by: 'created_at',
        sort_order: 'desc'
      }
      
      if (searchQuery) {
        params.search = searchQuery
      }

      const data = await leadsAPI.getAll(params)
      setLeads(data.leads)
      setTotalLeads(data.total)
      setError(null)
    } catch (error) {
      console.error('Error fetching leads:', error)
      if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error') || error.message.includes('Failed to fetch')) {
        setError('Cannot connect to backend server. Make sure it\'s running on http://localhost:8000')
      } else {
        setError(`Error: ${error.response?.data?.detail || error.message}`)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = async (id, status) => {
    try {
      await leadsAPI.update(id, { status })
      fetchLeads()
      fetchStats()
    } catch (error) {
      console.error('Error updating lead:', error)
      alert('Failed to update lead status')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadsAPI.delete(id)
        fetchLeads()
        fetchStats()
      } catch (error) {
        console.error('Error deleting lead:', error)
        alert('Failed to delete lead')
      }
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(1)
    fetchLeads()
  }

  const sourceStats = Object.entries(stats.leads_by_source || {}).map(([source, count]) => ({
    source,
    count
  }))

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
            Lead Management System
          </h1>
          <p className="text-gray-300 text-lg">
            Track and manage all your leads in one place
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Leads"
            value={stats.total_leads}
            icon={Users}
            gradient="bg-gradient-to-br from-blue-500 to-cyan-500"
            delay={0}
          />
          <KPICard
            title="Today's Leads"
            value={stats.today_leads}
            icon={Calendar}
            gradient="bg-gradient-to-br from-purple-500 to-pink-500"
            delay={0.1}
          />
          <KPICard
            title="New Leads"
            value={stats.leads_by_status?.New || 0}
            icon={TrendingUp}
            gradient="bg-gradient-to-br from-green-500 to-emerald-500"
            delay={0.2}
          />
          <KPICard
            title="Closed Leads"
            value={stats.leads_by_status?.Closed || 0}
            icon={BarChart3}
            gradient="bg-gradient-to-br from-orange-500 to-red-500"
            delay={0.3}
          />
        </div>

        {/* Source Statistics */}
        {sourceStats.length > 0 && (
          <div className="glass-card p-6 mb-8 animate-slide-up">
            <h2 className="text-xl font-bold text-white mb-4">Leads by Source</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sourceStats.map(({ source, count }) => (
                <div key={source} className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">{count}</div>
                  <div className="text-gray-400 text-sm">{source}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="glass-card p-6 mb-6 border-2 border-red-500/50 bg-red-500/10">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                  <span className="text-red-400 text-xl">⚠️</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-red-300 font-semibold text-lg mb-2">Connection Error</h3>
                <p className="text-red-200 text-sm mb-3">{error}</p>
                <div className="bg-black/20 p-4 rounded-lg">
                  <p className="text-white text-sm font-mono mb-2">To start the backend server:</p>
                  <code className="text-green-300 text-xs block">
                    cd backend<br />
                    python run.py
                  </code>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="glass-card p-4 mb-6">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search leads..."
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>

        {/* Leads Table */}
        <LeadsTable
          leads={leads}
          total={totalLeads}
          loading={loading}
          onUpdateStatus={handleUpdateStatus}
          onDelete={handleDelete}
          onPageChange={setCurrentPage}
          currentPage={currentPage}
          pageSize={pageSize}
        />
      </div>
    </div>
  )
}

export default Dashboard

