import React from 'react'

const InvestorDashboard = () => {
  return (
      <div className="max-w-md ml-auto mt-2  bg-[#F7F4EE] p-2 rounded-3xl font-sans text-slate-800">
        
        {/* Tab Filter (Week, Month, Year) */}
        <div className="flex bg-white p-1 rounded-full justify-between items-center mb-2 shadow-sm">
          <button className="px-6 py-1 rounded-full text-sm font-medium text-slate-500">Week</button>
          <button className="px-6 py-1 rounded-full text-sm font-medium bg-black text-white shadow">Month</button>
          <button className="px-6 py-1 rounded-full text-sm font-medium text-slate-500">Year</button>
        </div>

        {/* Cards Grid (IN / OUT) */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* IN Card */}
          <div className="px-4 py-1 rounded-2xl shadow-sm border bg-white border-slate-100 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">In · July</span>
              <h3 className="text-xl font-bold mt-0.5">$6,240</h3>
            </div>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-emerald-500 h-full w-full"></div>
            </div>
          </div>

          {/* OUT Card */}
          <div className="bg-white px-4 py-1 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Out · July</span>
              <h3 className="text-xl font-bold mt-0.5">$3,878</h3>
            </div>
            <div className="w-full bg-slate-100 h-1 rounded-full mt-4 overflow-hidden">
              <div className="bg-amber-500 h-full w-[62%]"></div> 
            </div>
          </div>
        </div>

        {/* Pie Chart / Details Card */}
        <div className="bg-white py-2 px-4 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between gap-6">
          
          {/* Left: Donut Chart Space — Exact Color Mapping From Image */}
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

          {/* Right: Categories List */}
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
