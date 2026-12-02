/**
 * Sovereign First-Party Web Inbox Client (Zero Third-Party Form Relays / Zero External CDNs)
 * Submits structured web forms directly to FES HealthTech's hardened Cloud Function
 * with Firebase App Check (reCAPTCHA Enterprise) attestation and graceful timeout handling.
 */
(function (global) {
  'use strict';

  const SUBMIT_ENDPOINT = 'https://us-central1-ai-apps-central.cloudfunctions.net/submitWebInquiry';
  const loadedAtMs = Date.now();

  async function fetchAppCheckTokenWithTimeout(timeoutMs) {
    if (typeof global.getAppCheckToken !== 'function') {
      return '';
    }
    try {
      const tokenPromise = Promise.resolve(global.getAppCheckToken(false)).catch(() => '');
      const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve(''), timeoutMs));
      const token = await Promise.race([tokenPromise, timeoutPromise]);
      return typeof token === 'string' ? token.trim() : '';
    } catch (_) {
      return '';
    }
  }

  function readHoneypotValue(formEl) {
    try {
      const scope = formEl || document;
      const hp = scope.querySelector('input[name="websiteUrl"]');
      return hp && typeof hp.value === 'string' ? hp.value : '';
    } catch (_) {
      return '';
    }
  }

  async function submit(payload, opts) {
    const options = opts || {};
    const isArabic = payload && payload.locale === 'ar';
    const appCheckToken = await fetchAppCheckTokenWithTimeout(3500);

    const bodyPayload = Object.assign({}, payload, {
      sourcePath: window.location ? window.location.pathname : '/',
      fillDurationMs: Math.max(0, Date.now() - loadedAtMs),
      websiteUrl: readHoneypotValue(options.formEl),
    });

    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (appCheckToken) {
      headers['X-Firebase-AppCheck'] = appCheckToken;
    }

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 16000) : null;

    try {
      const response = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers,
        body: JSON.stringify(bodyPayload),
        credentials: 'omit',
        signal: controller ? controller.signal : undefined,
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_) {
        data = {};
      }

      if (!response.ok || !data.success) {
        const err = new Error(
          data.message ||
            (response.status === 429
              ? isArabic
                ? 'تم تجاوز الحد المسموح مؤقتاً. يرجى المحاولة لاحقاً أو مراسلتنا عبر البريد الرسمي.'
                : 'Too many submissions recently. Please try again later or email us directly.'
              : isArabic
                ? 'تعذر إرسال الطلب حالياً. يرجى المحاولة مجدداً أو التواصل عبر البريد الرسمي.'
                : 'Unable to submit right now. Please try again or email us directly.')
        );
        err.code = data.error || ('HTTP_' + response.status);
        err.status = response.status;
        err.field = data.field || null;
        throw err;
      }

      return {
        success: true,
        ticketId: typeof data.ticketId === 'string' ? data.ticketId : '',
        receivedAt: typeof data.receivedAt === 'string' ? data.receivedAt : '',
      };
    } catch (err) {
      if (err && err.name === 'AbortError') {
        const timeoutErr = new Error(
          isArabic
            ? 'انتهت مهلة الاتصال بالخادم. يرجى التحقق من الإنترنت أو استخدام البريد المباشر.'
            : 'Request timed out. Please check your connection or use direct email.'
        );
        timeoutErr.code = 'TIMEOUT';
        throw timeoutErr;
      }
      throw err;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function renderTicketBadge(containerEl, ticketId, isArabic) {
    if (!containerEl || !ticketId) return;
    let badge = containerEl.querySelector('.m-ticket-ref-pill');
    if (!badge) {
      badge = document.createElement('div');
      badge.className = 'm-ticket-ref-pill';
      badge.style.cssText =
        'display:inline-flex;align-items:center;gap:8px;margin:12px auto 6px;padding:8px 16px;' +
        'border-radius:10px;background:rgba(13,148,136,0.1);border:1px solid rgba(13,148,136,0.35);' +
        'color:#0f766e;font-weight:700;font-size:0.9rem;direction:ltr;';
      const titleEl = containerEl.querySelector('h2, h3, h4');
      if (titleEl && titleEl.parentNode) {
        titleEl.insertAdjacentElement('afterend', badge);
      } else {
        containerEl.prepend(badge);
      }
    }
    badge.textContent = (isArabic ? '🎫 رقم التذكرة المرجعي: ' : '🎫 Reference Ticket: ') + ticketId;
  }

  global.MurshidWebInbox = {
    endpoint: SUBMIT_ENDPOINT,
    submit,
    renderTicketBadge,
  };
})(window);
