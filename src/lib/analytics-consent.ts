export {};

const property = 'G-HXM22WWPKP';
const preferenceKey = 'gregorypark.analytics';

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  'ga-disable-G-HXM22WWPKP'?: boolean;
};

const analyticsWindow = window as AnalyticsWindow;
let analyticsLoaded = false;

function readChoice() {
  try {
    return localStorage.getItem(preferenceKey) === 'granted';
  } catch {
    return false;
  }
}

function startAnalytics() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  analyticsWindow['ga-disable-G-HXM22WWPKP'] = false;
  const dataLayer = (analyticsWindow.dataLayer ??= []);
  function gtag(..._args: unknown[]) {
    dataLayer.push(arguments);
  }

  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', property, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const loader = document.createElement('script');
  loader.async = true;
  loader.src = `https://www.googletagmanager.com/gtag/js?id=${property}`;
  document.head.append(loader);
}

if (readChoice()) startAnalytics();

const choiceStatus = document.querySelector('[data-analytics-status]');
const controls = document.querySelector<HTMLFieldSetElement>('[data-analytics-controls]');
if (choiceStatus && controls) {
  const showChoice = () => {
    choiceStatus.textContent = readChoice()
      ? 'විශ්ලේෂණය සක්‍රීයයි · Analytics allowed.'
      : 'විශ්ලේෂණය අක්‍රීයයි · Analytics off.';
  };
  showChoice();
  controls.hidden = false;

  controls.addEventListener('click', (event) => {
    const button = event.target;
    if (!(button instanceof HTMLButtonElement)) return;
    const choice = button.dataset.analyticsChoice;
    if (choice !== 'granted' && choice !== 'denied') return;

    try {
      localStorage.setItem(preferenceKey, choice);
    } catch {
      choiceStatus.textContent = 'තේරීම සුරැකිය නොහැක · Your browser could not save this choice.';
      return;
    }

    if (choice === 'granted') {
      showChoice();
      startAnalytics();
      return;
    }

    analyticsWindow['ga-disable-G-HXM22WWPKP'] = true;
    const cookies = document.cookie.split(';').map((cookie) => cookie.trim().split('=')[0]);
    for (const name of cookies) {
      if (name !== '_ga' && name !== '_ga_HXM22WWPKP') continue;
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}`;
    }
    if (analyticsLoaded) location.reload();
    else showChoice();
  });
}
