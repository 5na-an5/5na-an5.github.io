(() => {
  const byId = (id) => document.getElementById(id);
  const PROFILE_KEY = 'toulist_profile';
  const LOGS_KEY = 'toulist_logs';
  const SETTINGS_KEY = 'toulist_settings';
  const OPENWEATHER_KEY = 'toulist_openweather_key';
  const today = new Date();
  const todayText = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const state = {
    year: today.getFullYear(),
    month: today.getMonth(),
    travelDates: new Set(),
    logs: readJson(LOGS_KEY, []),
    settings: readJson(SETTINGS_KEY, {
      moon: true,
      memo: true,
      station: true,
      weather: true,
      music: true,
      badge: true,
      oshi: false,
      accent: '#5B4B8A',
      backgroundTheme: 'starry'
    }),
    location: null,
    locationText: '',
    music: null,
    listenPeriod: '',
    photo: '',
    editingId: null
  };

  function readJson(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('ローカル保存に失敗しました:', error);
    }
  }

  function icon(name) {
    return window.ICONS?.[name] || '';
  }

  function moonIcon(year, month, day) {
    let y = year;
    let m = month + 1;
    if (m <= 2) {
      y -= 1;
      m += 12;
    }
    const a = Math.floor(y / 100);
    const b = 2 - a + Math.floor(a / 4);
    const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
    let phase = ((jd - 2451550.1) / 29.530588853) % 1;
    if (phase < 0) phase += 1;
    if (phase < 0.08 || phase >= 0.92) return 'moonNew';
    if (phase < 0.25) return 'moonCrescent';
    if (phase < 0.42) return 'moonHalf';
    if (phase < 0.58) return 'moonGibbous';
    if (phase < 0.75) return 'moonFull';
    return 'moonGibbous';
  }

  function setAccent(accent) {
    const value = /^#[0-9A-Fa-f]{6}$/.test(accent) ? accent : '#5B4B8A';
    document.documentElement.style.setProperty('--theme-accent', value);
  }

  function renderMunicipalityBadge() {
    const places = new Set();
    state.logs.forEach((log) => {
      const prefecture = log.location?.prefecture || '';
      const city = log.location?.city || log.locationText || '';
      if (prefecture || city) places.add(`${prefecture}|${city}`);
    });
    byId('municipality-badge').textContent = `${places.size} / 1741 市町村`;
    byId('municipality-badge').classList.toggle('hidden', !state.settings.badge);
  }

  function renderCalendar() {
    const grid = byId('calendar-grid');
    if (!grid) return;
    byId('calendar-heading').textContent = `${state.year}.${String(state.month + 1).padStart(2, '0')}`;
    const firstDay = new Date(state.year, state.month, 1).getDay();
    const days = new Date(state.year, state.month + 1, 0).getDate();
    const today = new Date();
    grid.textContent = '';

    for (let i = 0; i < firstDay; i += 1) {
      const empty = document.createElement('span');
      empty.className = 'calendar-day is-empty';
      grid.appendChild(empty);
    }

    state.travelDates = new Set(state.logs.map((log) => log.date));
    for (let day = 1; day <= days; day += 1) {
      const date = `${state.year}-${String(state.month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'calendar-day';
      button.setAttribute('aria-label', date);
      if (today.getFullYear() === state.year && today.getMonth() === state.month && today.getDate() === day) {
        button.classList.add('is-today');
      }

      const number = document.createElement('span');
      number.className = 'day-number';
      number.textContent = String(day);
      button.appendChild(number);

      if (state.settings.moon) {
        const moon = document.createElement('span');
        moon.className = 'day-moon';
        moon.innerHTML = icon(moonIcon(state.year, state.month, day));
        button.appendChild(moon);
      }

      if (state.travelDates.has(date)) {
        const stamp = document.createElement('span');
        stamp.className = 'day-stamp';
        stamp.innerHTML = icon('stampOshi');
        button.appendChild(stamp);
      }

      button.addEventListener('click', () => {
        openNewRecord(date);
      });
      grid.appendChild(button);
    }
    renderMunicipalityBadge();
  }

  byId('calendar-prev')?.addEventListener('click', () => {
    state.month -= 1;
    if (state.month < 0) { state.month = 11; state.year -= 1; }
    renderCalendar();
  });
  byId('calendar-next')?.addEventListener('click', () => {
    state.month += 1;
    if (state.month > 11) { state.month = 0; state.year += 1; }
    renderCalendar();
  });

  const drawer = byId('drawer-menu');
  const drawerOverlay = byId('drawer-overlay');
  function setDrawer(open) {
    drawer.classList.toggle('is-open', open);
    drawerOverlay.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    byId('open-drawer').setAttribute('aria-expanded', String(open));
  }
  byId('open-drawer')?.addEventListener('click', () => setDrawer(true));
  byId('close-drawer')?.addEventListener('click', () => setDrawer(false));
  drawerOverlay?.addEventListener('click', () => setDrawer(false));

  const createModal = byId('modal-create');
  const createOverlay = byId('create-overlay');
  let createMap;
  let createMarker;
  let customBackgroundUrl = '';

  function setCreateModal(open) {
    createModal.classList.toggle('is-open', open);
    createOverlay.classList.toggle('is-open', open);
    createModal.setAttribute('aria-hidden', String(!open));
    byId('open-create').setAttribute('aria-expanded', String(open));
    if (open && window.L && !createMap) {
      createMap = window.L.map(byId('create-map')).setView([35.6812, 139.7671], 13);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(createMap);
      createMap.on('click', (event) => fetchLocationData(event.latlng.lat, event.latlng.lng));
    }
    if (open && createMap) requestAnimationFrame(() => createMap.invalidateSize());
    if (!open) state.editingId = null;
  }
  byId('open-create')?.addEventListener('click', () => openNewRecord());
  byId('close-create')?.addEventListener('click', () => setCreateModal(false));
  createOverlay?.addEventListener('click', () => setCreateModal(false));
  byId('brand-button')?.addEventListener('click', () => showView('home'));
  byId('phone-home-button')?.addEventListener('click', () => {
    showView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function showView(viewName) {
    document.querySelectorAll('.view-panel').forEach((panel) => panel.classList.add('hidden'));
    byId(`view-${viewName}`)?.classList.remove('hidden');
    document.querySelectorAll('.bottom-nav-item').forEach((button) => {
      button.classList.toggle('active', button.dataset.view === viewName);
    });
    setDrawer(false);
  }
  document.querySelectorAll('[data-view]').forEach((button) => {
    button.addEventListener('click', () => showView(button.dataset.view));
  });

  byId('reset-records')?.addEventListener('click', () => {
    if (!window.confirm('保存されている旅の記録をすべて削除します。この操作は取り消せません。')) return;
    localStorage.removeItem(LOGS_KEY);
    window.location.reload();
  });

  byId('filter-toggle')?.addEventListener('click', (event) => {
    const panel = byId('filter-panel');
    const expanded = panel.classList.toggle('hidden') === false;
    event.currentTarget.setAttribute('aria-expanded', String(expanded));
  });
  byId('filter-clear')?.addEventListener('click', () => {
    ['filter-season', 'filter-weather', 'filter-month', 'filter-style'].forEach((id) => {
      byId(id).value = '';
    });
    renderTimeline();
  });

  function showPhotoPreview(photo) {
    const wrap = byId('photo-preview-wrap');
    const image = byId('photo-preview');
    if (photo) {
      image.src = photo;
      wrap.classList.remove('hidden');
    } else {
      image.removeAttribute('src');
      wrap.classList.add('hidden');
    }
  }

  function renderSelectedMusic() {
    const selected = byId('music-selected');
    selected.textContent = '';
    if (!state.music) {
      selected.classList.add('hidden');
      return;
    }
    selected.classList.remove('hidden');
    const text = document.createElement('p');
    text.className = 'text-xs font-bold';
    text.textContent = `選択中：${state.music.trackName} / ${state.music.artistName}`;
    selected.appendChild(text);
    const listenedTimeText = state.listenPeriod
      ? formatListenedTime(byId('create-date').value, state.listenPeriod)
      : state.music.listenedTime;
    if (listenedTimeText) {
      const listenedTime = document.createElement('p');
      listenedTime.className = 'mt-1 text-[10px] text-muted';
      listenedTime.textContent = `聴いていた時期：${listenedTimeText}`;
      selected.appendChild(listenedTime);
    }
  }

  function formatListenedTime(date, period) {
    if (!date || !period) return '';
    const month = Number(date.slice(5, 7));
    const season = month >= 3 && month <= 5 ? '春' : month >= 6 && month <= 8 ? '夏'
      : month >= 9 && month <= 11 ? '秋' : '冬';
    return `${date.slice(0, 4)}.${String(month).padStart(2, '0')} ${season} ／ ${period}`;
  }

  function resetCreateForm(date = todayText) {
    byId('create-form').reset();
    byId('create-date').value = date;
    updateVisitStatuses('solo', '通過');
    byId('create-heading').textContent = '旅の記憶を記す';
    byId('create-form').querySelector('[type="submit"]').textContent = '記憶を保存';
    byId('url-input-panel').classList.add('hidden');
    byId('url-toggle').setAttribute('aria-expanded', 'false');
    byId('music-search-panel').classList.add('hidden');
    byId('music-results').textContent = '';
    byId('place-search-results').textContent = '';
    byId('location-summary').textContent = '';
    state.location = null;
    state.locationText = '';
    state.photo = '';
    state.music = null;
    state.listenPeriod = '';
    state.editingId = null;
    document.querySelectorAll('.music-period-chip').forEach((chip) => chip.classList.remove('is-selected'));
    renderSelectedMusic();
    showPhotoPreview('');
    if (createMarker) {
      createMap.removeLayer(createMarker);
      createMarker = null;
    }
  }

  function openNewRecord(date = todayText) {
    resetCreateForm(date);
    setCreateModal(true);
  }

  function setMarker(lat, lng) {
    if (!createMap) return;
    createMap.setView([lat, lng], 15);
    if (createMarker) createMarker.setLatLng([lat, lng]);
    else createMarker = window.L.marker([lat, lng]).addTo(createMap);
  }

  async function fetchLocationData(lat, lng) {
    setMarker(lat, lng);
    state.location = { lat, lng };
    state.locationText = '';
    if (state.settings.station) {
      try {
        const response = await fetch(`https://express.heartrails.com/api/json?method=getStations&x=${lng}&y=${lat}`);
        if (!response.ok) throw new Error(`HeartRails HTTP ${response.status}`);
        const data = await response.json();
        const station = data.response?.station?.[0];
        if (station) Object.assign(state.location, {
          prefecture: station.prefecture || '',
          city: station.city || '',
          station: station.name || '',
          line: station.line || ''
        });
      } catch (error) {
        console.warn('HeartRails取得に失敗しました:', error);
      }
    }
    if (state.settings.weather) {
      const apiKey = localStorage.getItem(OPENWEATHER_KEY);
      if (apiKey) {
        try {
          const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&lang=ja&appid=${encodeURIComponent(apiKey)}`);
          if (!response.ok) throw new Error(`OpenWeatherMap HTTP ${response.status}`);
          const data = await response.json();
          const main = (data.weather?.[0]?.main || '').toLowerCase();
          const type = main.includes('snow') ? 'snow' : main.includes('rain') || main.includes('drizzle') ? 'rain'
            : main.includes('cloud') ? 'cloud' : 'sun';
          state.location.weather = { type, label: data.weather?.[0]?.description || '', temp: Math.round(data.main?.temp ?? 0) };
        } catch (error) {
          console.warn('OpenWeatherMap取得に失敗しました:', error);
        }
      }
    }
    const weather = state.location.weather;
    byId('location-summary').textContent = [
      [state.location.prefecture, state.location.city].filter(Boolean).join(' '),
      state.location.line && state.location.station ? `${state.location.line} ${state.location.station}駅` : '',
      weather ? `${weather.label} ${weather.temp}℃` : ''
    ].filter(Boolean).join(' ／ ') || '地図上の地点を選択しました';
  }

  byId('use-location')?.addEventListener('click', () => {
    if (!navigator.geolocation) {
      byId('location-summary').textContent = '位置情報が利用できません';
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => fetchLocationData(position.coords.latitude, position.coords.longitude),
      () => { byId('location-summary').textContent = '現在地を取得できませんでした'; }
    );
  });

  const backgroundVideo = byId('bg-video');
  const backgroundTheme = byId('background-theme');
  const backgroundFile = byId('background-video-file');
  const backgroundFileWrap = byId('background-video-file-wrap');
  const backgroundStatus = byId('background-status');

  function applyBackgroundTheme(theme) {
    const validTheme = ['starry', 'lavender', 'custom'].includes(theme) ? theme : 'starry';
    state.settings.backgroundTheme = validTheme;
    backgroundTheme.value = validTheme;
    backgroundFileWrap.classList.toggle('hidden', validTheme !== 'custom');
    document.body.classList.toggle('is-lavender', validTheme === 'lavender');

    if (validTheme === 'starry') {
      backgroundVideo.hidden = false;
      backgroundVideo.pause();
      backgroundVideo.removeAttribute('src');
      backgroundVideo.load();
      backgroundStatus.textContent = '';
      backgroundVideo.play().catch((error) => {
        if (error.name === 'AbortError') return;
        console.warn('背景動画を再生できません:', error);
        backgroundStatus.textContent = '背景動画を再生できませんでした';
      });
    } else if (validTheme === 'lavender') {
      backgroundVideo.pause();
      backgroundVideo.hidden = true;
      backgroundStatus.textContent = '';
    } else if (customBackgroundUrl) {
      backgroundVideo.hidden = false;
      backgroundVideo.src = customBackgroundUrl;
      backgroundVideo.load();
      backgroundVideo.play().catch((error) => {
        if (error.name === 'AbortError') return;
        console.warn('カスタム動画を再生できません:', error);
        backgroundStatus.textContent = 'カスタム動画を再生できませんでした';
      });
    } else {
      backgroundVideo.pause();
      backgroundVideo.hidden = true;
      backgroundStatus.textContent = 'カスタム動画を選択してください（再読み込み後は再選択が必要です）';
    }

    saveJson(SETTINGS_KEY, state.settings);
  }

  backgroundTheme.value = state.settings.backgroundTheme || 'starry';
  applyBackgroundTheme(backgroundTheme.value);
  backgroundTheme.addEventListener('change', () => applyBackgroundTheme(backgroundTheme.value));
  backgroundFile.addEventListener('change', () => {
    const file = backgroundFile.files?.[0];
    if (!file) return;
    if (!['video/mp4', 'video/webm'].includes(file.type)) {
      backgroundStatus.textContent = 'MP4またはWebM動画を選択してください';
      backgroundFile.value = '';
      return;
    }
    if (customBackgroundUrl) URL.revokeObjectURL(customBackgroundUrl);
    customBackgroundUrl = URL.createObjectURL(file);
    state.settings.backgroundTheme = 'custom';
    backgroundTheme.value = 'custom';
    backgroundStatus.textContent = `プレビュー中：${file.name}`;
    applyBackgroundTheme('custom');
  });
  backgroundVideo.addEventListener('error', () => {
    if (backgroundTheme.value === 'lavender' || (backgroundTheme.value === 'custom' && !customBackgroundUrl)) return;
    console.warn('背景動画の読み込みに失敗しました');
    backgroundStatus.textContent = '背景動画を読み込めませんでした';
  });

  async function searchPlaces() {
    const query = byId('place-search-input').value.trim();
    const results = byId('place-search-results');
    results.textContent = '';
    if (!query) {
      results.textContent = '観光地・駅・施設名を入力してください';
      return;
    }

    results.textContent = '場所を検索中…';
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=jp&limit=5&addressdetails=1`;
      const response = await fetch(url, { headers: { 'Accept-Language': 'ja' } });
      if (!response.ok) throw new Error(`Nominatim HTTP ${response.status}`);
      const places = await response.json();
      results.textContent = '';
      if (!places.length) {
        results.textContent = '場所が見つかりませんでした';
        return;
      }

      places.forEach((place) => {
        const candidate = document.createElement('button');
        candidate.type = 'button';
        candidate.className = 'w-full rounded-xl border border-gold/20 bg-white/80 p-3 text-left text-xs';
        candidate.textContent = place.display_name || '名称未設定の場所';
        candidate.addEventListener('click', async () => {
          const lat = Number(place.lat);
          const lng = Number(place.lon);
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            results.textContent = '場所の座標を読み取れませんでした';
            return;
          }
          createMap.flyTo([lat, lng], 15);
          results.textContent = '場所の情報を取得中…';
          await fetchLocationData(lat, lng);
          const address = place.address || {};
          if (!state.location.prefecture) state.location.prefecture = address.state || address.province || '';
          if (!state.location.city) {
            state.location.city = address.city || address.town || address.village ||
              address.municipality || address.county || address.city_district || '';
          }
          state.locationText = state.location.prefecture || state.location.city ? '' : place.display_name || '';
          byId('location-summary').textContent = [
            [state.location.prefecture, state.location.city].filter(Boolean).join(' '),
            state.location.line && state.location.station ? `${state.location.line} ${state.location.station}駅` : '',
            state.location.weather ? `${state.location.weather.label} ${state.location.weather.temp}℃` : ''
          ].filter(Boolean).join(' ／ ') || place.display_name || '地図上の地点を選択しました';
          results.textContent = '場所を地図に設定しました';
        });
        results.appendChild(candidate);
      });
    } catch (error) {
      console.error('場所の検索に失敗しました:', error);
      results.textContent = '場所を検索できませんでした。時間をおいて再度お試しください';
    }
  }
  byId('place-search-submit')?.addEventListener('click', searchPlaces);
  byId('place-search-input')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      searchPlaces();
    }
  });

  function applyProfile() {
    const profile = readJson(PROFILE_KEY, { nickname: '旅人', avatar: '' });
    byId('nickname').value = profile.nickname || '旅人';
    ['profile-avatar', 'drawer-avatar'].forEach((id) => {
      const element = byId(id);
      if (profile.avatar) {
        element.textContent = '';
        element.style.backgroundImage = `url("${profile.avatar}")`;
        element.style.backgroundSize = 'cover';
        element.style.backgroundPosition = 'center';
      } else {
        element.textContent = (profile.nickname || '旅').slice(0, 1);
        element.style.backgroundImage = '';
      }
    });
  }

  byId('nickname')?.addEventListener('change', (event) => {
    const profile = readJson(PROFILE_KEY, {});
    profile.nickname = event.target.value.trim().slice(0, 20) || '旅人';
    saveJson(PROFILE_KEY, profile);
    applyProfile();
  });

  function resizeImage(file, maxWidth) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('画像を読み込めません'));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error('画像形式を処理できません'));
        image.onload = () => {
          const scale = Math.min(1, maxWidth / image.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(image.width * scale);
          canvas.height = Math.round(image.height * scale);
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.7));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  byId('profile-image')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    resizeImage(file, 800).then((avatar) => {
      const profile = readJson(PROFILE_KEY, {});
      profile.avatar = avatar;
      saveJson(PROFILE_KEY, profile);
      applyProfile();
    }).catch((error) => console.error('マイアイコンのリサイズに失敗しました:', error));
  });

  byId('oshi-mode')?.addEventListener('change', (event) => {
    state.settings.oshi = event.target.checked;
    byId('mode-badge').textContent = event.target.checked ? 'Oshi Mode' : 'Solo Mode';
    saveJson(SETTINGS_KEY, state.settings);
  });
  byId('oshi-color')?.addEventListener('input', (event) => {
    state.settings.accent = event.target.value;
    setAccent(event.target.value);
    saveJson(SETTINGS_KEY, state.settings);
  });

  document.querySelectorAll('[data-setting]').forEach((input) => {
    input.checked = state.settings[input.dataset.setting] !== false;
    input.addEventListener('change', () => {
      state.settings[input.dataset.setting] = input.checked;
      saveJson(SETTINGS_KEY, state.settings);
      if (input.dataset.setting === 'moon') renderCalendar();
      if (input.dataset.setting === 'badge') renderMunicipalityBadge();
      if (input.dataset.setting === 'music') byId('music-search-panel')?.classList.toggle('hidden', !input.checked);
    });
  });

  const openWeatherKey = byId('openweather-key');
  openWeatherKey.value = localStorage.getItem(OPENWEATHER_KEY) || '';
  openWeatherKey.addEventListener('change', (event) => {
    const key = event.target.value.trim();
    if (key) localStorage.setItem(OPENWEATHER_KEY, key);
    else localStorage.removeItem(OPENWEATHER_KEY);
  });

  function locationName(log) {
    if (log.locationText) return log.locationText;
    return [log.location?.prefecture, log.location?.city].filter(Boolean).join(' ') || '場所未設定';
  }

  function updateVisitStatuses(style, selectedStatus) {
    const select = byId('visit-status');
    const statuses = style === 'oshi'
      ? ['通過', '遠征予定', 'ライブ参戦', '聖地・推し街']
      : ['通過', '散策・日帰り', '宿泊', 'また行きたい街'];
    select.textContent = '';
    statuses.forEach((status) => {
      const option = document.createElement('option');
      option.value = status;
      option.textContent = status;
      select.appendChild(option);
    });
    select.value = statuses.includes(selectedStatus) ? selectedStatus : statuses[0];
  }

  function editRecord(id) {
    const log = state.logs.find((entry) => String(entry.id) === String(id));
    if (!log) return;
    resetCreateForm(log.date || todayText);
    state.editingId = log.id;
    byId('create-heading').textContent = '旅の記憶を編集';
    byId('create-form').querySelector('[type="submit"]').textContent = '変更を保存';
    const style = ['solo', 'oshi', 'friends', 'family'].includes(log.style) ? log.style : 'solo';
    document.querySelectorAll('input[name="travel-style"]').forEach((input) => {
      input.checked = input.value === style;
    });
    updateVisitStatuses(style, log.visitStatus || '通過');
    byId('create-memo').value = log.memo || '';
    byId('create-url').value = log.url || '';
    if (log.url) {
      byId('url-input-panel').classList.remove('hidden');
      byId('url-toggle').setAttribute('aria-expanded', 'true');
    }

    state.location = log.location ? { ...log.location } : null;
    state.locationText = log.locationText || '';
    byId('location-summary').textContent = locationName(log);
    if (log.location?.station) {
      byId('location-summary').textContent += ` ／ ${log.location.line ? `${log.location.line} ` : ''}${log.location.station}駅`;
    }
    if (log.location?.weather) {
      byId('location-summary').textContent += ` ／ ${log.location.weather.label || ''} ${log.location.weather.temp ?? ''}℃`;
    }
    state.photo = log.photo || '';
    showPhotoPreview(state.photo);
    state.music = log.music ? { ...log.music } : null;
    const knownPeriods = ['朝・出発', '昼・移動中', '夕方・黄昏', '夜・余韻'];
    state.listenPeriod = log.music?.listenPeriod || knownPeriods.find((period) => log.music?.listenedTime?.endsWith(period)) || '';
    document.querySelectorAll('.music-period-chip').forEach((chip) => {
      chip.classList.toggle('is-selected', chip.dataset.period === state.listenPeriod);
    });
    if (state.music) byId('music-search-panel').classList.remove('hidden');
    renderSelectedMusic();

    setCreateModal(true);
    if (state.location?.lat != null && state.location?.lng != null) {
      setMarker(state.location.lat, state.location.lng);
    }
  }

  function createMusicInfo(music, date) {
    const wrapper = document.createElement('div');
    wrapper.className = 'music-entry';
    if (music.artwork) {
      const cover = document.createElement('img');
      cover.src = music.artwork;
      cover.alt = '';
      cover.className = 'music-cover';
      wrapper.appendChild(cover);
    }

    const details = document.createElement('div');
    details.className = 'min-w-0 flex-1';
    const title = document.createElement('p');
    title.className = 'truncate text-sm font-bold';
    title.textContent = music.trackName || '曲名未設定';
    const artist = document.createElement('p');
    artist.className = 'truncate text-xs text-muted';
    artist.textContent = music.artistName || 'アーティスト未設定';
    details.append(title, artist);

    const listenedTime = music.listenedTime || '';
    if (listenedTime) {
      const time = document.createElement('p');
      time.className = 'mt-1 text-[11px] font-medium text-primary';
      time.textContent = `いつ頃：${listenedTime}`;
      details.appendChild(time);
    }
    if (date) {
      const recorded = document.createElement('p');
      recorded.className = 'mt-1 text-[10px] text-muted';
      recorded.textContent = date;
      details.appendChild(recorded);
    }

    const links = document.createElement('div');
    links.className = 'mt-2 flex flex-wrap gap-2';
    [
      ['Apple Music', music.appleMusicUrl],
      ['Spotify', music.spotifyUrl]
    ].forEach(([label, value]) => {
      let url;
      try {
        url = new URL(value);
      } catch {
        return;
      }
      if (url.protocol !== 'https:') return;
      const link = document.createElement('a');
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'rounded-full border border-gold/30 bg-white/80 px-3 py-1 text-[10px] font-bold text-primary';
      link.textContent = label;
      links.appendChild(link);
    });
    if (links.childElementCount) details.appendChild(links);
    wrapper.appendChild(details);
    return wrapper;
  }

  function renderTimeline() {
    const list = byId('timeline-list');
    list.textContent = '';
    const filters = {
      season: byId('filter-season').value,
      weather: byId('filter-weather').value,
      month: byId('filter-month').value,
      style: byId('filter-style').value
    };
    const filtered = state.logs.filter((log) =>
      (!filters.season || log.season === filters.season) &&
      (!filters.weather || log.weather?.type === filters.weather) &&
      (!filters.month || String(log.month) === filters.month) &&
      (!filters.style || log.style === filters.style)
    );

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-card px-5 py-8 text-center text-sm text-muted';
      empty.textContent = 'まだ旅の記憶がありません';
      list.appendChild(empty);
      return;
    }

    filtered.slice().reverse().forEach((log) => {
      const card = document.createElement('article');
      card.className = 'timeline-card p-4';

      const topRow = document.createElement('div');
      topRow.className = 'flex items-start justify-between gap-2';
      const header = document.createElement('div');
      header.className = 'flex min-w-0 items-start gap-2';
      const pin = document.createElement('span');
      pin.className = 'h-5 w-5 text-primary';
      pin.innerHTML = icon('pin');
      const place = document.createElement('h3');
      place.className = 'min-w-0 text-sm font-bold';
      place.textContent = locationName(log);
      header.append(pin, place);
      const actions = document.createElement('div');
      actions.className = 'timeline-actions flex shrink-0 gap-1';
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className = 'rounded-full border border-gold/30 bg-white/80 px-3 py-1 text-[10px] font-bold';
      edit.textContent = '編集';
      edit.setAttribute('aria-label', `${locationName(log)}の記録を編集`);
      edit.addEventListener('click', () => editRecord(log.id));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'rounded-full border border-red-200 bg-white/80 px-3 py-1 text-[10px] font-bold text-red-700';
      remove.textContent = '削除';
      remove.setAttribute('aria-label', `${locationName(log)}の記録を削除`);
      remove.addEventListener('click', () => {
        if (!window.confirm('この旅の記録を削除しますか？')) return;
        state.logs = state.logs.filter((entry) => String(entry.id) !== String(log.id));
        saveJson(LOGS_KEY, state.logs);
        renderCalendar();
        renderTimeline();
        renderMap();
        renderSoundtrack();
      });
      actions.append(edit, remove);
      topRow.append(header, actions);
      card.appendChild(topRow);

      if (log.memo) {
        const memoWrap = document.createElement('div');
        memoWrap.className = 'mt-3 flex items-start gap-2';
        const dot = document.createElement('span');
        dot.className = 'mt-2 h-2 w-2 shrink-0 rotate-45';
        dot.style.background = 'var(--accent-gold)';
        if (state.settings.memo) {
          const memo = document.createElement('p');
          memo.className = 'memo-text rounded-2xl border border-gold/10 bg-base/80 px-4 py-3 text-sm leading-6';
          memo.textContent = log.memo;
          memoWrap.append(dot, memo);
        } else {
          const toggle = document.createElement('button');
          toggle.type = 'button';
          toggle.className = 'rounded-full border border-gold/30 bg-white/70 px-3 py-2 text-xs font-bold';
          toggle.style.color = 'var(--theme-accent)';
          toggle.textContent = 'ひとことメモを開く';
          const memo = document.createElement('p');
          memo.className = 'memo-text hidden rounded-2xl border border-gold/10 bg-base/80 px-4 py-3 text-sm leading-6';
          memo.textContent = log.memo;
          toggle.addEventListener('click', () => {
            memo.classList.remove('hidden');
            toggle.classList.add('hidden');
          });
          memoWrap.append(dot, toggle, memo);
        }
        card.appendChild(memoWrap);
      }

      if (log.photo) {
        const photo = document.createElement('img');
        photo.src = log.photo;
        photo.alt = '';
        photo.className = 'mt-3 aspect-[4/3] w-full rounded-2xl object-cover';
        card.appendChild(photo);
      }

      if (log.music) {
        const music = createMusicInfo(log.music);
        music.classList.add('mt-3');
        card.appendChild(music);
      }

      const date = document.createElement('p');
      date.className = 'mt-3 text-xs text-muted';
      date.textContent = log.date;
      card.appendChild(date);
      list.appendChild(card);
    });
  }

  function renderSoundtrack() {
    const list = byId('soundtrack-list');
    list.textContent = '';
    const entries = state.logs.slice().reverse().filter((log) => log.music);
    if (!entries.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-card p-6 text-center font-ja text-sm text-muted';
      empty.textContent = '登録した楽曲がここに表示されます';
      list.appendChild(empty);
      return;
    }
    entries.forEach((log) => {
      const card = document.createElement('article');
      card.className = 'timeline-card p-4';
      card.appendChild(createMusicInfo(log.music, log.date));
      const place = document.createElement('p');
      place.className = 'mt-2 text-[10px] text-muted';
      place.textContent = locationName(log);
      card.appendChild(place);
      list.appendChild(card);
    });
  }

  function renderMap() {
    const content = byId('map-content');
    content.textContent = '';
    if (state.logs.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-card px-5 py-8 text-center text-sm text-muted';
      empty.textContent = 'まだ旅の記憶がありません';
      content.appendChild(empty);
      return;
    }
    const places = new Map();
    state.logs.forEach((log) => {
      const name = locationName(log);
      places.set(name, (places.get(name) || 0) + 1);
    });
    places.forEach((count, name) => {
      const card = document.createElement('div');
      card.className = 'map-card';
      const row = document.createElement('div');
      row.className = 'flex justify-between text-sm';
      const title = document.createElement('span');
      title.className = 'font-ja font-bold';
      title.textContent = name;
      const total = document.createElement('span');
      total.className = 'text-muted';
      total.textContent = `${count} 件`;
      row.append(title, total);
      card.appendChild(row);
      content.appendChild(card);
    });
  }

  ['filter-season', 'filter-weather', 'filter-month', 'filter-style'].forEach((id) => {
    byId(id).addEventListener('change', renderTimeline);
  });

  document.querySelectorAll('input[name="travel-style"]').forEach((input) => {
    input.addEventListener('change', () => updateVisitStatuses(input.value));
  });

  byId('photo-input')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    resizeImage(file, 800).then((photo) => {
      state.photo = photo;
      showPhotoPreview(photo);
    })
      .catch((error) => console.error('写真のリサイズに失敗しました:', error));
  });

  byId('url-toggle')?.addEventListener('click', (event) => {
    const panel = byId('url-input-panel');
    panel.classList.toggle('hidden');
    event.currentTarget.setAttribute('aria-expanded', String(!panel.classList.contains('hidden')));
  });

  byId('open-music-search')?.addEventListener('click', () => {
    byId('music-search-panel').classList.toggle('hidden');
  });
  document.querySelectorAll('.music-period-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.listenPeriod = chip.dataset.period;
      document.querySelectorAll('.music-period-chip').forEach((option) => {
        option.classList.toggle('is-selected', option === chip);
      });
      renderSelectedMusic();
    });
  });

  byId('music-search-submit')?.addEventListener('click', searchMusic);
  byId('music-query')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); searchMusic(); }
  });

  async function searchMusic() {
    const query = byId('music-query').value.trim();
    const results = byId('music-results');
    results.textContent = '';
    if (!query) { results.textContent = '検索キーワードを入力してください'; return; }
    results.textContent = '検索中…';
    try {
      const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&country=JP&limit=5`);
      if (!response.ok) throw new Error(`iTunes HTTP ${response.status}`);
      const data = await response.json();
      results.textContent = '';
      data.results?.forEach((track) => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'flex w-full items-center gap-2 rounded-xl border border-gold/10 bg-white/70 p-2 text-left';
        const cover = document.createElement('img');
        cover.src = track.artworkUrl100 || '';
        cover.alt = '';
        cover.className = 'h-10 w-10 rounded-lg object-cover';
        const text = document.createElement('span');
        text.className = 'min-w-0 flex-1';
        const title = document.createElement('span');
        title.className = 'block truncate text-xs font-bold';
        title.textContent = track.trackName || '';
        const artist = document.createElement('span');
        artist.className = 'block truncate text-[10px] text-muted';
        artist.textContent = track.artistName || '';
        text.append(title, artist);
        row.append(cover, text);
        row.addEventListener('click', () => {
          const search = `${track.trackName || ''} ${track.artistName || ''}`.trim();
          state.music = {
            trackName: track.trackName || '',
            artistName: track.artistName || '',
            artwork: track.artworkUrl100 || '',
            previewUrl: track.previewUrl || '',
            appleMusicUrl: `https://music.apple.com/jp/search?term=${encodeURIComponent(search)}`,
            spotifyUrl: `https://open.spotify.com/search/${encodeURIComponent(search)}`
          };
            renderSelectedMusic();
        });
        results.appendChild(row);
      });
      if (!data.results?.length) results.textContent = '曲が見つかりませんでした';
    } catch (error) {
      console.error('iTunes検索に失敗しました:', error);
      results.textContent = '曲を検索できませんでした';
    }
  }

  byId('create-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const date = byId('create-date').value;
    if (!date) return;
    const month = Number(date.slice(5, 7));
    const season = month >= 3 && month <= 5 ? 'spring' : month >= 6 && month <= 8 ? 'summer'
      : month >= 9 && month <= 11 ? 'autumn' : 'winter';
    const rawUrl = byId('create-url').value.trim();
    const music = state.music ? { ...state.music } : null;
    if (music && state.listenPeriod) {
      music.listenPeriod = state.listenPeriod;
      music.listenedTime = formatListenedTime(date, state.listenPeriod);
    }
    const record = {
      id: state.editingId || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date,
      month,
      season,
      style: document.querySelector('input[name="travel-style"]:checked')?.value || 'solo',
      visitStatus: byId('visit-status').value,
      location: state.location ? { ...state.location } : null,
      locationText: state.locationText || (state.location
        ? [state.location.prefecture, state.location.city].filter(Boolean).join(' ')
        : ''),
      weather: state.location?.weather || null,
      memo: byId('create-memo').value,
      photo: state.photo,
      url: /^https?:\/\//i.test(rawUrl) ? rawUrl : '',
      music
    };
    const editingIndex = state.logs.findIndex((log) => String(log.id) === String(state.editingId));
    if (editingIndex >= 0) state.logs[editingIndex] = record;
    else state.logs.push(record);
    saveJson(LOGS_KEY, state.logs);
    setCreateModal(false);
    resetCreateForm(todayText);
    renderCalendar();
    renderTimeline();
    renderMap();
    renderSoundtrack();
  });

  byId('create-date')?.addEventListener('change', renderSelectedMusic);
  byId('create-date').value = todayText;
  byId('oshi-mode').checked = state.settings.oshi;
  byId('oshi-mode').dispatchEvent(new Event('change'));
  byId('oshi-color').value = state.settings.accent || '#5B4B8A';
  setAccent(state.settings.accent || '#5B4B8A');
  applyProfile();
  renderCalendar();
  renderTimeline();
  renderMap();
  renderSoundtrack();
})();
