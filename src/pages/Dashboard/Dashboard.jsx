import Hero from "@/components/Hero";
import KpiCards from "@/components/KpiCards";
import ChartCard from "@/components/ChartCard";
import RankingBarCard from "@/components/RankingBarCard";
import TrendYearCard from "@/components/TrendYearCard";
import DataTable from "@/components/DataTable";
import BubbleChart from "@/charts/BubbleChart";
import DoughnutChart from "@/charts/DoughnutChart";
import RadialBarChart from "@/charts/RadialBarChart";
import { useDashboardData } from "@/hooks/useDashboardData";
import { useAppSelector } from "@/hooks/redux";

const has = (arr) => Array.isArray(arr) && arr.length > 0;

export default function Dashboard() {
  const { stats, loading, error } = useDashboardData();
  const theme = useAppSelector((s) => s.ui.theme);

  return (
    <>
      <div className="topbar">
        <div className="topbar-head">
          <h1>Visualization Dashboard</h1>
          <div className="badge-count">
            {stats ? `${stats.kpis.totalRecords.toLocaleString()} records` : "…"}
          </div>
        </div>
        <div className="subtitle">
          Global trends · intensity, likelihood &amp; relevance across sectors,
          regions and topics
        </div>
      </div>

      {error && (
        <div
          className="card col-12"
          style={{ borderLeft: "4px solid var(--danger)", marginBottom: 16 }}
        >
          <strong style={{ color: "var(--danger)" }}>⚠ {error}</strong>
        </div>
      )}

      <Hero kpis={stats?.kpis} />

      <KpiCards kpis={stats?.kpis} />

      <div className="chart-grid">
        <ChartCard
          title="Intensity vs Likelihood"
          hint="bubble size = relevance · colour = sector"
          lib="d3"
          span="col-8"
          tall
          hasData={has(stats?.intensityVsLikelihood)}
        >
          <BubbleChart points={stats?.intensityVsLikelihood || []} theme={theme} />
        </ChartCard>

        <ChartCard
          title="Records by Region"
          hint="radial bars · top 12"
          lib="d3"
          span="col-4"
          tall
          hasData={has(stats?.byRegion)}
        >
          <RadialBarChart rows={stats?.byRegion || []} theme={theme} />
        </ChartCard>

        <TrendYearCard rows={stats?.byYear || []} span="col-8" theme={theme} />

        <ChartCard
          title="PESTLE Split"
          lib="chartjs"
          span="col-4"
          hasData={has(stats?.byPestle)}
        >
          <DoughnutChart rows={stats?.byPestle || []} theme={theme} />
        </ChartCard>

        <RankingBarCard
          title="Sectors"
          rows={stats?.bySector || []}
          span="col-6"
          horizontal
          color="#7367f0"
          theme={theme}
          defaultMetric="avgIntensity"
        />

        <RankingBarCard
          title="Top Topics"
          rows={stats?.byTopic || []}
          span="col-6"
          horizontal
          color="multi"
          theme={theme}
          defaultMetric="count"
        />

        <RankingBarCard
          title="Top Countries"
          rows={stats?.byCountry || []}
          span="col-6"
          color="#28c76f"
          theme={theme}
          defaultMetric="count"
        />

        <RankingBarCard
          title="Top Sources"
          rows={stats?.bySource || []}
          span="col-6"
          color="#00cfe8"
          theme={theme}
          defaultMetric="count"
        />

        <div className="card col-12">
          <div className="card-head">
            <h3>Records Explorer</h3>
          </div>
          <DataTable />
        </div>
      </div>

      <footer className="app-footer">
        © 2026 Made With <span className="heart">❤</span> By{" "}
        <span className="author">Mohd Ubaid</span>
      </footer>

      {loading && (
        <div className="loading-overlay">
          <div className="spinner" />
        </div>
      )}
    </>
  );
}
