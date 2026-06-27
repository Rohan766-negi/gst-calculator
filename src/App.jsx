import { useState, useCallback } from 'react'

const GST_RATES = [0, 3, 5, 12, 18, 28]

const formatINR = (num) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num)

export default function App() {
  const [amount, setAmount]         = useState('')
  const [gstRate, setGstRate]       = useState(18)
  const [result, setResult]         = useState(null)
  const [error, setError]           = useState('')
  const [calculated, setCalculated] = useState(false)

  const clearResult = () => {
    if (calculated) { setResult(null); setCalculated(false) }
  }

  const handleAmountChange = (e) => {
    setAmount(e.target.value)
    if (error) setError('')
    clearResult()
  }

  const handleRateChange = (rate) => {
    setGstRate(Number(rate))
    clearResult()
  }

  const validate = useCallback(() => {
    if (!amount || amount.toString().trim() === '') {
      setError('Please enter an amount to calculate GST.')
      return false
    }
    const parsed = parseFloat(amount)
    if (isNaN(parsed) || parsed < 0) {
      setError('Please enter a valid positive number.')
      return false
    }
    if (parsed === 0) {
      setError('Amount must be greater than zero.')
      return false
    }
    setError('')
    return true
  }, [amount])

  const handleCalculate = () => {
    if (!validate()) return
    const base   = parseFloat(amount)
    const gstAmt = (base * gstRate) / 100
    const total  = base + gstAmt
    setResult({ base, gstAmt, total, gstRate })
    setCalculated(true)
  }

  const handleReset = () => {
    setAmount('')
    setGstRate(18)
    setResult(null)
    setError('')
    setCalculated(false)
  }

  return (
    <div className="app-wrapper">
      <div className="main-container">

        {/* ── Page Header ── */}
        <header className="page-header">
          <span className="page-eyebrow">India · GST Framework</span>
          <h1>GST Calculator</h1>
          <p>Calculate Goods &amp; Services Tax and total payable amount instantly</p>
        </header>

        {/* ── Calculator Card ── */}
        <div className="calc-card">
          <div className="card-body">
            <div className="section-label">Enter Details</div>

            {/* Amount */}
            <div className="form-group">
              <label className="form-label" htmlFor="amount-input">
                Base Amount (Pre-Tax)<span className="required-star">*</span>
              </label>
              <div className="input-wrapper">
                <span className="input-prefix">₹</span>
                <input
                  id="amount-input"
                  type="number"
                  className={`form-input${error ? ' error' : ''}`}
                  placeholder="e.g. 25,000"
                  value={amount}
                  onChange={handleAmountChange}
                  onKeyDown={(e) => e.key === 'Enter' && handleCalculate()}
                  min="0"
                  step="any"
                  autoComplete="off"
                  aria-describedby={error ? 'amount-error' : 'amount-helper'}
                  aria-required="true"
                  aria-invalid={!!error}
                />
              </div>
              {!error && (
                <p id="amount-helper" className="form-helper">
                  Enter the net amount before GST is applied.
                </p>
              )}
              {error && (
                <div id="amount-error" className="error-msg" role="alert" aria-live="assertive">
                  <span className="error-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </span>
                  {error}
                </div>
              )}
            </div>

            {/* GST Rate */}
            <div className="form-group">
              <label className="form-label" htmlFor="gst-select">
                GST Rate<span className="required-star">*</span>
              </label>
              <select
                id="gst-select"
                className="form-select"
                value={gstRate}
                onChange={(e) => handleRateChange(e.target.value)}
                aria-label="Select GST Rate"
              >
                {GST_RATES.map((rate) => (
                  <option key={rate} value={rate}>
                    {rate}%{'  —  '}
                    {rate === 0  ? 'Exempt'
                    : rate === 3  ? 'Gold, Gems & Jewellery'
                    : rate === 5  ? 'Essential Goods'
                    : rate === 12 ? 'Standard'
                    : rate === 18 ? 'Standard (Most Common)'
                    :               'Luxury Goods'}
                  </option>
                ))}
              </select>

              <p className="pills-label">Quick Select</p>
              <div className="gst-pills" role="group" aria-label="Quick select GST rate">
                {GST_RATES.map((rate) => (
                  <button
                    key={rate}
                    className={`gst-pill${gstRate === rate ? ' active' : ''}`}
                    onClick={() => handleRateChange(rate)}
                    aria-pressed={gstRate === rate}
                    type="button"
                  >
                    {rate}%
                  </button>
                ))}
              </div>
            </div>

            <div className="divider" />

            {/* Buttons */}
            <div className="btn-row">
              <button
                id="calculate-btn"
                className="btn btn-primary"
                onClick={handleCalculate}
                type="button"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <line x1="8" y1="10" x2="16" y2="10" />
                  <line x1="8" y1="14" x2="14" y2="14" />
                  <line x1="8" y1="6"  x2="16" y2="6"  />
                </svg>
                Calculate GST
              </button>
              <button
                id="reset-btn"
                className="btn btn-ghost"
                onClick={handleReset}
                type="button"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="1 4 1 10 7 10" />
                  <path d="M3.51 15a9 9 0 1 0 .49-3.95" />
                </svg>
                Reset
              </button>
            </div>

            {/* ── Results ── */}
            {result && (
              <div className="result-section" role="region" aria-label="Calculation Results">
                <div className="divider" />
                <div className="result-title">Calculation Summary</div>

                <div className="result-rows">
                  {/* Base */}
                  <div className="result-row">
                    <span className="row-label">
                      <span className="row-dot dot-base" />
                      Base Amount
                    </span>
                    <span className="row-value">{formatINR(result.base)}</span>
                  </div>

                  {/* GST */}
                  <div className="result-row">
                    <span className="row-label">
                      <span className="row-dot dot-gst" />
                      GST Amount
                      <span className="gst-rate-tag">@ {result.gstRate}%</span>
                    </span>
                    <span className="row-value gst">{formatINR(result.gstAmt)}</span>
                  </div>

                  {/* Total */}
                  <div className="result-row result-total">
                    <span className="row-label">
                      <span className="row-dot" />
                      Total Payable
                    </span>
                    <span className="row-value">{formatINR(result.total)}</span>
                  </div>
                </div>

                <div className="success-notice" role="status">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Calculation complete — all values are in INR for FY&nbsp;2025–26.
                </div>
              </div>
            )}

          </div>
        </div>

        {/* ── Footer ── */}
        <footer className="footer">
          <div className="footer-dev">
            <span className="dev-label">Developed by</span>
            <strong>Rohan Singh Negi</strong>
            <a href="mailto:negirohan544@gmail.com">negirohan544@gmail.com</a>
          </div>

          <a
            id="digital-heroes-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="dh-btn"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            Built for Digital Heroes
          </a>
        </footer>

      </div>
    </div>
  )
}
