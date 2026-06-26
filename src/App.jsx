import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function generatePressure() {
  return Math.floor(Math.random() * 60) + 40;
}

export default function App() {
  const [detectCount, setDetectCount] = useState(24);
  const [successRate, setSuccessRate] = useState(72);
  const [leftHeel, setLeftHeel] = useState(30);
  const [rightHeel, setRightHeel] = useState(35);
  const [leftToe, setLeftToe] = useState(80);
  const [rightToe, setRightToe] = useState(75);
  const [chartData, setChartData] = useState(
    Array.from({ length: 10 }, (_, i) => ({ time: `${i + 1}s`, pressure: Math.floor(Math.random() * 60) + 30 }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const newToe = generatePressure();
      const newHeel = generatePressure();
      setLeftToe(newToe);
      setRightToe(generatePressure());
      setLeftHeel(newHeel);
      setRightHeel(generatePressure());

      setChartData(prev => {
        const next = [...prev.slice(1), { time: `${parseInt(prev[prev.length - 1].time) + 1}s`, pressure: newToe }];
        return next;
      });

      if (newToe > 80) {
        setDetectCount(prev => prev + 1);
        setSuccessRate(prev => Math.min(100, prev + 1));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getPressureColor = (value) => {
    if (value > 75) return "#ef5350";
    if (value > 50) return "#ff9800";
    return "#29b6f6";
  };

  return (
    <div style={{ background: "#0f1117", minHeight: "100vh", color: "white", padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#4fc3f7" }}>👣 Toe Walking 교정 대시보드</h1>

      {/* 상단 카드 3개 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginTop: "20px" }}>
        <div style={{ background: "#1e2130", borderRadius: "12px", padding: "20px" }}>
          <div style={{ color: "#aaa", marginBottom: "12px" }}>오늘 Toe Walking 감지 횟수</div>
          <div style={{ fontSize: "48px", fontWeight: "bold", color: "#4fc3f7" }}>{detectCount}</div>
        </div>
        <div style={{ background: "#1e2130", borderRadius: "12px", padding: "20px" }}>
          <div style={{ color: "#aaa", marginBottom: "12px" }}>오늘 착용 시간</div>
          <div style={{ fontSize: "48px", fontWeight: "bold", color: "#4fc3f7" }}>3h 12m</div>
        </div>
        <div style={{ background: "#1e2130", borderRadius: "12px", padding: "20px" }}>
          <div style={{ color: "#aaa", marginBottom: "12px" }}>교정 성공률</div>
          <div style={{ fontSize: "48px", fontWeight: "bold", color: "#4caf50" }}>{successRate}%</div>
          <div style={{ background: "#333", borderRadius: "999px", height: "8px", marginTop: "10px" }}>
            <div style={{ background: "#4caf50", width: `${successRate}%`, height: "8px", borderRadius: "999px", transition: "width 0.5s" }} />
          </div>
        </div>
      </div>

      {/* 하단 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>

        {/* 발바닥 */}
        <div style={{ background: "#1e2130", borderRadius: "12px", padding: "20px" }}>
          <div style={{ color: "#aaa", marginBottom: "16px" }}>발바닥 압력 분포 (현재)</div>
          <div style={{ display: "flex", justifyContent: "center", gap: "60px" }}>
            {[{ label: "왼발", toe: leftToe, heel: leftHeel }, { label: "오른발", toe: rightToe, heel: rightHeel }].map((foot) => (
              <div key={foot.label} style={{ textAlign: "center" }}>
                <svg width="90" height="200" viewBox="0 0 90 200">
                  {/* 발가락 */}
                  <ellipse cx="45" cy="18" rx="10" ry="8" fill={getPressureColor(foot.toe)} opacity="0.9"/>
                  <ellipse cx="25" cy="22" rx="8" ry="7" fill={getPressureColor(foot.toe)} opacity="0.8"/>
                  <ellipse cx="65" cy="22" rx="8" ry="7" fill={getPressureColor(foot.toe)} opacity="0.8"/>
                  <ellipse cx="12" cy="30" rx="7" ry="6" fill={getPressureColor(foot.toe)} opacity="0.7"/>
                  <ellipse cx="78" cy="30" rx="7" ry="6" fill={getPressureColor(foot.toe)} opacity="0.7"/>
                  {/* 앞꿈치 */}
                  <ellipse cx="45" cy="70" rx="30" ry="35" fill={getPressureColor(foot.toe)} opacity="0.85"/>
                  <text x="45" y="74" textAnchor="middle" fontSize="11" fill="white">앞꿈치 {foot.toe}</text>
                  {/* 아치 */}
                  <ellipse cx="45" cy="120" rx="18" ry="20" fill="#2a2d3e" opacity="0.9"/>
                  {/* 뒤꿈치 */}
                  <ellipse cx="45" cy="165" rx="25" ry="28" fill={getPressureColor(foot.heel)} opacity="0.85"/>
                  <text x="45" y="169" textAnchor="middle" fontSize="11" fill="white">뒤꿈치 {foot.heel}</text>
                </svg>
                <div style={{ marginTop: "8px", color: "white" }}>{foot.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 그래프 */}
        <div style={{ background: "#1e2130", borderRadius: "12px", padding: "20px" }}>
          <div style={{ color: "#aaa", marginBottom: "12px" }}>앞꿈치 압력 변화 (실시간)</div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#aaa" />
              <YAxis domain={[0, 100]} stroke="#aaa" />
              <Tooltip contentStyle={{ background: "#1e2130", border: "none", color: "white" }} />
              <Line type="monotone" dataKey="pressure" stroke="#ef5350" dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}