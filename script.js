(function () {
  'use strict';

  // ─── Supabase config ──────────────────────────────────────────────────────
  // Values are loaded from config.js (gitignored) via window.ENV
  var ENV = window.ENV || {};
  const SUPABASE_URL  = ENV.SUPABASE_URL  || '';
  const SUPABASE_KEY  = ENV.SUPABASE_KEY  || '';

  // ─── Constants ────────────────────────────────────────────────────────────
  const STORAGE_KEY = 'ak_portfolio_unlocked'; // localStorage flag

  // ─── Footer year ─────────────────────────────────────────────────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ─── Supabase client ──────────────────────────────────────────────────────
  let db = null;
  try {
    // supabase global is provided by the CDN script loaded before this file
    db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  } catch (_) {
    // Supabase unavailable — gate still works, email just won't be saved
  }

  // ─── Elements ─────────────────────────────────────────────────────────────
  const gate     = document.getElementById('pageGate');
  const form     = document.getElementById('pgForm');
  const input    = document.getElementById('pgEmail');
  const error    = document.getElementById('pgError');
  const submitBtn = document.getElementById('pgSubmit');
  const btnLabel = document.getElementById('pgBtnLabel');

  // ─── Returning visitor: skip gate immediately ─────────────────────────────
  if (localStorage.getItem(STORAGE_KEY)) {
    revealInstant();
    return; // nothing else to wire up
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function revealInstant() {
    // For returning visitors — no animation, just show immediately
    if (gate) gate.remove();
    document.body.classList.remove('portfolio-hidden');
  }

  function revealPortfolio() {
    // Animated reveal: gate fades out, portfolio fades in
    gate.classList.add('pg-gate--exit');
    document.body.classList.remove('portfolio-hidden');
    document.body.classList.add('portfolio-reveal');

    // Clean up gate from DOM after transition completes
    setTimeout(function () {
      gate.remove();
      document.body.classList.remove('portfolio-reveal');
    }, 700);
  }

  function saveEmail(email) {
    // Fire-and-forget — never blocks the user flow
    if (!db) return;
    db.from('subscribers')
      .insert([{ email: email }])
      .then(function (res) {
        if (res.error && res.error.code !== '23505') {
          // 23505 = unique_violation (duplicate email) — treat as success
          console.warn('Supabase:', res.error.message);
        }
      })
      .catch(function () {
        // Network failure — silently ignore, user still gets through
      });
  }

  // ─── Form submission ──────────────────────────────────────────────────────
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var val = input.value.trim();

    if (!isValidEmail(val)) {
      error.hidden = false;
      input.classList.add('pg-input--error');
      input.focus();
      return;
    }

    // Clear any error state
    error.hidden = true;
    input.classList.remove('pg-input--error');

    // Lock the form while transitioning
    submitBtn.disabled = true;
    input.disabled = true;
    btnLabel.textContent = 'Welcome!';
    submitBtn.classList.add('pg-btn--success');

    // Save email (non-blocking)
    saveEmail(val);

    // Mark as unlocked so returning visitors skip the gate
    localStorage.setItem(STORAGE_KEY, '1');

    // Brief welcome pause, then reveal portfolio
    setTimeout(revealPortfolio, 750);
  });

  // ─── Clear error on input ─────────────────────────────────────────────────
  input.addEventListener('input', function () {
    if (!error.hidden) {
      error.hidden = true;
      input.classList.remove('pg-input--error');
    }
  });

}());
