import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ProbabilityGauge from '../components/ProbabilityGauge';
import ServerLoader from '../components/ServerLoader';

const ML_URL = import.meta.env.VITE_ML_URL || 'http://localhost:8000';

const emptyForm = { cgpa: '8.2', internships: '2', projects: '4', coding_score: '75' };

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
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function runPrediction() {
    setError('');
    setResult(null);
    if (Object.values(form).some((v) => v === '')) {
      setError('Please fill every field');
      return;
    }
    setLoading(true);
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
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    runPrediction();
  }

  const percent = result ? Math.round(result.placed_probability * 100) : 0;

  return (
    <main className='container'>
      <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: 10 }}>
        Placement <span className='amber-word'>Predictor</span>
      </h1>
      <p className='muted' style={{ maxWidth: '60ch' }}>
        Demo only. The model is trained on made-up data. Never use a model like this
        to make real decisions about people.
      </p>

      <div className='predict-layout'>
        <section className='dark-card'>
          <span className='pill-label'>Profile Metrics</span>
          <form className='form' onSubmit={handleSubmit}>
            <label>
              CGPA (0 to 10)
              <input
                type='number'
                step='0.1'
                name='cgpa'
                value={form.cgpa}
                onChange={handleChange}
                placeholder='e.g. 8.2'
              />
            </label>
            <label>
              Internships (whole number)
              <input
                type='number'
                name='internships'
                value={form.internships}
                onChange={handleChange}
                placeholder='e.g. 2'
              />
            </label>
            <label>
              Projects (whole number)
              <input
                type='number'
                name='projects'
                value={form.projects}
                onChange={handleChange}
                placeholder='e.g. 4'
              />
            </label>
            <label>
              Coding score (0 to 100)
              <input
                type='number'
                name='coding_score'
                value={form.coding_score}
                onChange={handleChange}
                placeholder='e.g. 75'
              />
            </label>

            {error && (
              <div
                role='alert'
                className='error-box'
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
              >
                <span>{error}</span>
                <button type='button' className='btn btn-outline' style={{ padding: '6px 12px', fontSize: '0.82rem' }} onClick={runPrediction}>
                  Retry
                </button>
              </div>
            )}

            <button type='submit' className='btn btn-primary' disabled={loading}>
              {loading ? 'Predicting...' : 'Predict'}
            </button>
          </form>
        </section>

        <section aria-live='polite'>
          {loading && <ServerLoader />}

          {!loading && result && (
            <motion.article
              className='dark-card'
              style={{ textAlign: 'center' }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
            >
              <span className='pill-label'>Prediction Result</span>
              <ProbabilityGauge percent={percent} label={result.label} />
              <p className='muted' style={{ fontSize: '0.85rem', margin: 0 }}>
                Answered by model {result.model_version}
              </p>
            </motion.article>
          )}

          {!loading && !result && (
            <div className='dark-card' style={{ textAlign: 'center' }}>
              <span className='pill-label'>Result Preview</span>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Ready to Predict</h2>
              <p className='muted' style={{ margin: 0 }}>
                Enter your metrics on the left and click Predict to see your placement probability.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
