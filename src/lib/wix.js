export const WIX_CONFIG = {
  siteId: '9a9fbbfa-ba3d-4888-acc2-3f0544a27065',
  clientId: '1a75d035-4a4a-406e-96b7-bf9aa0dc0349',
  estimateFormId: '04142381-45dd-412e-99ae-7464a434a29c',
};

const TOKEN_STORAGE_KEY = 'b3_wix_visitor_token_v1';

let memoryToken = null;
let inflightTokenPromise = null;

function readStoredToken() {
  try {
    const raw = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveStoredToken(tokenObj) {
  memoryToken = tokenObj;
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokenObj));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

async function requestOAuthToken(body) {
  const res = await fetch('https://www.wixapis.com/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`Wix OAuth failed (${res.status})`);
  }
  const data = await res.json();
  const expiresInMs = Number(data.expires_in || 14400) * 1000;
  const tokenObj = {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: Date.now() + expiresInMs - 60_000,
  };
  saveStoredToken(tokenObj);
  return tokenObj.accessToken;
}

export async function getVisitorToken(forceRefresh = false) {
  const cached = memoryToken || readStoredToken();
  if (!forceRefresh && cached?.accessToken && cached.expiresAt > Date.now()) {
    memoryToken = cached;
    return cached.accessToken;
  }

  if (inflightTokenPromise) {
    return inflightTokenPromise;
  }

  inflightTokenPromise = (async () => {
    try {
      if (cached?.refreshToken) {
        try {
          return await requestOAuthToken({
            clientId: WIX_CONFIG.clientId,
            grantType: 'refresh_token',
            refreshToken: cached.refreshToken,
          });
        } catch {
          // Fall back to fresh anonymous mint if refresh token expired
        }
      }

      return await requestOAuthToken({
        clientId: WIX_CONFIG.clientId,
        grantType: 'anonymous',
      });
    } finally {
      inflightTokenPromise = null;
    }
  })();

  return inflightTokenPromise;
}

export function resolveWixImageUrl(value, fallback = '') {
  if (!value) return fallback;

  if (typeof value === 'object') {
    if (typeof value.url === 'string' && value.url.startsWith('http')) {
      return value.url;
    }
    if (typeof value.uri === 'string') {
      return resolveWixImageUrl(value.uri, fallback);
    }
    return fallback;
  }

  if (typeof value !== 'string') return fallback;

  if (value.startsWith('http://') || value.startsWith('https://')) {
    return value;
  }

  if (value.startsWith('wix:image://v1/')) {
    const rest = value.slice('wix:image://v1/'.length);
    const mediaId = rest.split('/')[0];
    if (mediaId) {
      return `https://static.wixstatic.com/media/${mediaId}`;
    }
  }

  return fallback;
}

async function wixVisitorFetch(url, options = {}) {
  let token = await getVisitorToken();
  let res = await fetch(url, {
    ...options,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
      ...(options.headers || {}),
    },
  });

  if (res.status === 401) {
    token = await getVisitorToken(true);
    res = await fetch(url, {
      ...options,
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token,
        ...(options.headers || {}),
      },
    });
  }

  return res;
}

export async function queryCollection(dataCollectionId, limit = 100) {
  const allItems = [];
  let offset = 0;

  while (offset < 500) {
    const res = await wixVisitorFetch('https://www.wixapis.com/wix-data/v2/items/query', {
      method: 'POST',
      body: JSON.stringify({
        dataCollectionId,
        query: {
          paging: { limit, offset },
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`Failed to query ${dataCollectionId} (${res.status})`);
    }

    const json = await res.json();
    const batch = (json.dataItems || []).map((item) => ({
      _id: item.id,
      ...(item.data || {}),
    }));
    allItems.push(...batch);

    if (batch.length < limit) break;
    offset += batch.length;
  }

  return allItems.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
}

export async function fetchAllCmsContent() {
  const [settingsRows, services, projects, whyItems, processSteps, reviews] = await Promise.all([
    queryCollection('SiteSettings', 10),
    queryCollection('Services', 50),
    queryCollection('Projects', 100),
    queryCollection('WhyChooseItems', 50),
    queryCollection('ProcessSteps', 20),
    queryCollection('Reviews', 50),
  ]);

  const settings = settingsRows.find((r) => r.key === 'main') || settingsRows[0] || null;

  return {
    settings,
    services,
    projects,
    whyItems,
    processSteps,
    reviews,
  };
}

export async function submitEstimateForm(formData) {
  const res = await wixVisitorFetch('https://www.wixapis.com/form-submission-service/v4/submissions', {
    method: 'POST',
    body: JSON.stringify({
      submission: {
        formId: WIX_CONFIG.estimateFormId,
        submissions: {
          full_name_b3: formData.fullName.trim(),
          email_b3: formData.email.trim(),
          phone_b3: formData.phone.trim(),
          project_type_b3: formData.projectType,
          project_location_b3: formData.projectLocation.trim(),
          project_details_b3: formData.projectDetails.trim(),
        },
      },
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Submission failed (${res.status})`);
  }

  return data.submission || data;
}
