import { useEffect, useState } from "react";
import {
  RefreshCw,
  BriefcaseBusiness,
  Wallet,
  TrendingUp,
  AlertTriangle,
  Landmark,
  Banknote,
  CircleDollarSign,
  Clock3,
  ShieldCheck,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { platformOwnerApi } from "../api/client";

function formatMoney(minor, currency = "KES") {
  const amount = Number(minor || 0) / 100;

  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: currency || "KES",
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatPercent(value) {
  return `${Math.max(0, Math.min(100, value)).toFixed(1)}%`;
}

function MetricCard({ label, value, icon: Icon, detail, tone = "green" }) {
  return (
    <article className={`po-overview-card tone-${tone}`}>
      <div className="po-overview-card-top">
        <span className="po-overview-card-label">{label}</span>
        <span className="po-overview-card-icon">
          <Icon size={17} strokeWidth={2} />
        </span>
      </div>

      <strong className="po-overview-card-value">{value}</strong>

      {detail && (
        <span className="po-overview-card-detail">{detail}</span>
      )}
    </article>
  );
}

function FundingCard({ title, amount, percentage, icon: Icon, tone }) {
  return (
    <div className={`po-funding-card ${tone}`}>
      <div className="po-funding-card-heading">
        <span className="po-funding-icon">
          <Icon size={17} />
        </span>
        <span>{title}</span>
      </div>

      <strong>{amount}</strong>

      <div className="po-funding-track">
        <span style={{ width: `${percentage}%` }} />
      </div>

      <small>{formatPercent(percentage)} of recorded funding</small>
    </div>
  );
}

function PortfolioSection({ item }) {
  const currency = item.currency_code || "KES";
  const disbursed = Number(item.disbursed_principal_minor || 0);
  const repaid = Number(item.confirmed_principal_repaid_minor || 0);
  const outstanding = Number(item.outstanding_principal_minor || 0);
  const capital = Number(item.funding_sources?.pesapilot_capital || 0);
  const investor = Number(item.funding_sources?.external_investor || 0);
  const totalFunding = capital + investor;

  const recoveryRate =
    disbursed > 0 ? Math.min(100, Math.max(0, (repaid / disbursed) * 100)) : 0;

  const capitalShare =
    totalFunding > 0 ? (capital / totalFunding) * 100 : 0;

  const investorShare =
    totalFunding > 0 ? (investor / totalFunding) * 100 : 0;

  const overdueLoans = Number(item.overdue_loan_count || 0);
  const overdueInstallments = Number(item.overdue_installment_count || 0);

  return (
    <section className="po-overview-currency-section">
      <div className="po-overview-section-heading">
        <div>
          <span className="po-overview-eyebrow">PORTFOLIO BREAKDOWN</span>
          <h2>{currency} portfolio</h2>
        </div>

        <span className="po-overview-currency-badge">
          <CircleDollarSign size={14} />
          {currency}
        </span>
      </div>

      <div className="po-overview-metrics">
        <MetricCard
          label="Total loans"
          value={Number(item.loan_count || 0).toLocaleString("en-KE")}
          detail={`${overdueLoans} overdue loans`}
          icon={BriefcaseBusiness}
          tone="green"
        />

        <MetricCard
          label="Disbursed principal"
          value={formatMoney(disbursed, currency)}
          detail="Total principal issued"
          icon={Banknote}
          tone="blue"
        />

        <MetricCard
          label="Outstanding principal"
          value={formatMoney(outstanding, currency)}
          detail="Principal still unpaid"
          icon={Wallet}
          tone="purple"
        />

        <MetricCard
          label="Principal repaid"
          value={formatMoney(repaid, currency)}
          detail="Confirmed repayments"
          icon={TrendingUp}
          tone="green"
        />

        <MetricCard
          label="Interest collected"
          value={formatMoney(item.interest_collected_minor, currency)}
          detail="Interest received"
          icon={CircleDollarSign}
          tone="amber"
        />

        <MetricCard
          label="Pending repayments"
          value={formatMoney(item.pending_repayments_minor, currency)}
          detail="Awaiting confirmation"
          icon={Clock3}
          tone="blue"
        />

        <MetricCard
          label="Overdue installments"
          value={overdueInstallments.toLocaleString("en-KE")}
          detail="Installments past due"
          icon={AlertTriangle}
          tone="red"
        />

        <MetricCard
          label="Approved principal"
          value={formatMoney(item.approved_principal_minor, currency)}
          detail="Approved loan value"
          icon={ShieldCheck}
          tone="purple"
        />
      </div>

      <div className="po-overview-insight-grid">
        <section className="po-overview-panel po-recovery-panel">
          <div className="po-overview-panel-heading">
            <div>
              <span className="po-overview-eyebrow">REPAYMENT PERFORMANCE</span>
              <h3>Principal recovery</h3>
            </div>
            <span className="po-overview-panel-icon">
              <Activity size={18} />
            </span>
          </div>

          <div className="po-recovery-value-row">
            <strong>{formatPercent(recoveryRate)}</strong>
            <span>of disbursed principal repaid</span>
          </div>

          <div className="po-recovery-track">
            <span style={{ width: `${recoveryRate}%` }} />
          </div>

          <div className="po-recovery-breakdown">
            <div>
              <span className="po-dot green" />
              <span>Repaid</span>
              <strong>{formatMoney(repaid, currency)}</strong>
            </div>
            <div>
              <span className="po-dot blue" />
              <span>Disbursed</span>
              <strong>{formatMoney(disbursed, currency)}</strong>
            </div>
          </div>
        </section>

        <section className="po-overview-panel po-funding-panel">
          <div className="po-overview-panel-heading">
            <div>
              <span className="po-overview-eyebrow">CAPITAL STRUCTURE</span>
              <h3>Funding sources</h3>
            </div>
            <span className="po-overview-panel-icon">
              <Landmark size={18} />
            </span>
          </div>

          <div className="po-funding-total">
            <span>Total recorded funding</span>
            <strong>{formatMoney(totalFunding, currency)}</strong>
          </div>

          <div className="po-funding-cards">
            <FundingCard
              title="PesaPilot capital"
              amount={formatMoney(capital, currency)}
              percentage={capitalShare}
              icon={Wallet}
              tone="capital"
            />

            <FundingCard
              title="Investor capital"
              amount={formatMoney(investor, currency)}
              percentage={investorShare}
              icon={Landmark}
              tone="investor"
            />
          </div>
        </section>
      </div>
    </section>
  );
}

export default function PlatformOwnerOverview() {
  const [overview, setOverview] = useState(null);
  const [report, setReport] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(true);
  const [portfolioLoading, setPortfolioLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [overviewError, setOverviewError] = useState("");
  const [portfolioError, setPortfolioError] = useState("");

  async function loadReports(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setOverviewLoading(true);
      setPortfolioLoading(true);
    }

    setOverviewError("");
    setPortfolioError("");

    const results = await Promise.allSettled([
      platformOwnerApi.getOverview(),
      platformOwnerApi.getPortfolioReport(),
    ]);

    const [overviewResult, portfolioResult] = results;

    if (overviewResult.status === "fulfilled") {
      setOverview(overviewResult.value);
    } else {
      setOverviewError(
        overviewResult.reason?.message || "Could not load platform statistics."
      );
    }

    if (portfolioResult.status === "fulfilled") {
      setReport(portfolioResult.value);
    } else {
      setPortfolioError(
        portfolioResult.reason?.message || "Could not load the lending portfolio report."
      );
    }

    setOverviewLoading(false);
    setPortfolioLoading(false);
    setRefreshing(false);
  }

  useEffect(() => {
    loadReports();
  }, []);

  const stats = overview?.stats || {};
  const currencies = report?.currencies || [];
  const recentActivity = overview?.recent_activity || [];

  const platformMetrics = [
    {
      label: "Registered users",
      value: stats.registered_users,
      icon: BriefcaseBusiness,
      tone: "blue",
      detail: "All platform accounts",
    },
    {
      label: "Enabled accounts",
      value: stats.enabled_accounts,
      icon: ShieldCheck,
      tone: "green",
      detail: "Accounts permitted to sign in",
    },
    {
      label: "Verified emails",
      value: stats.verified_emails,
      icon: Activity,
      tone: "purple",
      detail: "Email addresses verified",
    },
    {
      label: "Verified phones",
      value: stats.verified_phones,
      icon: Wallet,
      tone: "amber",
      detail: "Phone numbers verified",
    },
    {
      label: "Personal workspaces",
      value: stats.personal_workspaces,
      icon: BriefcaseBusiness,
      tone: "blue",
      detail: "Personal environments",
    },
    {
      label: "Business workspaces",
      value: stats.business_workspaces,
      icon: Landmark,
      tone: "purple",
      detail: "Business environments",
    },
    {
      label: "Workspace memberships",
      value: stats.workspace_memberships,
      icon: ShieldCheck,
      tone: "green",
      detail: "User-to-workspace memberships",
    },
  ];

  return (
    <main className="platform-owner-page platform-owner-overview-page po-modern-overview">
      <header className="po-overview-hero">
        <div className="po-overview-hero-copy">
          <span className="po-overview-eyebrow">PESAPILOT • PLATFORM MANAGEMENT</span>
          <h1>Platform overview</h1>
          <p>
            Monitor platform accounts, workspaces, recent activity and lending performance.
          </p>
        </div>

        <button
          type="button"
          className="po-overview-refresh"
          onClick={() => loadReports(true)}
          disabled={overviewLoading || portfolioLoading || refreshing}
        >
          <RefreshCw
            size={15}
            className={refreshing ? "animate-spin" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh data"}
        </button>
      </header>

      <section className="po-overview-currency-section">
        <div className="po-overview-section-heading">
          <div>
            <span className="po-overview-eyebrow">PLATFORM SNAPSHOT</span>
            <h2>Accounts and workspaces</h2>
          </div>
          <span className="po-overview-currency-badge">
            <Activity size={14} />
            Platform-wide
          </span>
        </div>

        {overviewError && (
          <div className="po-overview-error">
            <AlertTriangle size={17} />
            <span>{overviewError}</span>
            <button type="button" onClick={() => loadReports(true)}>
              Try again
            </button>
          </div>
        )}

        {overviewLoading ? (
          <div className="po-overview-loading">
            <div className="po-overview-loading-icon">
              <RefreshCw size={22} className="animate-spin" />
            </div>
            <strong>Loading platform snapshot</strong>
            <span>Preparing account and workspace statistics...</span>
          </div>
        ) : overview ? (
          <div className="po-overview-metrics">
            {platformMetrics.map((metric) => (
              <MetricCard
                key={metric.label}
                label={metric.label}
                value={Number(metric.value || 0).toLocaleString("en-KE")}
                detail={metric.detail}
                icon={metric.icon}
                tone={metric.tone}
              />
            ))}
          </div>
        ) : null}
      </section>

      <section className="po-overview-currency-section">
        <div className="po-overview-section-heading">
          <div>
            <span className="po-overview-eyebrow">PLATFORM AUDIT</span>
            <h2>Recent activity</h2>
          </div>
          <span className="po-overview-currency-badge">
            <Clock3 size={14} />
            Latest 10 events
          </span>
        </div>

        {overview && recentActivity.length === 0 && (
          <div className="po-overview-empty">
            <span className="po-overview-empty-icon">
              <Activity size={25} />
            </span>
            <h2>No recorded activity yet</h2>
            <p>Platform audit events will appear here as activity is recorded.</p>
          </div>
        )}

        {recentActivity.length > 0 && (
          <div className="po-overview-panel">
            <div className="po-activity-list">
              {recentActivity.map((event, index) => (
                <div
                  className="po-activity-row"
                  key={`${event.created_at || "event"}-${index}`}
                >
                  <span className="po-overview-panel-icon">
                    <Activity size={17} />
                  </span>
                  <div className="po-activity-copy">
                    <strong>{String(event.action || "Platform activity").replaceAll("_", " ")}</strong>
                    <span>
                      {event.resource_type || "Platform"} · {event.actor || "System"}
                    </span>
                  </div>
                  <time>
                    {event.created_at
                      ? new Date(event.created_at).toLocaleString("en-KE", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : "Time unavailable"}
                  </time>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="po-overview-currency-section">
        <div className="po-overview-section-heading">
          <div>
            <span className="po-overview-eyebrow">LENDING MANAGEMENT</span>
            <h2>Lending portfolio</h2>
          </div>
        </div>

        {portfolioError && (
          <div className="po-overview-error">
            <AlertTriangle size={17} />
            <span>{portfolioError}</span>
            <button type="button" onClick={() => loadReports(true)}>
              Try again
            </button>
          </div>
        )}

        {portfolioLoading ? (
          <div className="po-overview-loading">
            <div className="po-overview-loading-icon">
              <RefreshCw size={22} className="animate-spin" />
            </div>
            <strong>Loading lending portfolio</strong>
            <span>Preparing lending performance figures...</span>
            <div className="po-overview-skeleton-grid">
              {Array.from({ length: 8 }).map((_, index) => (
                <div className="po-overview-skeleton" key={index} />
              ))}
            </div>
          </div>
        ) : currencies.length > 0 ? (
          currencies.map((item) => (
            <PortfolioSection key={item.currency_code} item={item} />
          ))
        ) : !portfolioError ? (
          <div className="po-overview-empty">
            <span className="po-overview-empty-icon">
              <BriefcaseBusiness size={25} />
            </span>
            <h2>No portfolio activity yet</h2>
            <p>
              Lending portfolio figures will appear here once lending activity is recorded.
            </p>
          </div>
        ) : null}
      </section>

      <footer className="po-overview-footer">
        <span>
          <span className="po-live-dot" />
          Platform overview
        </span>
        <span>
          {overview?.as_of
            ? `Updated: ${new Date(overview.as_of).toLocaleString("en-KE")}`
            : report?.as_of_date
              ? `Portfolio date: ${report.as_of_date}`
              : "Latest available data"}
        </span>
        <span className="po-overview-footer-brand">
          PesaPilot <ArrowUpRight size={13} />
        </span>
      </footer>
    </main>
  );
}
