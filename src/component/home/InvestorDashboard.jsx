import React from 'react'

const InvestorDashboard = () => {
  return (
      <div className="max-w-md ml-auto mt-6 bg-linear-to-br from-gray-900 to-black border border-white/10 p-2 rounded-3xl font-sans text-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        
        {/* Tab Filter (Week, Month, Year) */}
        <div className="flex bg-white/5 p-1 rounded-full justify-between items-center mb-2 shadow-sm">
          <button className="px-6 py-1.5 rounded-full text-sm font-medium text-white/60 cursor-pointer hover:bg-white/10 hover:text-white transition-all duration-300">Week</button>
          <button className="px-6 py-1.5 rounded-full text-sm font-semibold bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 cursor-pointer transition-all duration-300">Month</button>
          <button className="px-6 py-1.5 rounded-full text-sm font-medium text-white/60 cursor-pointer hover:bg-white/10 hover:text-white transition-all duration-300">Year</button>
        </div>

        {/* Cards Grid (IN / OUT) */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* IN Card */}
          <div className="px-4 rounded-2xl py-2 shadow-sm border bg-white border-slate-100 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">In · July</span>
              <span className="text-emerald-500 text-xs font-bold">↑ 12%</span>
            </div>
            <h3 className="text-lg font-bold mt-0.5">$6,240</h3>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
              <div className="bg-emerald-500 h-full w-full"></div>
            </div>
          </div>

          {/* OUT Card */}
          <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Out · July</span>
              <span className="text-amber-500 text-xs font-bold">↓ 5%</span>
            </div>
            <h3 className="text-lg font-bold mt-0.5">$3,878</h3>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
              <div className="bg-amber-500 h-full w-[62%]"></div> 
            </div>
          </div>
        </div>

        {/* Pie Chart / Details Card */}
        <div className="bg-white py-2 px-4 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between gap-6">
          
          <div className="relative w-22 h-22 flex items-center justify-center shrink-0">
            <div
              className="absolute inset-0 rounded-full" 
              style={{
                background: "conic-gradient(#f59e0b 0% 48%, #ef4444 48% 64%, #06b6d4 64% 77%, #10b981 77% 88%, #cbd5e1 88% 92%, #e2e8f0 92% 100%)",
                WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 11px), black 100%)",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 11px), black 100%)"
              }}
            ></div>
            <div className="text-center z-10">
              <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase block">Spent</span>
              <span className="text-sm font-bold text-slate-800">$3,878</span>
            </div>
          </div>

          <div className="flex-1 space-y-0.5 text-xs font-medium">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded bg-amber-500 block"></span>Home Loan EMI</div>
              <span className="text-slate-500">48%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded bg-red-500 block"></span> Maintenance</div>
              <span className="text-slate-500">16%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded bg-cyan-500 block"></span> Property Tax</div>
              <span className="text-slate-500">13%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded bg-emerald-500 block"></span> Brokerage</div>
              <span className="text-slate-500">11%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded bg-slate-300 block"></span> Other Costs</div>
              <span className="text-slate-500">12%</span>
            </div>
          </div>
        </div>

      </div>
  )
}

export default InvestorDashboard;