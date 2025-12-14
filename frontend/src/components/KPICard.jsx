const KPICard = ({ title, value, icon: Icon, gradient, delay = 0 }) => {
  return (
    <div
      className="glass-card glass-card-hover p-6 relative overflow-hidden animate-slide-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-20 blur-3xl rounded-full`}></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${gradient} bg-opacity-20`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
        <h3 className="text-gray-300 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-white">{value}</p>
      </div>
    </div>
  )
}

export default KPICard

