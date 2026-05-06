import { useState } from "react";

export default function SingleDash() {
  const [activeVenue, setActiveVenue] = useState("eventSpace");

  const venueData = {
    hall: {
      id: "hall",
      title: "หอประชุม / ศูนย์ประชุมท้องถิ่น",
      desc: "ราคาประหยัด อุปกรณ์พื้นฐานครบ แต่อาจต้องเตรียมฝ่ายเทคนิคเอง",
      prepPrice: "2,500 - 5,000",
      showPrice: "5,000 - 10,000",
      totalEstimated: "7,500 - 15,000",
    },
    eventSpace: {
      id: "eventSpace",
      title: "พื้นที่จัดอีเวนต์ / Seminar Space",
      desc: "ตกแต่งทันสมัย มีทีมงานดูแลระบบแสงสีเสียงให้",
      prepPrice: "4,000 - 8,000",
      showPrice: "8,000 - 15,000",
      totalEstimated: "12,000 - 23,000",
    },
    hotel: {
      id: "hotel",
      title: "ห้องประชุมโรงแรม (3-4 ดาว)",
      desc: "บริการครบวงจร มักรวมอาหารว่างหรือบุฟเฟต์ในราคาเหมาหัว",
      prepPrice: "6,000 - 12,000",
      showPrice: "12,000 - 25,000",
      totalEstimated: "18,000 - 37,000",
    },
  };

  const currentSelection = venueData[activeVenue];

  return (
    <div
      className="min-h-screen bg-slate-950 p-6 md:p-10 font-sans text-slate-200"
      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;600&display=swap');
      `}</style>

      {/* Header */}
      <header className="mb-12 pb-4 border-b border-amber-500/30">
        <h1 className="text-3xl font-semibold tracking-wide text-amber-400">Dnetwork Venue Quotation</h1>
        <p className="text-sm text-slate-400 mt-1">Minburi Event Logistics & Budgeting</p>
      </header>

      {/* Section 1: Client Requirements */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-amber-400 mb-4 flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-bold text-lg">1</span>
          Client Requirements
        </h2>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
          <ul className="space-y-4 text-sm">
            {[
              ["Location", "Minburi (ชานเมือง)"],
              ["Capacity", "50 - 60 Pax"],
              ["Dates", "15/05/26 - 16/05/26"],
              ["Audio Needs", "6 Wireless Mics"],
              ["Rooms", "Stage + 2 Dressing Rooms"],
              ["เก้าอี้", "60 ตัว"],
              ["โต๊ะ", "4 ตัว"],
            ].map(([label, value]) => (
              <li key={label} className="flex justify-between border-b border-slate-800 pb-2 last:border-0">
                <span className="text-slate-400">{label}</span>
                <span className="font-medium text-slate-100 text-right max-w-[55%]">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Section 2: ตรวจสอบราคาตลาด */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-amber-400 mb-4 flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-bold text-lg">2</span>
          ตรวจสอบราคาตลาด
        </h2>

        {/* Two Sub-sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Sub-section 2.1: Venue Classification */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg text-amber-400 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              2.1 Venue Classification
            </h3>
            <div className="space-y-3 mb-6">
              {Object.values(venueData).map((venue) => (
                <button
                  key={venue.id}
                  onClick={() => setActiveVenue(venue.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all duration-300 ${
                    activeVenue === venue.id
                      ? "bg-blue-900/30 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                  }`}
                >
                  <div className="font-medium text-sm">{venue.title}</div>
                </button>
              ))}
            </div>
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
              <p className="text-sm text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Notes:</strong> {currentSelection.desc}
              </p>
            </div>
          </div>

          {/* Sub-section 2.2: Market Price */}
          <div className="bg-slate-900 border border-amber-500/40 rounded-xl p-6 shadow-[0_0_20px_rgba(245,158,11,0.05)] flex flex-col">
            <h3 className="text-lg text-amber-400 mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              2.2 Market Price (THB)
            </h3>
            <p className="text-xs text-slate-500 mb-6">จากการวิจัยย่านมีนบุรี · {currentSelection.title}</p>

            <div className="space-y-5 mb-6">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Setup / Rehearsal (15/05)</p>
                <p className="text-2xl font-light text-sky-300">฿ {currentSelection.prepPrice}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Show Day (16/05)</p>
                <p className="text-2xl font-light text-slate-200">฿ {currentSelection.showPrice}</p>
              </div>
              <div className="pt-5 border-t border-slate-800">
                <p className="text-sm text-amber-500/80 uppercase tracking-wider mb-2 font-semibold">Total Estimated</p>
                <p className="text-4xl font-bold text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]">
                  ฿ {currentSelection.totalEstimated}
                </p>
                <p className="text-xs text-slate-500 mt-3">*Excludes external catering corkage fees.</p>
              </div>
            </div>

            {/* Source Table */}
            <div className="mt-auto pt-5 border-t border-slate-800">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Price Source Comparison</p>
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left text-slate-500 pb-1 pr-2 font-normal">ประเภท</th>
                    <th className="text-left text-slate-500 pb-1 pr-2 font-normal">Show Day</th>
                    <th className="text-left text-slate-500 pb-1 font-normal">Setup</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {[
                    { id: "hall",       type: "หอประชุม",      show: "5k–10k ฿",  prep: "2.5k–5k ฿" },
                    { id: "eventSpace", type: "Seminar Space", show: "8k–15k ฿",  prep: "4k–8k ฿" },
                    { id: "hotel",      type: "โรงแรม 3-4★",   show: "12k–25k ฿", prep: "6k–12k ฿" },
                  ].map((row) => {
                    const isActive = activeVenue === row.id;
                    return (
                      <tr key={row.id} className={`transition-all duration-300 ${isActive ? "bg-amber-500/10" : ""}`}>
                        <td className={`py-1.5 pr-2 ${isActive ? "text-amber-300 font-semibold" : "text-slate-400"}`}>
                          {isActive && <span className="inline-block w-1 h-1 rounded-full bg-amber-400 mr-1 mb-0.5 animate-pulse"></span>}
                          {row.type}
                        </td>
                        <td className={`py-1.5 pr-2 ${isActive ? "text-emerald-300 font-semibold" : "text-emerald-500"}`}>{row.show}</td>
                        <td className={`py-1.5 ${isActive ? "text-sky-300 font-semibold" : "text-sky-500"}`}>{row.prep}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Catering note */}
            <div className="mt-4 flex gap-2 items-start bg-slate-950 border border-slate-800 rounded-lg p-3">
              <span className="text-base">🍽️</span>
              <div>
                <p className="text-xs font-semibold text-amber-500 mb-0.5">Catering Corkage Fee</p>
                <p className="text-xs text-slate-400">฿2,000–5,000 หากนำอาหารเข้าเอง</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: สรุปราคาที่เหมาะสม */}
      <div>
        <h2 className="text-2xl font-semibold text-emerald-400 mb-4 flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-400 text-slate-950 font-bold text-lg">3</span>
          สรุปราคาที่เหมาะสม
        </h2>
        <div className="bg-slate-900 border border-emerald-500/25 rounded-xl p-6 shadow-lg">
          <p className="text-sm text-slate-500 mb-6">สรุปราคาที่สถานที่ควรเรียกเก็บสำหรับงานนี้ · พื้นที่จัดอีเวนต์ / Seminar Space</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-5">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">วันแสดงจริง (16/05)</p>
              <p className="text-3xl font-bold text-emerald-400 mb-1">฿8,000 – 15,000</p>
              <p className="text-xs text-slate-500">ราคาตลาด Seminar Space ย่านมีนบุรี</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-5">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">วันซ้อม / เตรียมงาน (15/05)</p>
              <p className="text-3xl font-bold text-sky-400 mb-1">฿4,000 – 8,000</p>
              <p className="text-xs text-slate-500">ปกติคิด ~50% ของราคาวันแสดงจริง</p>
            </div>
            <div className="bg-slate-950 border border-emerald-500/30 rounded-lg p-5">
              <p className="text-xs text-emerald-600 uppercase tracking-wider mb-2">เหมา 2 วัน (แนะนำ)</p>
              <p className="text-3xl font-bold text-amber-400 mb-1">฿12,000 – 20,000</p>
              <p className="text-xs text-slate-500">รวม 2 วัน ไม่รวมอาหาร · ประหยัดกว่าแยกจ่าย 10–20%</p>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">เงื่อนไขที่ควรทราบ</p>
            <div className="flex gap-2 text-xs text-slate-400">
              <span className="text-emerald-500 mt-0.5">▸</span>
              <span><strong className="text-slate-300">แพ็กเกจเหมา 2 วัน</strong> — ขอราคารวม 15–16 พ.ค. ถูกกว่าแยกจ่ายประมาณ <strong className="text-emerald-400">10–20%</strong></span>
            </div>
            <div className="flex gap-2 text-xs text-slate-400">
              <span className="text-emerald-500 mt-0.5">▸</span>
              <span><strong className="text-slate-300">Setup Day Rate</strong> — วันซ้อมปกติคิด <strong className="text-emerald-400">50% ของราคาเต็ม</strong> หรือรายชั่วโมง ฿1,000–2,000 ถ้าใช้ไม่เกิน 4 ชม.</span>
            </div>
            <div className="flex gap-2 text-xs text-slate-400">
              <span className="text-emerald-500 mt-0.5">▸</span>
              <span><strong className="text-slate-300">ที่จอดรถ</strong> — ย่านมีนบุรีส่วนใหญ่มีที่จอดรถให้ฟรี รองรับ 15–20 คัน สำหรับ 50–60 คน</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
