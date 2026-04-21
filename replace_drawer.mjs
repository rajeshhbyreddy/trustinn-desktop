import fs from 'fs';

const filePath = 'c:\\Users\\abhir\\Documents\\trustinn-desktop\\components\\ToolsContent.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const importsTarget = `import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";`;

const importsReplacement = `import { motion, AnimatePresence } from "framer-motion";
import {
  Chart as ChartJS, ArcElement, Tooltip as ChartTooltip, Legend as ChartLegend,
  CategoryScale, LinearScale, BarElement, Title
} from "chart.js";
import { Pie as PieChartJS, Bar as BarChartJS } from "react-chartjs-2";

ChartJS.register(ArcElement, ChartTooltip, ChartLegend, CategoryScale, LinearScale, BarElement, Title);`;

content = content.replace(importsTarget, importsReplacement);

const drawerStart = "/* ─── Analytics Drawer — 30% width, slides right→left ────────── */";
const drawerEnd = "/* ─── Sample Picker Modal ────────────────────────────────────── */";

const startIndex = content.indexOf(drawerStart);
const endIndex = content.indexOf(drawerEnd);

if (startIndex === -1 || endIndex === -1) {
  console.log("Could not find drawer markers");
  process.exit(1);
}

const before = content.substring(0, startIndex);
const after = content.substring(endIndex);

const drawerReplacement = `/* ─── Analytics Drawer — 30% width, slides right→left ────────── */
function AnalyticsDrawer({
  open, onClose, chartData, chartType, setChartType, visualizationTitle, loading,
  percentageItems,
  onCopyPercentageItem,
}: {
  open: boolean; onClose: () => void;
  chartData: ChartDatum[]; chartType: ChartType;
  setChartType: (t: ChartType) => void;
  visualizationTitle: string; loading: boolean;
  percentageItems: string[];
  onCopyPercentageItem: (item: string) => void;
}) {
  const hasData =
    chartData.length > 0 &&
    !(chartData.length === 1 && chartData[0]?.name === "✅ Execution Complete");

  // ChartJS Data Transformation
  const chartJsData = {
    labels: chartData.map((d: ChartDatum) => d.name),
    datasets: [
      {
        label: 'Value',
        data: chartData.map((d: ChartDatum) => d.value),
        backgroundColor: chartData.map((d: ChartDatum) => d.fill),
        borderColor: chartData.map((d: ChartDatum) => '#ffffff'),
        borderWidth: 2,
        hoverOffset: 4,
      },
    ],
  };

  const chartJsOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1500,
      easing: 'easeOutQuart' as const,
    },
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          font: { family: '"Inter", sans-serif', size: 11 },
          color: TOKEN.textSub,
          usePointStyle: true,
          padding: 20,
        }
      },
      tooltip: {
        backgroundColor: TOKEN.bgDeep,
        titleColor: TOKEN.text,
        bodyColor: TOKEN.textSub,
        borderColor: TOKEN.border,
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
        displayColors: true,
      }
    },
    scales: chartType === "bar" ? {
      x: { grid: { display: false }, ticks: { font: { size: 10 }, color: TOKEN.textSub } },
      y: { grid: { color: TOKEN.borderMd, borderDash: [3, 3] }, ticks: { font: { size: 10 }, color: TOKEN.textSub } }
    } : undefined
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: "fixed", inset: 0, zIndex: 10000,
              background: "rgba(15,23,42,0.35)",
              backdropFilter: "blur(3px)",
            }}
          />

          {/* Drawer panel with glassmorphism */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            style={{
              position: "fixed", top: 0, right: 0, bottom: 0,
              width: "30%", minWidth: 320, maxWidth: 480,
              zIndex: 10001,
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderLeft: "1px solid rgba(226, 232, 240, 0.8)",
              boxShadow: "-12px 0 48px rgba(99,102,241,0.12)",
              display: "flex", flexDirection: "column", overflow: "hidden",
            }}
          >
            {/* Modern drawer header */}
            <div
              style={{
                padding: "20px 24px",
                borderBottom: "1px solid rgba(226, 232, 240, 0.6)",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                flexShrink: 0, 
                background: "linear-gradient(135deg, rgba(248, 250, 252, 0.8) 0%, rgba(241, 245, 249, 0.8) 100%)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <motion.div
                  whileHover={{ rotate: 180, scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    width: 42, height: 42, borderRadius: 12,
                    background: TOKEN.accentGradient,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(99,102,241,0.25)",
                  }}
                >
                  <FiBarChart2 size={20} color="#fff" />
                </motion.div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: TOKEN.text, letterSpacing: "-0.01em" }}>
                    {visualizationTitle || "Analytics"}
                  </div>
                  <div style={{ fontSize: 12, color: TOKEN.textMuted, marginTop: 2, fontWeight: 500 }}>
                    Execution visualization
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444", scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: "rgba(248, 250, 252, 0.5)", 
                  border: "1px solid rgba(226, 232, 240, 0.6)",
                  color: TOKEN.textSub, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <FiX size={18} />
              </motion.button>
            </div>

            {/* Drawer body */}
            <div
              style={{
                flex: 1, overflowY: "auto",
                padding: "14px 16px",
                display: "flex", flexDirection: "column", gap: 12,
              }}
            >
              {!hasData ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    flex: 1, gap: 10, paddingTop: 60,
                  }}
                >
                  <FiBarChart2 size={34} color={TOKEN.textMuted} />
                  <div style={{ fontSize: 13, fontWeight: 600, color: TOKEN.text }}>No data yet</div>
                  <div style={{ fontSize: 11.5, color: TOKEN.textMuted, textAlign: "center", lineHeight: 1.5 }}>
                    Execute a tool first, then view analytics here.
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                  }}
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  {/* Chart type toggle */}
                  <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                    <div
                      style={{
                        display: "flex", gap: 3,
                        background: TOKEN.bgDeep, borderRadius: 9,
                        padding: 3, border: \`1px solid \${TOKEN.border}\`,
                      }}
                    >
                      {(["pie", "bar"] as ChartType[]).map((t) => (
                        <button
                          key={t}
                          onClick={() => setChartType(t)}
                          style={{
                            flex: 1, padding: "6px 0", borderRadius: 7,
                            background: chartType === t ? TOKEN.bg : "transparent",
                            border: chartType === t ? \`1px solid \${TOKEN.border}\` : "1px solid transparent",
                            color: chartType === t ? TOKEN.accent : TOKEN.textMuted,
                            fontSize: 11.5, fontWeight: 600, cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                            transition: "all 0.15s",
                          }}
                        >
                          {t === "pie"
                            ? <><FaChartLine size={11} /> Pie</>
                            : <><FaChartBar size={11} /> Bar</>}
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  {/* Chart */}
                  <motion.div variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}>
                    <div style={{ ...S.card, padding: "12px 8px" }}>
                      <div
                        style={{
                          fontSize: 9.5, fontWeight: 700, color: TOKEN.textSub,
                          marginBottom: 8, letterSpacing: "0.07em", textTransform: "uppercase",
                          display: "flex", alignItems: "center", gap: 5,
                        }}
                      >
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: TOKEN.accent, display: "inline-block" }} />
                        {visualizationTitle || "Results"}
                      </div>
                      <div style={{ width: "100%", height: 260, position: 'relative' }}>
                        {chartType === "pie" ? (
                          <PieChartJS data={chartJsData} options={{...chartJsOptions, plugins: {...chartJsOptions.plugins, legend: {...chartJsOptions.plugins.legend, display: true}}} as any} />
                        ) : (
                          <BarChartJS data={chartJsData} options={{...chartJsOptions, plugins: {...chartJsOptions.plugins, legend: {...chartJsOptions.plugins.legend, display: false}}} as any} />
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* Stat cards */}
                  <motion.div
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
                    style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}
                  >
                    {chartData.map((d: ChartDatum) => (
                      <motion.div
                        key={d.name}
                        variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
                        whileHover={{ scale: 1.03 }}
                        style={{
                          background: TOKEN.bgSurface, border: \`1px solid \${TOKEN.border}\`,
                          borderRadius: 9, padding: "9px 11px",
                          borderLeft: \`3px solid \${d.fill}\`,
                        }}
                      >
                        <div style={{ fontSize: 10, color: TOKEN.textMuted, marginBottom: 3 }}>{d.name}</div>
                        <div style={{ fontSize: 19, fontWeight: 700, color: TOKEN.text }}>{d.value}</div>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Download & Copy Percents */}
                  {percentageItems.length > 0 && (
                    <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} style={{ display: "grid", gap: 6 }}>
                      {percentageItems.map((item: string) => (
                        <motion.button
                          key={item}
                          whileHover={{ scale: 1.01, backgroundColor: "#06b6d4", color: "#fff" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => onCopyPercentageItem(item)}
                          style={{
                            ...S.btn("#0891b2"),
                            width: "100%", padding: "8px 10px",
                            fontSize: 11.5, textAlign: "left",
                            justifyContent: "flex-start", whiteSpace: "normal",
                            lineHeight: 1.35, cursor: "pointer"
                          }}
                          title={item}
                        >
                          {\`CTC: \${item}\`}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}

                  <motion.button
                    variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                    whileHover={{ scale: loading ? 1 : 1.02 }}
                    whileTap={{ scale: loading ? 1 : 0.98 }}
                    disabled={loading}
                    style={{
                      ...S.btn(loading ? TOKEN.bgDeep : TOKEN.accent),
                      color: loading ? TOKEN.textMuted : "#fff",
                      width: "100%", padding: "9px 0",
                      fontSize: 12, opacity: loading ? 0.7 : 1,
                      cursor: loading ? "not-allowed" : "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 6
                    }}
                  >
                    {loading
                      ? <><FaSpinner style={{ animation: "spin 1s linear infinite" }} size={12} /> Preparing…</>
                      : <><FiDownload size={12} /> Download Chart</>}
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

`;

fs.writeFileSync(filePath, before + drawerReplacement + after);
console.log("Successfully replaced drawer");
