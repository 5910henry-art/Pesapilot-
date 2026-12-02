import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Landmark,
  AlertTriangle,
  Settings,
  Save,
  CheckCircle2,
} from "lucide-react";
import { platformOwnerApi } from "../api/client";

const ZERO_DECIMAL = new Set([
  "JPY", "UGX", "RWF", "BIF", "DJF", "GNF", "KMF", "XAF", "XOF",
]);

function money(minor, currency = "KES") {
  const digits = ZERO_DECIMAL.has(currency) ? 0 : 2;
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: digits,
  }).format(Number(minor || 0) / (10 ** digits));
}


export default function PlatformOwnerAccounting() {
  const [settings, setSettings] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState("");
  const [saving, setSaving] = useState(false);
  const [settingsError, setSettingsError] = useState("");
  const [settingsSuccess, setSettingsSuccess] = useState("");
  const [accountingReport, setAccountingReport] = useState(null);
  const [accountingLoading, setAccountingLoading] = useState(false);
  const [accountingError, setAccountingError] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [accountingCurrency, setAccountingCurrency] = useState("");

  const [trialBalancePage, setTrialBalancePage] = useState(1);
  const [generalLedgerPage, setGeneralLedgerPage] = useState(1);
  const rowsPerPage = 5;

  const trialBalanceAccounts = accountingReport?.trial_balance?.accounts || [];
  const generalLedgerRows = accountingReport?.general_ledger || [];
  const trialBalancePageCount = Math.max(1, Math.ceil(trialBalanceAccounts.length / rowsPerPage));
  const generalLedgerPageCount = Math.max(1, Math.ceil(generalLedgerRows.length / rowsPerPage));
  const visibleTrialBalanceAccounts = trialBalanceAccounts.slice(
    (trialBalancePage - 1) * rowsPerPage,
    trialBalancePage * rowsPerPage
  );
  const visibleGeneralLedgerRows = generalLedgerRows.slice(
    (generalLedgerPage - 1) * rowsPerPage,
    generalLedgerPage * rowsPerPage
  );


  const loadAccountingReport = useCallback(async () => {
    setAccountingLoading(true);
    setAccountingError("");
    setAccountingReport(null);

    try {
      const data = await platformOwnerApi.getAccountingReport({
        start_date: startDate,
        end_date: endDate,
        currency_code: accountingCurrency,
      });
      setAccountingReport(data);
    } catch (err) {
      setAccountingError(
        err.message || "Could not load platform financial statements."
      );
    } finally {
      setAccountingLoading(false);
    }
  }, [startDate, endDate, accountingCurrency]);

  useEffect(() => {
    loadAccountingReport();
  }, [loadAccountingReport]);

  const load = useCallback(async () => {
    setSettingsError("");
    setSettingsSuccess("");
    try {
      const data = await platformOwnerApi.getAccountingSettings();
      setSettings(data);
      setSelectedCurrency(
        data.functional_currency?.code ||
        data.currencies?.find((item) => item.code === "KES")?.code ||
        data.currencies?.[0]?.code ||
        ""
      );
    } catch (err) {
      setSettingsError(
        err.message || "Could not load platform accounting settings."
      );
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const saveSettings = async () => {
    if (!selectedCurrency || saving) return;

    setSaving(true);
    setSettingsError("");
    setSettingsSuccess("");

    try {
      const result = await platformOwnerApi.updateAccountingSettings({
        functional_currency_code: selectedCurrency,
      });

      setSettings((current) => ({
        ...current,
        configured: true,
        functional_currency: result.functional_currency,
      }));
      setSelectedCurrency(result.functional_currency.code);
      setSettingsSuccess("Platform functional currency saved successfully.");
    } catch (err) {
      setSettingsError(
        err.message || "Could not save platform accounting settings."
      );
    } finally {
      setSaving(false);
    }
  };

  const availableCurrencies = settings?.currencies || [];
  const currentCurrency = settings?.functional_currency;

  return (
    <div className="platform-owner-finance-page">
      <div className="platform-owner-finance-header">
        <div>
          <h1 className="platform-owner-finance-title">Accounting overview</h1>
          <p className="platform-owner-finance-subtitle">
            Lending portfolio financial movements grouped by currency.
          </p>
        </div>
        <button
          className="platform-owner-finance-refresh"
          onClick={load}
          disabled={accountingLoading || saving}
        >
          <RefreshCw size={16} className={accountingLoading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <section className="platform-owner-finance-panel platform-owner-accounting-settings">
        <div className="platform-owner-accounting-settings-heading">
          <div className="platform-owner-accounting-settings-icon">
            <Settings size={20} />
          </div>
          <div>
            <h2 className="platform-owner-finance-panel-title">
              Platform accounting settings
            </h2>
            <p className="platform-owner-finance-muted">
              Set the base currency used for platform accounting.
            </p>
          </div>
        </div>

        {settingsError && (
          <div className="platform-owner-finance-error" role="alert">
            {settingsError}
          </div>
        )}

        {settingsSuccess && (
          <div className="platform-owner-accounting-success" role="status">
            <CheckCircle2 size={17} />
            {settingsSuccess}
          </div>
        )}

        <div className="platform-owner-accounting-settings-body">
          <div className="platform-owner-accounting-current">
            <span className="platform-owner-finance-muted">
              Current functional currency
            </span>
            <strong>
              {currentCurrency
                ? `${currentCurrency.code} — ${currentCurrency.name}`
                : "Not configured"}
            </strong>
          </div>

          <div className="platform-owner-accounting-form">
            <label htmlFor="platform-functional-currency">
              Functional currency
            </label>
            <select
              id="platform-functional-currency"
              value={selectedCurrency}
              onChange={(event) => {
                setSelectedCurrency(event.target.value);
                setSettingsSuccess("");
                setSettingsError("");
              }}
              disabled={!settings || saving || availableCurrencies.length === 0}
            >
              <option value="" disabled>Select a currency</option>
              {availableCurrencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} — {currency.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="platform-owner-accounting-save"
              onClick={saveSettings}
              disabled={
                !settings ||
                saving ||
                !selectedCurrency ||
                selectedCurrency === currentCurrency?.code
              }
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save settings"}
            </button>
          </div>
        </div>

        <p className="platform-owner-accounting-note">
          Financial accounts may still hold different currencies. The
          functional currency is the platform's accounting base. Once platform
          journal entries exist, this currency cannot be changed.
        </p>
      </section>

      <section className="platform-owner-finance-panel">
        <h2 className="platform-owner-finance-panel-title">
          Platform Financial Statements
        </h2>
        <p className="platform-owner-finance-muted">
          Reports generated from posted platform journal entries.
        </p>

        <div className="platform-owner-accounting-form platform-owner-accounting-filters">
          <div className="platform-owner-filter-field">
            <label htmlFor="accounting-start-date">Start date</label>
            <input
              id="accounting-start-date"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </div>
          <div className="platform-owner-filter-field">
            <label htmlFor="accounting-end-date">End date</label>
            <input
              id="accounting-end-date"
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </div>
          <div className="platform-owner-filter-field">
            <label htmlFor="accounting-currency">Currency filter</label>
            <input
              id="accounting-currency"
              type="text"
              maxLength={3}
              placeholder="All currencies"
              value={accountingCurrency}
              onChange={(event) =>
                setAccountingCurrency(event.target.value.toUpperCase())
              }
            />
          </div>
          <button
            type="button"
            className="platform-owner-accounting-save"
            onClick={loadAccountingReport}
            disabled={accountingLoading}
          >
            <RefreshCw size={16} />
            {accountingLoading ? "Loading..." : "Apply filters"}
          </button>
        </div>

        {accountingError && (
          <div className="platform-owner-finance-error" role="alert">
            {accountingError}
          </div>
        )}
      </section>

      {accountingLoading ? (
        <section className="platform-owner-finance-panel">
          Loading posted accounting records...
        </section>
      ) : accountingReport ? (
        <div className="platform-owner-accounting-reports">
          <p className="platform-owner-finance-muted">
            Reporting period: {accountingReport.start_date || "All time"} to{" "}
            {accountingReport.end_date} · Functional currency:{" "}
            {accountingReport.functional_currency_code}
          </p>

          <section className="platform-owner-finance-panel platform-owner-trial-balance">
            <h3 className="platform-owner-finance-panel-title">Trial Balance</h3>
            <p className="platform-owner-finance-muted">
              Consolidated values are shown in functional currency.
            </p>
            <div className="overflow-x-auto platform-owner-trial-balance-wrap">
              <table className="w-full text-sm platform-owner-trial-balance-table">
                <thead>
                  <tr>
                    <th className="text-left p-2">Code</th>
                    <th className="text-left p-2">Account</th>
                    <th className="text-right p-2">Debit</th>
                    <th className="text-right p-2">Credit</th>
                    <th className="text-right p-2">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleTrialBalanceAccounts.map((row) => (
                    <tr key={row.ledger_account_id}>
                      <td className="p-2">{row.code}</td>
                      <td className="p-2">{row.name}</td>
                      <td className="p-2 text-right">
                        {money(row.functional_debit_minor, accountingReport.functional_currency_code)}
                      </td>
                      <td className="p-2 text-right">
                        {money(row.functional_credit_minor, accountingReport.functional_currency_code)}
                      </td>
                      <td className="p-2 text-right">
                        {money(row.functional_balance_minor, accountingReport.functional_currency_code)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th colSpan={2} className="p-2 text-left">Totals</th>
                    <th className="p-2 text-right">
                      {money(accountingReport.trial_balance?.functional_debit_minor, accountingReport.functional_currency_code)}
                    </th>
                    <th className="p-2 text-right">
                      {money(accountingReport.trial_balance?.functional_credit_minor, accountingReport.functional_currency_code)}
                    </th>
                    <th className="p-2 text-right">
                      {accountingReport.trial_balance?.balanced ? "Balanced" : "Difference"}
                    </th>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div className="platform-owner-pagination">
              <span>
                Showing {trialBalanceAccounts.length === 0 ? 0 : (trialBalancePage - 1) * rowsPerPage + 1}–{Math.min(trialBalancePage * rowsPerPage, trialBalanceAccounts.length)} of {trialBalanceAccounts.length} accounts
              </span>
              <div>
                <button type="button" onClick={() => setTrialBalancePage((page) => Math.max(1, page - 1))} disabled={trialBalancePage === 1}>Previous</button>
                <span>Page {trialBalancePage} of {trialBalancePageCount}</span>
                <button type="button" onClick={() => setTrialBalancePage((page) => Math.min(trialBalancePageCount, page + 1))} disabled={trialBalancePage === trialBalancePageCount}>Next</button>
              </div>
            </div>
          </section>

          <div className="platform-owner-finance-grid two-columns">
            <section className="platform-owner-finance-panel platform-owner-statement-panel">
              <h3 className="platform-owner-finance-panel-title">Income Statement</h3>
              {[
                ["Income", accountingReport.income_statement?.income_minor],
                ["Expenses", accountingReport.income_statement?.expenses_minor],
                ["Net income", accountingReport.income_statement?.net_income_minor],
              ].map(([label, amount]) => (
                <div key={label} className={`platform-owner-income-metric${label === "Net income" ? " is-total" : ""}`}>
                  <span>{label}</span>
                  <strong>{money(amount, accountingReport.functional_currency_code)}</strong>
                </div>
              ))}
            </section>

            <section className="platform-owner-finance-panel platform-owner-statement-panel platform-owner-balance-panel">
              <h3 className="platform-owner-finance-panel-title">Balance Sheet</h3>
              {[
                ["Assets", "assets_minor"],
                ["Liabilities", "liabilities_minor"],
                ["Equity", "equity_minor"],
                ["Retained earnings", "retained_earnings_minor"],
                ["Total equity", "total_equity_minor"],
                ["Liabilities + equity", "liabilities_and_equity_minor"],
              ].map(([label, key]) => (
                <div key={key} className="platform-owner-income-metric">
                  <span>{label}</span>
                  <strong>
                    {money(accountingReport.balance_sheet?.[key], accountingReport.functional_currency_code)}
                  </strong>
                </div>
              ))}
              <div className="platform-owner-balance-status">
                {accountingReport.balance_sheet?.balanced
                  ? "Balance sheet balances"
                  : "Balance sheet is not balanced"}
              </div>
            </section>
          </div>

          <section className="platform-owner-finance-panel">
            <h3 className="platform-owner-finance-panel-title">Cash Flow</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left p-2">Financial account</th>
                    <th className="text-left p-2">Type</th>
                    <th className="text-left p-2">Currency</th>
                    <th className="text-right p-2">Opening</th>
                    <th className="text-right p-2">Inflows</th>
                    <th className="text-right p-2">Outflows</th>
                    <th className="text-right p-2">Closing</th>
                  </tr>
                </thead>
                <tbody>
                  {(accountingReport.cash_flow?.accounts || []).map((row) => (
                    <tr key={row.ledger_account_id}>
                      <td className="p-2">{row.account_name}</td>
                      <td className="p-2">{row.account_type}</td>
                      <td className="p-2">{row.currency_code}</td>
                      <td className="p-2 text-right">{money(row.opening_balance_minor, row.currency_code)}</td>
                      <td className="p-2 text-right">{money(row.inflows_minor, row.currency_code)}</td>
                      <td className="p-2 text-right">{money(row.outflows_minor, row.currency_code)}</td>
                      <td className="p-2 text-right">{money(row.closing_balance_minor, row.currency_code)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="platform-owner-finance-panel">
            <h3 className="platform-owner-finance-panel-title">General Ledger</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left p-2">Date</th>
                    <th className="text-left p-2">Reference</th>
                    <th className="text-left p-2">Account</th>
                    <th className="text-left p-2">Currency</th>
                    <th className="text-right p-2">Debit</th>
                    <th className="text-right p-2">Credit</th>
                    <th className="text-right p-2">Functional debit</th>
                    <th className="text-right p-2">Functional credit</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleGeneralLedgerRows.map((row, index) => (
                    <tr key={`${row.reference}-${row.ledger_account_code}-${index}`}>
                      <td className="p-2">{row.transaction_date?.slice(0, 10)}</td>
                      <td className="p-2">{row.reference}</td>
                      <td className="p-2">
                        {row.ledger_account_code} — {row.ledger_account_name}
                      </td>
                      <td className="p-2">{row.currency_code}</td>
                      <td className="p-2 text-right">{money(row.debit_minor, row.currency_code)}</td>
                      <td className="p-2 text-right">{money(row.credit_minor, row.currency_code)}</td>
                      <td className="p-2 text-right">{money(row.functional_debit_minor, accountingReport.functional_currency_code)}</td>
                      <td className="p-2 text-right">{money(row.functional_credit_minor, accountingReport.functional_currency_code)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {accountingReport.general_ledger?.length === 0 && (
                <p className="platform-owner-finance-muted p-3">
                  No posted journal lines in this reporting period.
                </p>
              )}
            </div>
          </section>
        </div>
      ) : null}

    </div>
  );
}
