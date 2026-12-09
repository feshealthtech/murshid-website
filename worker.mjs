const SSR_BIO_META_ENDPOINT =
  'https://us-central1-ai-apps-central.cloudfunctions.net/serveSpecialistBioMeta';
const SPECIALISTS_SITEMAP_ENDPOINT =
  'https://us-central1-ai-apps-central.cloudfunctions.net/serveSpecialistsSitemap';
const DIRECTORY_MANIFEST_ENDPOINT =
  'https://us-central1-ai-apps-central.cloudfunctions.net/getPublicDirectoryManifest';
const DIRECTORY_SHARD_ENDPOINT =
  'https://us-central1-ai-apps-central.cloudfunctions.net/getPublicDirectoryShard';
const SPECIALIST_SITE_API_ENDPOINT =
  'https://us-central1-ai-apps-central.cloudfunctions.net/getSpecialistSite';
const DIRECTORY_EVENT_ENDPOINT =
  'https://us-central1-ai-apps-central.cloudfunctions.net/recordPublicDirectoryEvent';
const VALID_SLUG_REGEX = /^[a-z0-9_]{5,30}$/;

const COMPANION_CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const ERROR_CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  "style-src 'unsafe-inline'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

function buildCompanionNoCacheHeaders(baseHeaders) {
  const headers = new Headers(baseHeaders);
  headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  headers.set('Pragma', 'no-cache');
  headers.set('Expires', '0');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'no-referrer');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('Content-Security-Policy', COMPANION_CONTENT_SECURITY_POLICY);
  return headers;
}

const VERIFY_CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://www.gstatic.com https://www.google.com https://recaptcha.net https://www.recaptcha.net",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' https://www.gstatic.com",
  "font-src 'self'",
  "img-src 'self' data: https://www.gstatic.com",
  "frame-src https://www.google.com https://recaptcha.net https://www.recaptcha.net",
  "connect-src 'self' https://us-central1-ai-apps-central.cloudfunctions.net https://firebaseappcheck.googleapis.com https://content-firebaseappcheck.googleapis.com https://firebaseinstallations.googleapis.com https://www.google.com https://www.gstatic.com https://recaptcha.net https://www.recaptcha.net",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

function buildVerifyNoCacheHeaders(baseHeaders) {
  const headers = new Headers(baseHeaders);
  headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  headers.set('Pragma', 'no-cache');
  headers.set('Expires', '0');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'no-referrer');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Content-Security-Policy', VERIFY_CONTENT_SECURITY_POLICY);
  return headers;
}

const BIO_CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.gstatic.com https://www.google.com https://recaptcha.net https://www.recaptcha.net",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' https://www.gstatic.com",
  "font-src 'self' data:",
  "img-src 'self' data: https:",
  "frame-src https://www.google.com https://recaptcha.net https://www.recaptcha.net",
  "connect-src 'self' https://us-central1-ai-apps-central.cloudfunctions.net https://firebaseappcheck.googleapis.com https://content-firebaseappcheck.googleapis.com https://firebaseinstallations.googleapis.com https://www.google.com https://www.gstatic.com https://recaptcha.net https://www.recaptcha.net",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

function applyBioSecurityHeaders(baseHeaders) {
  const headers = new Headers(baseHeaders);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Content-Security-Policy', BIO_CONTENT_SECURITY_POLICY);
  return headers;
}

function methodNotAllowedResponse() {
  return new Response('Method Not Allowed', {
    status: 405,
    headers: {
      Allow: 'GET, HEAD',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      'Content-Security-Policy': ERROR_CONTENT_SECURITY_POLICY,
    },
  });
}

function invalidBioNotFoundResponse() {
  return new Response(
    '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>الموقع غير موجود — مرشد</title><meta name="robots" content="noindex, nofollow"></head><body><h1>الموقع غير موجود</h1><p>الرابط المطلوب غير صحيح.</p></body></html>',
    {
      status: 404,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        'X-Robots-Tag': 'noindex, nofollow',
        'Content-Security-Policy': ERROR_CONTENT_SECURITY_POLICY,
      },
    }
  );
}

async function fetchStaticHtmlAsset(env, origin, canonicalAssetPath, request) {
  const safeMethod = request.method === 'HEAD' ? 'HEAD' : 'GET';
  let targetUrl = new URL(canonicalAssetPath, origin).toString();

  let response = await env.ASSETS.fetch(
    new Request(targetUrl, {
      method: safeMethod,
      headers: request.headers,
    })
  );

  // Guard against any 30x auto-trailing-slash canonicalization redirect from ASSETS
  if (response.status >= 300 && response.status < 400) {
    const location = response.headers.get('location');
    if (location) {
      targetUrl = new URL(location, origin).toString();
      response = await env.ASSETS.fetch(
        new Request(targetUrl, {
          method: safeMethod,
          headers: request.headers,
        })
      );
    }
  }
  return response;
}

const GEO_ALLOWED_ORIGINS = new Set([
  'https://murshid.feshealthtech.com',
  'https://form.murshid.feshealthtech.com',
  'https://feshealthtech.com',
]);

const VALID_CONTINENTS = new Set(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA']);

function sanitizeGeoText(raw, maxLen = 80) {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/[\u0000-\u001F\u007F<>]/g, '').slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

function buildEdgeGeoResponse(request) {
  const cf = (request && typeof request.cf === 'object' && request.cf) ? request.cf : {};
  const rawCountry = String(
    cf.country || request.headers.get('cf-ipcountry') || ''
  )
    .trim()
    .toUpperCase();
  const isTorOrProxy = rawCountry === 'T1';
  const isValidCountry =
    /^[A-Z]{2}$/.test(rawCountry) && rawCountry !== 'XX' && rawCountry !== 'T1';
  const countryCode = isValidCountry ? rawCountry : null;

  const rawContinent = String(cf.continent || '').trim().toUpperCase();
  const continentCode = VALID_CONTINENTS.has(rawContinent) ? rawContinent : null;

  const payload = {
    ok: countryCode !== null,
    countryCode,
    city: isValidCountry ? sanitizeGeoText(cf.city, 80) : null,
    region: isValidCountry ? sanitizeGeoText(cf.region, 80) : null,
    regionCode: isValidCountry ? sanitizeGeoText(cf.regionCode, 20) : null,
    continentCode,
    timezone: sanitizeGeoText(cf.timezone, 64),
    isTorOrProxy,
    source: 'cloudflare_edge',
  };

  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    Pragma: 'no-cache',
    Expires: '0',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'X-Robots-Tag': 'noindex, nofollow',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    Vary: 'Origin',
  };

  const origin = request.headers.get('origin');
  if (origin && GEO_ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }

  return new Response(request.method === 'HEAD' ? null : JSON.stringify(payload), {
    status: 200,
    headers,
  });
}

function isOfficialDirectoryOrigin(request) {
  const candidates = [
    request.headers.get('origin'),
    request.headers.get('referer'),
  ].filter(Boolean);
  for (const raw of candidates) {
    try {
      const parsed = new URL(raw);
      if (GEO_ALLOWED_ORIGINS.has(parsed.origin)) return true;
    } catch (_) {}
  }
  return false;
}

function buildDirectoryJsonHeaders(request, cacheControl, baseHeaders = null) {
  const headers = baseHeaders ? new Headers(baseHeaders) : new Headers();
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', cacheControl);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'no-referrer');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
  headers.set('Vary', 'Origin');

  const origin = request.headers.get('origin');
  if (origin && GEO_ALLOWED_ORIGINS.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
  }
  return headers;
}

function hasValidBearerJwt(request) {
  const auth = (request.headers.get('authorization') || '').trim();
  return /^Bearer\s+[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}$/i.test(auth);
}

function buildDirectoryForwardHeaders(request, url) {
  const forwardHeaders = new Headers();
  const appCheck = request.headers.get('x-firebase-appcheck');
  const authorization = request.headers.get('authorization');
  const clientIp = request.headers.get('cf-connecting-ip');
  const userAgent = request.headers.get('user-agent');
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const contentType = request.headers.get('content-type');

  if (appCheck) forwardHeaders.set('x-firebase-appcheck', appCheck);
  if (authorization) forwardHeaders.set('Authorization', authorization);
  if (clientIp) {
    forwardHeaders.set('cf-connecting-ip', clientIp);
    forwardHeaders.set('X-Forwarded-For', clientIp);
  }
  if (userAgent) forwardHeaders.set('User-Agent', userAgent);
  if (origin) forwardHeaders.set('Origin', origin);
  if (referer) forwardHeaders.set('Referer', referer);
  if (contentType) forwardHeaders.set('Content-Type', contentType);
  forwardHeaders.set('X-Forwarded-Host', url.host);
  return forwardHeaders;
}

async function tryMatchEdgeCache(cacheKeyUrl) {
  try {
    if (typeof caches !== 'undefined' && caches && caches.default) {
      return await caches.default.match(new Request(cacheKeyUrl, { method: 'GET' }));
    }
  } catch (_) {}
  return null;
}

async function tryPutEdgeCache(cacheKeyUrl, response) {
  try {
    if (typeof caches !== 'undefined' && caches && caches.default) {
      await caches.default.put(new Request(cacheKeyUrl, { method: 'GET' }), response.clone());
    }
  } catch (_) {}
}

function isCacheControlUncacheable(rawCacheControl) {
  const cc = (rawCacheControl || '').toLowerCase();
  if (!cc) return false;
  if (cc.includes('no-cache') || cc.includes('no-store') || cc.includes('private')) {
    return true;
  }
  const sMaxAge = cc.match(/(?:^|[,\s])s-maxage\s*=\s*(\d+)/);
  const maxAge = cc.match(/(?:^|[,\s])max-age\s*=\s*(\d+)/);
  if ((sMaxAge && Number.parseInt(sMaxAge[1], 10) === 0) || (maxAge && Number.parseInt(maxAge[1], 10) === 0)) {
    return true;
  }
  return false;
}

export async function handleWorkerRequest(request, env, fetchImpl = fetch) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const isReadMethod = request.method === 'GET' || request.method === 'HEAD';

  // 0. Sovereign Edge GeoIP Endpoint (/api/geo) — Zero external APIs, Zero raw IP exposure
  if (pathname === '/api/geo' || pathname === '/api/geo/') {
    if (!isReadMethod) return methodNotAllowedResponse();
    return buildEdgeGeoResponse(request);
  }

  // 0b. Global Specialists Directory Edge Routes (/api/directory/*)
  if (pathname === '/api/directory/manifest' || pathname === '/api/directory/manifest/') {
    if (!isReadMethod) return methodNotAllowedResponse();
    const cacheKey = `${url.origin}/api/directory/manifest`;
    if (request.method === 'GET') {
      const cached = await tryMatchEdgeCache(cacheKey);
      if (cached) return cached;
    }
    try {
      const upstream = await fetchImpl(DIRECTORY_MANIFEST_ENDPOINT, {
        method: request.method,
        headers: buildDirectoryForwardHeaders(request, url),
      });
      const cacheHeader =
        upstream.status === 200 && !isCacheControlUncacheable(upstream.headers.get('cache-control'))
          ? 'public, max-age=60, s-maxage=300, stale-while-revalidate=600'
          : 'no-cache, no-store, must-revalidate';
      const outRes = new Response(request.method === 'HEAD' ? null : upstream.body, {
        status: upstream.status,
        headers: buildDirectoryJsonHeaders(request, cacheHeader, upstream.headers),
      });
      if (request.method === 'GET' && upstream.status === 200 && !isCacheControlUncacheable(cacheHeader)) {
        await tryPutEdgeCache(cacheKey, outRes);
      }
      return outRes;
    } catch (_) {
      return new Response(JSON.stringify({ ok: false, error: 'DIRECTORY_UPSTREAM_UNAVAILABLE' }), {
        status: 502,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }
  }

  if (pathname === '/api/directory/index' || pathname === '/api/directory/index/') {
    if (!isReadMethod) return methodNotAllowedResponse();
    const country = (url.searchParams.get('country') || '').trim().toUpperCase();
    const vParam = (url.searchParams.get('v') || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 32);
    if (country !== 'GLOBAL_ONLINE' && !/^[A-Z]{2}$/.test(country)) {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_SHARD_KEY' }), {
        status: 400,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }

    const cacheKey = `${url.origin}/api/directory/index?country=${country}${vParam ? `&v=${vParam}` : ''}`;
    if (request.method === 'GET') {
      const cached = await tryMatchEdgeCache(cacheKey);
      if (cached) return cached;
    }

    try {
      const upstreamUrl = new URL(DIRECTORY_SHARD_ENDPOINT);
      upstreamUrl.searchParams.set('country', country);
      if (vParam) upstreamUrl.searchParams.set('v', vParam);

      const upstream = await fetchImpl(upstreamUrl.toString(), {
        method: request.method,
        headers: buildDirectoryForwardHeaders(request, url),
      });
      const upstreamCc = upstream.headers.get('cache-control') || '';
      const cacheHeader =
        upstream.status === 200 && !isCacheControlUncacheable(upstreamCc)
          ? upstreamCc || 'public, max-age=300, s-maxage=86400, stale-while-revalidate=604800'
          : 'no-cache, no-store, must-revalidate';
      const outRes = new Response(request.method === 'HEAD' ? null : upstream.body, {
        status: upstream.status,
        headers: buildDirectoryJsonHeaders(request, cacheHeader, upstream.headers),
      });
      if (request.method === 'GET' && upstream.status === 200 && !isCacheControlUncacheable(cacheHeader)) {
        await tryPutEdgeCache(cacheKey, outRes);
      }
      return outRes;
    } catch (_) {
      return new Response(JSON.stringify({ ok: false, error: 'DIRECTORY_UPSTREAM_UNAVAILABLE' }), {
        status: 502,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }
  }

  if (pathname.startsWith('/api/directory/profile/')) {
    if (!isReadMethod) return methodNotAllowedResponse();
    const segments = pathname.split('/').filter(Boolean); // ['api','directory','profile','<slug>']
    if (segments.length !== 4) {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_SLUG_FORMAT' }), {
        status: 404,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }
    let slug = '';
    try {
      slug = decodeURIComponent(segments[3]).trim().toLowerCase();
    } catch (_) {
      slug = '';
    }
    if (!slug || (slug !== 'showcase' && !VALID_SLUG_REGEX.test(slug))) {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_SLUG_FORMAT' }), {
        status: 404,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }

    const hasAppCheck = Boolean(request.headers.get('x-firebase-appcheck'));
    const isOfficialOrigin = isOfficialDirectoryOrigin(request);
    const hasBearerAuth = hasValidBearerJwt(request);
    if (!hasAppCheck && !isOfficialOrigin && !hasBearerAuth) {
      return new Response(JSON.stringify({ ok: false, error: 'UNAUTHORIZED_APP_CHECK_REQUIRED' }), {
        status: 401,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }

    // Only requests with App Check or an official web origin may serve from/write to public Edge Cache.
    // Authenticated Bearer-only fallback requests MUST hit upstream getSpecialistSite so Firebase Auth
    // ID token signature and live configs/companion_security policy (MONITOR/ENFORCE/reviewerEmails)
    // are cryptographically verified on every request.
    const canUseEdgeCache = hasAppCheck || isOfficialOrigin;
    const vParam = (url.searchParams.get('v') || '').replace(/[^0-9A-Za-z_-]/g, '').slice(0, 32);
    const cacheKey = `${url.origin}/api/directory/profile/${slug}${vParam ? `?v=${vParam}` : ''}`;
    if (request.method === 'GET' && canUseEdgeCache) {
      const cached = await tryMatchEdgeCache(cacheKey);
      if (cached) return cached;
    }

    try {
      const upstreamUrl = new URL(SPECIALIST_SITE_API_ENDPOINT);
      upstreamUrl.searchParams.set('slug', slug);
      const upstream = await fetchImpl(upstreamUrl.toString(), {
        method: request.method,
        headers: buildDirectoryForwardHeaders(request, url),
      });

      const upstreamCc = upstream.headers.get('cache-control') || '';
      const rawBody = request.method === 'HEAD' ? null : await upstream.text();
      let isSensitiveState = false;
      if (rawBody && upstream.status === 200) {
        try {
          const parsed = JSON.parse(rawBody);
          isSensitiveState = Boolean(
            parsed?.isSuspended || parsed?.isStopped || parsed?.isMaintenance || parsed?.isExpired
          );
        } catch (_) {}
      }

      const canCache =
        canUseEdgeCache &&
        request.method === 'GET' &&
        upstream.status === 200 &&
        !isSensitiveState &&
        !isCacheControlUncacheable(upstreamCc);
      const outCc = canCache
        ? upstreamCc || 'public, max-age=60, s-maxage=300, stale-while-revalidate=600'
        : 'no-cache, no-store, must-revalidate';

      const outRes = new Response(rawBody, {
        status: upstream.status,
        headers: buildDirectoryJsonHeaders(request, outCc, upstream.headers),
      });
      if (canCache) {
        await tryPutEdgeCache(cacheKey, outRes);
      }
      return outRes;
    } catch (_) {
      return new Response(JSON.stringify({ ok: false, error: 'DIRECTORY_UPSTREAM_UNAVAILABLE' }), {
        status: 502,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }
  }

  if (pathname === '/api/directory/event' || pathname === '/api/directory/event/') {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: {
          Allow: 'POST, OPTIONS',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }
    try {
      const bodyText = await request.text();
      const upstream = await fetchImpl(DIRECTORY_EVENT_ENDPOINT, {
        method: 'POST',
        headers: buildDirectoryForwardHeaders(request, url),
        body: bodyText,
      });
      return new Response(upstream.body, {
        status: upstream.status,
        headers: buildDirectoryJsonHeaders(request, 'no-store, no-cache, must-revalidate', upstream.headers),
      });
    } catch (_) {
      return new Response(JSON.stringify({ ok: false, error: 'DIRECTORY_UPSTREAM_UNAVAILABLE' }), {
        status: 502,
        headers: buildDirectoryJsonHeaders(request, 'no-store'),
      });
    }
  }

  // 1. Companion App Link fallback (/companion/link*, /ar/companion/link*)
  const isCompanionLinkRoute =
    pathname === '/companion/link' ||
    pathname.startsWith('/companion/link/') ||
    pathname === '/ar/companion/link' ||
    pathname.startsWith('/ar/companion/link/');

  if (isCompanionLinkRoute) {
    if (!isReadMethod) return methodNotAllowedResponse();
    const assetResponse = await fetchStaticHtmlAsset(
      env,
      url.origin,
      '/companion/link/',
      request
    );
    return new Response(assetResponse.body, {
      status: assetResponse.status === 404 ? 404 : 200,
      headers: buildCompanionNoCacheHeaders(assetResponse.headers),
    });
  }

  // 2. Credential & Certificate Verification Portal (/verify, /verify/*)
  const isVerifyRoute = pathname === '/verify' || pathname.startsWith('/verify/');
  if (isVerifyRoute) {
    if (!isReadMethod) return methodNotAllowedResponse();
    const assetResponse = await fetchStaticHtmlAsset(
      env,
      url.origin,
      '/verify/',
      request
    );
    return new Response(assetResponse.body, {
      status: assetResponse.status === 404 ? 404 : 200,
      headers: buildVerifyNoCacheHeaders(assetResponse.headers),
    });
  }

  // 3. Dynamic Specialists Sitemap (/sitemap-specialists.xml)
  if (pathname === '/sitemap-specialists.xml') {
    if (!isReadMethod) return methodNotAllowedResponse();
    try {
      const forwardHeaders = new Headers();
      const userAgent = request.headers.get('user-agent');
      const clientIp = request.headers.get('cf-connecting-ip');
      if (userAgent) forwardHeaders.set('User-Agent', userAgent);
      if (clientIp) forwardHeaders.set('X-Forwarded-For', clientIp);
      forwardHeaders.set('X-Forwarded-Host', url.host);

      const upstream = await fetchImpl(SPECIALISTS_SITEMAP_ENDPOINT, {
        method: request.method,
        headers: forwardHeaders,
      });
      return new Response(upstream.body, {
        status: upstream.status,
        headers: upstream.headers,
      });
    } catch (_) {
      return new Response(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>',
        {
          status: 200,
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=60, s-maxage=300',
          },
        }
      );
    }
  }

  // 4. Specialist Public Bio Pages & Social OpenGraph SSR (/p, /p/<slug>)
  const isBioRoute = pathname === '/p' || pathname.startsWith('/p/');
  if (isBioRoute) {
    if (!isReadMethod) return methodNotAllowedResponse();

    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 2) {
      return invalidBioNotFoundResponse();
    }

    let rawPathSlug = '';
    if (segments[1]) {
      try {
        rawPathSlug = decodeURIComponent(segments[1]);
      } catch (_) {
        return invalidBioNotFoundResponse();
      }
    }

    const normalizedPathSlug =
      rawPathSlug.toLowerCase() === 'index.html' ? '' : rawPathSlug.trim().toLowerCase();

    // Canonicalize trailing slash (/p/ahmed/ -> /p/ahmed) so relative ../assets/ resolves cleanly
    if (normalizedPathSlug && pathname.endsWith('/')) {
      const canonical = new URL(`/p/${encodeURIComponent(normalizedPathSlug)}`, url.origin);
      canonical.search = url.search;
      canonical.hash = url.hash;
      return new Response(null, {
        status: 301,
        headers: {
          Location: canonical.toString(),
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    const querySlug = (
      url.searchParams.get('slug') ||
      url.searchParams.get('u') ||
      url.searchParams.get('id') ||
      ''
    )
      .trim()
      .toLowerCase();

    const slug = normalizedPathSlug || querySlug;

    if (!slug) {
      const assetRes = await fetchStaticHtmlAsset(env, url.origin, '/p/', request);
      return new Response(assetRes.body, {
        status: assetRes.status,
        headers: applyBioSecurityHeaders(assetRes.headers),
      });
    }

    if (!VALID_SLUG_REGEX.test(slug)) {
      return invalidBioNotFoundResponse();
    }

    try {
      const ssrUrl = new URL(SSR_BIO_META_ENDPOINT);
      ssrUrl.searchParams.set('slug', slug);

      const forwardHeaders = new Headers();
      const clientIp = request.headers.get('cf-connecting-ip') || '';
      const userAgent = request.headers.get('user-agent') || '';
      if (userAgent) forwardHeaders.set('User-Agent', userAgent);
      if (clientIp) forwardHeaders.set('X-Forwarded-For', clientIp);
      forwardHeaders.set('X-Forwarded-Host', url.host);

      const ssrResponse = await fetchImpl(ssrUrl.toString(), {
        method: request.method,
        headers: forwardHeaders,
      });

      const headers = applyBioSecurityHeaders(ssrResponse.headers);
      const rawCacheControl = (headers.get('cache-control') || '').toLowerCase();
      const sMaxAgeMatch = rawCacheControl.match(/(?:^|[,\s])s-maxage\s*=\s*(\d+)/);
      const maxAgeMatch = rawCacheControl.match(/(?:^|[,\s])max-age\s*=\s*(\d+)/);
      const explicitSMaxAge = sMaxAgeMatch ? Number.parseInt(sMaxAgeMatch[1], 10) : null;
      const explicitMaxAge = maxAgeMatch ? Number.parseInt(maxAgeMatch[1], 10) : null;

      const isUncacheable =
        rawCacheControl.includes('no-cache') ||
        rawCacheControl.includes('no-store') ||
        rawCacheControl.includes('private') ||
        explicitMaxAge === 0 ||
        explicitSMaxAge === 0;

      // Respect explicit shorter edge TTLs sent by upstream (e.g. s-maxage=300 or dynamic remaining hosting TTL)
      const hasExplicitShortEdgeCache =
        explicitSMaxAge !== null && Number.isFinite(explicitSMaxAge) && explicitSMaxAge < 86400;

      if (ssrResponse.status === 200 && !isUncacheable && !hasExplicitShortEdgeCache) {
        headers.set(
          'Cache-Control',
          'public, max-age=60, s-maxage=86400, stale-while-revalidate=604800'
        );
      }

      return new Response(ssrResponse.body, {
        status: ssrResponse.status,
        headers,
      });
    } catch (_) {
      const fallbackRes = await fetchStaticHtmlAsset(env, url.origin, '/p/', request);
      return new Response(fallbackRes.body, {
        status: fallbackRes.status,
        headers: applyBioSecurityHeaders(fallbackRes.headers),
      });
    }
  }

  // 5. Fallback for all other routes
  return env.ASSETS.fetch(request);
}

export default {
  async fetch(request, env) {
    return handleWorkerRequest(request, env);
  },
};
