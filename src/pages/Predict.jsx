import { useState } from 'react';
import { Sparkles, Clock, AlertCircle, ShieldAlert, CheckCircle2, TrendingUp } from 'lucide-react';

const ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';

const emptyForm = { cgpa: '8.2', internships: '2', projects: '4', coding_score: '75' };

const presets = [
  { label: 'Top Candidate', values: { cgpa: '9.3', internships: '3', projects: '6', coding_score: '92' } },
  { label: 'Average Student', values: { cgpa: '7.5', internships: '1', projects: '3', coding_score: '65' } },
  { label: 'Beginner', values: { cgpa: '6.2', internships: '0', projects: '1', coding_score: '40' } },
];

// FastAPI sends validation errors as { detail: [ { loc: ['body', 'cgpa'], msg: '...' } ] }
function readError(data) {
  if (Array.isArray(data.detail)) {
    return data.detail
      .map((d) => `${d.loc[d.loc.length - 1]}: ${d.msg}`)
      .join(' | ');
  }
  return data.detail || 'Something went wrong';
}

export default function Predict() {
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    if (Object.values(form).some((v) => v === '')) {
      setError('Please fill every field');
      return;
    }
    setLoading(true);
    const slowTimer = setTimeout(() => setSlow(true), 4000);
    try {
      const res = await fetch(`${ML_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cgpa: Number(form.cgpa),
          internships: Number(form.internships),
          projects: Number(form.projects),
          coding_score: Number(form.coding_score),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(readError(data));
      setResult(data);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Could not reach the ML service. Is it running on ' + ML_URL + '?'
          : err.message
      );
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
      setLoading(false);
    }
  }

  const percent = result ? Math.round(result.placed_probability * 100) : 0;
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <main className='container fade-in'>
      <div className='predict-header'>
        <h1>Placement Predictor</h1>
        <p className='muted'>
          Interactive ML scoring studio powered by FastAPI and scikit-learn
        </p>
      </div>

      <div className='predict-layout'>
        <section className='panel'>
          <div className='preset-pills'>
            {presets.map((p) => (
              <button
                key={p.label}
                type='button'
                className='preset-pill'
                onClick={() => setForm(p.values)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <form className='slider-group' onSubmit={handleSubmit}>
            <div className='slider-field'>
              <div className='slider-header'>
                <label htmlFor='cgpa-input'>CGPA (0 to 10)</label>
                <input
                  id='cgpa-input'
                  className='slider-number'
                  type='number'
                  step='0.1'
                  name='cgpa'
                  value={form.cgpa}
                  onChange={handleChange}
                />
              </div>
              <input
                className='range-slider'
                type='range'
                min='0'
                max='10'
                step='0.1'
                name='cgpa'
                value={form.cgpa || 0}
                onChange={handleChange}
                aria-label='CGPA slider'
              />
            </div>

            <div className='slider-field'>
              <div className='slider-header'>
                <label htmlFor='internships-input'>Internships (0 to 10)</label>
                <input
                  id='internships-input'
                  className='slider-number'
                  type='number'
                  name='internships'
                  value={form.internships}
                  onChange={handleChange}
                />
              </div>
              <input
                className='range-slider'
                type='range'
                min='0'
                max='10'
                step='1'
                name='internships'
                value={form.internships || 0}
                onChange={handleChange}
                aria-label='Internships slider'
              />
            </div>

            <div className='slider-field'>
              <div className='slider-header'>
                <label htmlFor='projects-input'>Projects (0 to 20)</label>
                <input
                  id='projects-input'
                  className='slider-number'
                  type='number'
                  name='projects'
                  value={form.projects}
                  onChange={handleChange}
                />
              </div>
              <input
                className='range-slider'
                type='range'
                min='0'
                max='20'
                step='1'
                name='projects'
                value={form.projects || 0}
                onChange={handleChange}
                aria-label='Projects slider'
              />
            </div>

            <div className='slider-field'>
              <div className='slider-header'>
                <label htmlFor='coding-input'>Coding Score (0 to 100)</label>
                <input
                  id='coding-input'
                  className='slider-number'
                  type='number'
                  name='coding_score'
                  value={form.coding_score}
                  onChange={handleChange}
                />
              </div>
              <input
                className='range-slider'
                type='range'
                min='0'
                max='100'
                step='1'
                name='coding_score'
                value={form.coding_score || 0}
                onChange={handleChange}
                aria-label='Coding score slider'
              />
            </div>

            <button type='submit' className='btn btn-primary btn-full' disabled={loading}>
              <Sparkles size={16} />
              {loading ? 'Predicting...' : 'Run Prediction'}
            </button>
          </form>

          {loading && slow && (
            <div className='cold-start-banner'>
              <Clock size={16} />
              <span>Waking up the server (free hosting sleeps when idle). This can take up to a minute...</span>
            </div>
          )}

          {error && (
            <div role='alert' className='error-banner' style={{ marginTop: 14 }}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
        </section>

        <section className='panel gauge-panel'>
          <div className='gauge-wrap'>
            <svg className='gauge-svg' width='176' height='176' viewBox='0 0 176 176'>
              <circle className='gauge-track' cx='88' cy='88' r={radius} />
              <circle
                className='gauge-progress'
                cx='88'
                cy='88'
                r={radius}
                strokeDasharray={circumference}
                strokeDashoffset={result ? dashOffset : circumference}
                style={{
                  stroke: result
                    ? percent >= 50
                      ? 'var(--emerald)'
                      : 'var(--amber)'
                    : 'var(--border)',
                }}
              />
            </svg>
            <div className='gauge-center'>
              <span className='gauge-value'>{result ? `${percent}%` : '--'}</span>
              <span className='gauge-sub'>Placement Score</span>
            </div>
          </div>

          {result ? (
            <>
              <span className={`status-pill ${percent >= 50 ? 'likely' : 'unlikely'}`}>
                {percent >= 50 ? <CheckCircle2 size={15} /> : <TrendingUp size={15} />}
                {percent >= 50 ? 'High Placement Chance' : 'Needs Strengthening'}
              </span>
              <span className='model-mono-badge'>Model: {result.model_version}</span>
            </>
          ) : (
            <p className='muted'>Adjust the sliders or choose a preset, then click Run Prediction.</p>
          )}

          <div className='ai-disclaimer'>
            <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Responsible AI:</strong> Demo only. The model is trained on made-up data.
              Never use a model like this to make real decisions about people.
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
