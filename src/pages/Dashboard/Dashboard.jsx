import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Hero from "@/components/Hero";
import KpiCards from "@/components/KpiCards";
import ChartCard from "@/components/ChartCard";
import RankingBarCard from "@/components/RankingBarCard";
import TrendYearCard from "@/components/TrendYearCard";
import DataTable from "@/components/DataTable";
import BubbleChart from "@/charts/BubbleChart";
import DoughnutChart from "@/charts/DoughnutChart";
import RadialBarChart from "@/charts/RadialBarChart";
import WorldMap from "@/charts/WorldMap";
import { useDashboardData } from "@/hooks/useDashboardData";
import { useCrossFilter } from "@/hooks/useCrossFilter";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { setFilters } from "@/slices";
import { filtersToSearchParams, searchParamsToFilters } from "@/lib/utils";

const has = (arr) => Array.isArray(arr) && arr.length > 0;

export default function Dashboard() {
  const { stats, loading, error } = useDashboardData();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((s) => s.ui.theme);
  const filters = useAppSelector((s) => s.dashboard.filters);
  const applyFilter = useCrossFilter();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters are initially set from the URL.
  useEffect(() => {
    dispatch(setFilters(searchParamsToFilters(searchParams)));
  }, []);

  // Filters are synced to the URL.
  const firstSync = useRef(true);
  useEffect(() => {
    if (firstSync.current) {
      firstSync.current = false;
      return;
    }
    setSearchParams(filtersToSearchParams(filters), { replace: true });
  }, [filters]);

  return (
    <>
      <div className="topbar">
        <div className="topbar-head">
          <h1>Analytics Dashboard</h1>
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
          <BubbleChart
            points={stats?.intensityVsLikelihood || []}
            theme={theme}
            onSelect={(v) => applyFilter("sector", v)}
          />
        </ChartCard>

        <ChartCard
          title="Records by Region"
          hint="radial bars · top 12"
          lib="d3"
          span="col-4"
          tall
          hasData={has(stats?.byRegion)}
        >
          <RadialBarChart
            rows={stats?.byRegion || []}
            theme={theme}
            onSelect={(v) => applyFilter("region", v)}
          />
        </ChartCard>

        <ChartCard
          title="Records by Country"
          hint="click a country to filter"
          lib="d3"
          span="col-12"
          tall
          boxClass="map-box"
          hasData={has(stats?.byCountryMap)}
        >
          <WorldMap
            rows={stats?.byCountryMap || []}
            theme={theme}
            onSelect={(v) => applyFilter("country", v)}
          />
        </ChartCard>

        <TrendYearCard rows={stats?.byYear || []} span="col-8" theme={theme} />

        <ChartCard
          title="PESTLE Split"
          lib="chartjs"
          span="col-4"
          hasData={has(stats?.byPestle)}
        >
          <DoughnutChart
            rows={stats?.byPestle || []}
            theme={theme}
            onSelect={(v) => applyFilter("pestle", v)}
          />
        </ChartCard>

        <RankingBarCard
          title="Sectors"
          rows={stats?.bySector || []}
          span="col-6"
          horizontal
          color="#7367f0"
          theme={theme}
          defaultMetric="avgIntensity"
          filterKey="sector"
          onSelect={applyFilter}
        />

        <RankingBarCard
          title="Top Topics"
          rows={stats?.byTopic || []}
          span="col-6"
          horizontal
          color="multi"
          theme={theme}
          defaultMetric="count"
          filterKey="topic"
          onSelect={applyFilter}
        />

        <RankingBarCard
          title="Top Countries"
          rows={stats?.byCountry || []}
          span="col-6"
          color="#28c76f"
          theme={theme}
          defaultMetric="count"
          filterKey="country"
          onSelect={applyFilter}
        />

        <RankingBarCard
          title="Top Sources"
          rows={stats?.bySource || []}
          span="col-6"
          color="#00cfe8"
          theme={theme}
          defaultMetric="count"
          filterKey="source"
          onSelect={applyFilter}
        />

        <div className="card col-12">
          <div className="card-head card-head--split">
            <div>
              <h3>Records Explorer</h3>
              <p className="card-sub">Showing top 10 records</p>
            </div>
            <Link to="/records" className="view-more">
              View more
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
          <DataTable preview pageSize={10} />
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
