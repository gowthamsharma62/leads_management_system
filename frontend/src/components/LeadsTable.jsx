import { useState } from 'react'
import { format } from 'date-fns'
import { 
  Mail, Phone, Building, MessageSquare, Globe, 
  ChevronUp, ChevronDown, Search, Filter, X,
  Instagram, Link as LinkIcon, Briefcase
} from 'lucide-react'

const LeadsTable = ({ leads, total, loading, onUpdateStatus, onDelete, onPageChange, currentPage, pageSize }) => {
  const [sortField, setSortField] = useState('created_at')
  const [sortOrder, setSortOrder] = useState('desc')

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
  }

  const getSourceIcon = (source) => {
    switch (source) {
      case 'Instagram':
        return <Instagram className="w-4 h-4" />
      case 'Google Ads':
        return <LinkIcon className="w-4 h-4" />
      case 'Job Form':
        return <Briefcase className="w-4 h-4" />
      default:
        return <Globe className="w-4 h-4" />
    }
  }

  const getStatusBadge = (status) => {
    const badges = {
      'New': 'badge-new',
      'Contacted': 'badge-contacted',
      'Closed': 'badge-closed'
    }
    return badges[status] || 'badge-new'
  }

  const getSourceBadge = (source) => {
    const badges = {
      'Instagram': 'source-instagram',
      'Google Ads': 'source-google-ads',
      'Job Form': 'source-job-form',
      'Website': 'source-website'
    }
    return badges[source] || 'source-website'
  }

  const SortIcon = ({ field }) => {
    if (sortField !== field) return null
    return sortOrder === 'asc' ? 
      <ChevronUp className="w-4 h-4 ml-1" /> : 
      <ChevronDown className="w-4 h-4 ml-1" />
  }

  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="glass-card p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-4">Leads</h2>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <p className="text-gray-300 mt-4">Loading leads...</p>
        </div>
      ) : leads.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-300">No leads found</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th 
                    className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold cursor-pointer hover:text-white transition-colors text-sm md:text-base"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center">
                      Name
                      <SortIcon field="name" />
                    </div>
                  </th>
                  <th 
                    className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold cursor-pointer hover:text-white transition-colors text-sm md:text-base hidden md:table-cell"
                    onClick={() => handleSort('email')}
                  >
                    <div className="flex items-center">
                      Email
                      <SortIcon field="email" />
                    </div>
                  </th>
                  <th className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold text-sm md:text-base hidden lg:table-cell">Phone</th>
                  <th className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold text-sm md:text-base hidden lg:table-cell">Company</th>
                  <th 
                    className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold cursor-pointer hover:text-white transition-colors text-sm md:text-base"
                    onClick={() => handleSort('source')}
                  >
                    <div className="flex items-center">
                      Source
                      <SortIcon field="source" />
                    </div>
                  </th>
                  <th 
                    className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold cursor-pointer hover:text-white transition-colors text-sm md:text-base"
                    onClick={() => handleSort('status')}
                  >
                    <div className="flex items-center">
                      Status
                      <SortIcon field="status" />
                    </div>
                  </th>
                  <th 
                    className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold cursor-pointer hover:text-white transition-colors text-sm md:text-base hidden md:table-cell"
                    onClick={() => handleSort('created_at')}
                  >
                    <div className="flex items-center">
                      Date
                      <SortIcon field="created_at" />
                    </div>
                  </th>
                  <th className="text-left py-4 px-2 md:px-4 text-gray-300 font-semibold text-sm md:text-base">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr 
                    key={lead.id} 
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-2 md:px-4">
                      <div className="text-white font-medium text-sm md:text-base">{lead.name}</div>
                      <div className="text-gray-400 text-xs md:hidden mt-1">{lead.email}</div>
                    </td>
                    <td className="py-4 px-2 md:px-4 hidden md:table-cell">
                      <div className="flex items-center gap-2 text-gray-300">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{lead.email}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2 md:px-4 hidden lg:table-cell">
                      {lead.phone ? (
                        <div className="flex items-center gap-2 text-gray-300">
                          <Phone className="w-4 h-4" />
                          <span className="text-sm">{lead.phone}</span>
                        </div>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>
                    <td className="py-4 px-2 md:px-4 hidden lg:table-cell">
                      {lead.company ? (
                        <div className="flex items-center gap-2 text-gray-300">
                          <Building className="w-4 h-4" />
                          <span className="text-sm">{lead.company}</span>
                        </div>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>
                    <td className="py-4 px-2 md:px-4">
                      <span className={`source-badge ${getSourceBadge(lead.source)} flex items-center gap-1 w-fit text-xs`}>
                        {getSourceIcon(lead.source)}
                        <span className="hidden sm:inline">{lead.source}</span>
                      </span>
                    </td>
                    <td className="py-4 px-2 md:px-4">
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateStatus(lead.id, e.target.value)}
                        className={`badge ${getStatusBadge(lead.status)} cursor-pointer border-none bg-transparent text-white text-xs`}
                        style={{ 
                          backgroundColor: 'transparent',
                          padding: '0.25rem 0.5rem',
                          outline: 'none'
                        }}
                      >
                        <option value="New" className="bg-gray-800">New</option>
                        <option value="Contacted" className="bg-gray-800">Contacted</option>
                        <option value="Closed" className="bg-gray-800">Closed</option>
                      </select>
                    </td>
                    <td className="py-4 px-2 md:px-4 text-gray-300 text-xs md:text-sm hidden md:table-cell">
                      {format(new Date(lead.created_at), 'MMM dd, yyyy')}
                    </td>
                    <td className="py-4 px-2 md:px-4">
                      <div className="flex items-center gap-1 md:gap-2">
                        {lead.message && (
                          <button
                            className="p-1.5 md:p-2 rounded-lg hover:bg-white/10 transition-colors"
                            title={lead.message}
                          >
                            <MessageSquare className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" />
                          </button>
                        )}
                        <button
                          onClick={() => onDelete(lead.id)}
                          className="p-1.5 md:p-2 rounded-lg hover:bg-red-500/20 transition-colors"
                        >
                          <X className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-gray-300 text-xs sm:text-sm text-center sm:text-left">
              Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, total)} of {total} leads
            </div>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 sm:px-4 py-2 rounded-lg glass-card text-white text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/15 transition-colors"
              >
                Previous
              </button>
              <span className="px-2 sm:px-4 py-2 text-white text-sm">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-3 sm:px-4 py-2 rounded-lg glass-card text-white text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/15 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default LeadsTable

