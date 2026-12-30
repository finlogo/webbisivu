(function () {
  'use strict';
  /* Paikallinen sisältödata (GitHub Pages, ilman Google Sheets -riippuvuutta) */
  const DATA_URL = './tracks.json';

  const root = document.getElementById('tommi-music');
  const $ = selector => root.querySelector(selector);
  const $$ = selector => Array.from(root.querySelectorAll(selector));
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const playerUrl = 'https://finlogo.github.io/soitin/';

  /* Tietokuplan avaaminen ja sulkeminen */
  const aboutToggle = $('#about-toggle');
  const aboutPopover = $('#about-popover');

  function setAbout(open) {
    aboutPopover.hidden = !open;
    aboutToggle.setAttribute('aria-expanded', String(open));
  }

  aboutToggle.addEventListener('click', () => setAbout(aboutPopover.hidden));
  $('#about-close').addEventListener('click', () => setAbout(false));
  document.addEventListener('pointerdown', event => {
    if (!aboutPopover.hidden && !$('.about-wrap').contains(event.target)) setAbout(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !aboutPopover.hidden) {
      setAbout(false);
      aboutToggle.focus();
    }
  });

  /* Ikonit info-laatikon otsikoihin */
  const NC_ICON = '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h3l2-6 3 12 3-15 3 18 2-9h4"/></svg>';
  const PEL_ICONS = {
    energinen: '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2 5 14h7l-2 9 10-13h-7l1-8Z"/></svg>',
    rokkaava: '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 19 8-8m-4-3 7-5 4 4-5 7-4-2-3 4-4-4 4-4Z"/><circle cx="17" cy="6" r="1"/></svg>',
    melodinen: '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 18V5l10-2v13M10 9l10-2"/><ellipse cx="7" cy="19" rx="3" ry="2"/><ellipse cx="17" cy="17" rx="3" ry="2"/></svg>',
    lumoava: '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/></svg>'
  };
  const LN_ICONS = [
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3M8 14h.01M16 14h.01"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 18h16M6 18V9M10 18V9M14 18V9M18 18V9M12 3 4 9h16l-8-6Z"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
    '<svg class="ln-title-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>'
  ];
  const PEL_LABELS = { energinen: 'Energinen', rokkaava: 'Rokkaava', melodinen: 'Melodinen', lumoava: 'Lumoava' };
  const PEL_LABELS_EN = { energinen: 'Energetic', rokkaava: 'Rock', melodinen: 'Melodic', lumoava: 'Choir' };

  let lang = 'fi';
  try {
    const qp = new URLSearchParams(window.location.search).get('lang');
    if (qp === 'en' || qp === 'fi') lang = qp;
    else {
      const saved = window.localStorage && window.localStorage.getItem('tv_music_lang');
      if (saved === 'en' || saved === 'fi') lang = saved;
    }
  } catch (e) {}

  const I18N = {
    fi: {
      brand: 'TOMMI VÄNNINEN | MUSIIKKI × AI',
      pageTitle: 'Tommi Vänninen | Musiikki × AI',
      aboutClose: 'Sulje tietokupla',
      videoSoon: 'Video tulossa YouTubeen',
      noRadio: 'Ei saatavilla perusversiona',
      emptyPlPel: 'Pelipäivä-soittolistan linkkiä ei ole vielä lisätty',
      emptyPlCourier: 'Night Courier -soittolistan linkkiä ei ole vielä lisätty',
      emptyPlLondon: 'London Nights -soittolistan linkkiä ei ole vielä lisätty',
      navAlbums: 'Albumit',
      navCourier: 'Night Courier -kappaleet',
      navLondon: 'London Nights -kappaleet',
      navPel: 'Pelipäivän versiot',
      prevTrack: 'Edellinen kappale',
      nextTrack: 'Seuraava kappale',
      prevVer: 'Edellinen versio',
      nextVer: 'Seuraava versio',
      h1: 'Tervetuloa musiikkimatkalle!',
      aboutBtn: 'Tietoa musiikkisivustosta',
      aboutP1: 'Tällä sivulla julkaisen tekoälyavusteisesti tekemiäni albumeita, tarinallisia kokonaisuuksia ja kappaleiden eri tulkintoja.',
      aboutP2: 'Uudet työkalut antavat mahdollisuuden viedä musiikilliset ideat, muistot ja vaikutteet pidemmälle kuin koskaan aiemmin — yksittäisestä kappaleesta aina valmiiksi levyksi. Tervetuloa kuuntelemaan!',
      comingSoon: 'Tulossa',
      toggleOpen: 'Piilota',
      toggleClosed: 'Tyyli & tarina',
      styleLbl: 'Musiikillinen tyyli',
      storyLbl: 'Tarina & tunnelma',
      durLbl: 'Kesto',
      playPl: '▶ Soita soittolista',
      activePl: '✓ Soittolista',
      openYt: 'Avaa YouTubessa ↗',
      plSoon: 'Soittolista tulossa',
      footer: '© 2027 Tommi Vänninen | Musiikki',
      ncSide: 'Night Courier Saga osat I-IV',
      lnSide1Pc: 'Kappaleet 01–05',
      lnSide1Mob: 'Kappaleet 01–10',
      lnSide2: 'Kappaleet 06–10',
      pelSide1: 'Perusversiot',
      pelSide2: 'Pitkäversiot',
      radioLbl: 'perusversio',
      extLbl: 'pitkäversio',
      heads: {
        courier: [
          'Neljä instrumentaalista kappaletta, joita yhdistää sama tunnistettava pääsävelmä. Kokonaisuus yhdistelee 80-luvun syntikkapohjaista poppia, tummia ja jännitteisiä elektronisia sävyjä sekä sinfonista finaalia — jokainen osa tuo yön tunnelmaan oman tyylinsä.',
          'Elokuvallinen tarina kulkee auringonlaskusta sateisten katujen kiihkeään sykkeeseen ja yön pimeiden tuntien sekä aamunkoiton jännityksen kautta auringonnousun maaliin. Neljä kappaletta. Yksi yö. Yksi matka.'
        ],
        london: [
          'Levy on tehty hyödyntäen erilaisia brittiläisen pubimusiikin, folkin ja akustisen countryn tyylejä. Vauhdikkaat pubikappaleet ja kiireettömät balladit vuorottelevat, ja yhteinen akustinen soundi sekä lämmin lauluääni kuljettavat iltaa eteenpäin.',
          'Kymmenen tarinaa perinteisistä pitkän viikonlopun jalkapallomatkoista Lontooseen. Kappaleet vievät pelipäivien futiskohtaamisista ja viikonlopun tapahtumista kaupungin sykkeeseen sekä pubitunnelman aistimiseen ennen kotiinlähtöä.'
        ],
        pelipaiva: [
          'Sama Jokerit-henkinen kappale herää eloon neljänä erilaisena musiikillisena tulkintana — energisestä rave-trancesta ja areenarockista aina melodiseen tranceen ja juhlalliseen kuoroversioon. Tarjolla on sekä napakoita perus- että pitkäversioita.',
          'Pelipäivän odotusta, punakeltaista fiilistä ja oikean tunnelman hakemista ennen kiekon pudotusta. Tehty jokerikannattajalle kuunneltavaksi silloin, kun pelipäivä kutsuu — valitse alta juuri sen illan tunnelmaan sopiva versio.'
        ]
      },
      plInfo: {
        pelTitle: 'Pelipäivä – Koko soittolista',
        pelMob: 'Koko soittolista',
        pelDesc: 'Kaikki Pelipäivä-kappaleen tyyliversiot peräkkäin samassa soittimessa. Voit vaihtaa versiota soittimen yläkulman listakuvakkeesta tai klikkaamalla yllä olevaa versiolistaa.',
        pelInfo: 'Jokerit -kannattajaversiot',
        pelDur: 'Kaikki versiot',
        ncTitle: 'Night Courier – Koko soittolista',
        ncMob: 'Koko soittolista (01–04)',
        ncDesc: 'Kaikki neljä Night Courier -saagan osaa peräkkäin samassa soittimessa. Voit vaihtaa kappaletta soittimen yläkulman listakuvakkeesta tai klikkaamalla yllä olevaa kappalelistaa.',
        ncInfo: 'Osat I–IV',
        lnTitle: 'London Nights – Koko soittolista',
        lnMob: 'Koko soittolista (01–10)',
        lnDesc: 'Kaikki kymmenen London Nights -albumin kappaletta peräkkäin samassa soittimessa. Voit vaihtaa kappaletta soittimen yläkulman listakuvakkeesta tai klikkaamalla yllä olevaa kappalelistaa.',
        lnInfo: 'Kappaleet 01–10'
      }
    },
    en: {
      brand: 'TOMMI VÄNNINEN | MUSIC × AI',
      pageTitle: 'Tommi Vänninen | Music × AI',
      aboutClose: 'Close info popup',
      videoSoon: 'Video coming to YouTube',
      noRadio: 'Not available as Radio Edit',
      emptyPlPel: 'Pelipäivä playlist link has not been added yet',
      emptyPlCourier: 'Night Courier playlist link has not been added yet',
      emptyPlLondon: 'London Nights playlist link has not been added yet',
      navAlbums: 'Albums',
      navCourier: 'Night Courier tracks',
      navLondon: 'London Nights tracks',
      navPel: 'Pelipäivä versions',
      prevTrack: 'Previous track',
      nextTrack: 'Next track',
      prevVer: 'Previous version',
      nextVer: 'Next version',
      h1: 'Welcome to the Musical Journey!',
      aboutBtn: 'About this Music Site',
      aboutP1: 'On this site I share AI-assisted albums, story-driven concept releases, and alternate musical interpretations of my songs.',
      aboutP2: 'Modern tools make it possible to take musical ideas, memories, and influences further than ever before — from a single song to a complete album. Welcome and enjoy listening!',
      comingSoon: 'Coming Soon',
      toggleOpen: 'Hide',
      toggleClosed: 'Style & Story',
      styleLbl: 'Musical Style',
      storyLbl: 'Story & Mood',
      durLbl: 'Duration',
      playPl: '▶ Play Playlist',
      activePl: '✓ Playlist',
      openYt: 'Open on YouTube ↗',
      plSoon: 'Playlist Coming Soon',
      footer: '© 2027 Tommi Vänninen | Music',
      ncSide: 'Night Courier Saga Parts I–IV',
      lnSide1Pc: 'Tracks 01–05',
      lnSide1Mob: 'Tracks 01–10',
      lnSide2: 'Tracks 06–10',
      pelSide1: 'Radio Edits',
      pelSide2: 'Extended Versions',
      radioLbl: 'Radio Edit',
      extLbl: 'Extended',
      heads: {
        courier: [
          'Four instrumental tracks united by one recognizable main theme. The album blends 80s synth-driven pop, dark and suspenseful electronic textures, and a symphonic finale — each chapter bringing its own color to the night.',
          'A cinematic journey from sunset into rain-slicked city streets, through the dark hours of a harbor blackout and pre-dawn tension, all the way to the sunrise finish line. Four tracks. One night. One journey.'
        ],
        london: [
          'Built around classic British pub music, folk, and acoustic country styles. Lively pub anthems alternate with unhurried ballads, held together by a warm acoustic sound and storytelling vocals that carry the evening forward.',
          'Ten stories from long-weekend football trips to London — capturing matchday encounters, city highlights, and the unmistakable atmosphere of neighborhood pubs before heading back home.'
        ],
        pelipaiva: [
          'One Finnish ice hockey game-day song for Jokerit Helsinki fans, reimagined in four distinct musical styles — from energetic rave trance and arena rock to melodic trance and a grand choir version, in both radio and extended edits.',
          'Game-day anticipation, red-and-yellow spirit, and getting into the right mood before puck drop. Made for Jokerit fans whenever matchday calls — pick the version below that fits the night.'
        ]
      },
      plInfo: {
        pelTitle: 'Pelipäivä – Full Playlist',
        pelMob: 'Full Playlist',
        pelDesc: 'All stylistic versions of Pelipäivä back to back in the same player. Switch tracks using the playlist icon in the player corner or by clicking the version list above.',
        pelInfo: 'Jokerit Fan Versions',
        pelDur: 'All versions',
        ncTitle: 'Night Courier – Full Playlist',
        ncMob: 'Full Playlist (01–04)',
        ncDesc: 'All four chapters of the Night Courier saga back to back in the same player. Switch tracks using the playlist icon in the player corner or by clicking the tracklist above.',
        ncInfo: 'Parts I–IV',
        lnTitle: 'London Nights – Full Playlist',
        lnMob: 'Full Playlist (01–10)',
        lnDesc: 'All ten tracks of the London Nights album back to back in the same player. Switch tracks using the playlist icon in the player corner or by clicking the tracklist above.',
        lnInfo: 'Tracks 01–10'
      }
    }
  };
  function T() { return I18N[lang] || I18N.fi; }

  /* Albumi- ja asetusdata (ladataan tiedostosta tracks.json) */
  const settings = {};
  const pel = {};
  const courier = [];
  const london = [];

  let album = 'london';
  let style = 'energinen';
  let edit = 'extended';
  let episode = 0;
  let courierPlaylistMode = false;
  let pelPlaylistMode = false;
  let londonPlaylistMode = false;
  let londonIdx = 0;

  function put(id, value) {
    const el = $('#' + id);
    if (el) el.textContent = value;
  }

  function putHeading(id, iconSvg, text) {
    const el = $('#' + id);
    if (!el) return;
    el.replaceChildren();
    const wrap = document.createElement('span');
    wrap.className = 'ln-title-icon-wrap';
    wrap.innerHTML = iconSvg;
    const label = document.createElement('span');
    label.textContent = text;
    el.append(wrap, label);
  }

  function extractPlaylistId(url) {
    if (!url) return '';
    try {
      return new URL(url).searchParams.get('list') || '';
    } catch (_) {
      const m = String(url).match(/[?&]list=([^&]+)/);
      return m ? decodeURIComponent(m[1]) : '';
    }
  }

  function renderPlaylistButton(wrapId, url, emptyTitle, options) {
    const wrap = $('#' + wrapId);
    if (!wrap) return;
    wrap.replaceChildren();
    if (url) {
      const listId = extractPlaylistId(url);
      if (options && options.btnId && listId) {
        const row = document.createElement('div');
        row.className = 'playlist-actions';
        const isActive = Boolean(options.getActive && options.getActive());
        const embedBtn = document.createElement('button');
        embedBtn.type = 'button';
        embedBtn.id = options.btnId;
        embedBtn.className = 'playlist-embed-btn';
        embedBtn.setAttribute('aria-pressed', String(isActive));
        embedBtn.textContent = isActive ? T().activePl : T().playPl;
        embedBtn.addEventListener('click', () => {
          if (options.onToggle) options.onToggle();
        });
        const link = document.createElement('a');
        link.className = 'playlist';
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = T().openYt;
        row.append(embedBtn, link);
        wrap.append(row);
      } else {
        const link = document.createElement('a');
        link.className = 'playlist';
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = T().openYt;
        wrap.append(link);
      }
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'courier-playlist';
      btn.disabled = true;
      btn.title = emptyTitle;
      btn.textContent = T().plSoon;
      wrap.append(btn);
    }
  }

  function applySettings() {
    const ver = $('#site-version');
    if (ver) {
      ver.replaceChildren(
        document.createTextNode(settings.versio || ''),
        document.createElement('br'),
        document.createTextNode(settings.pvm || '')
      );
    }
    renderPlaylistButton('pel-playlist-wrap', settings.pel_soittolista, T().emptyPlPel, {
      btnId: 'pel-playlist-embed-btn',
      getActive: () => pelPlaylistMode,
      onToggle: () => { pelPlaylistMode = !pelPlaylistMode; updatePel(); }
    });
    renderPlaylistButton('courier-playlist-wrap', settings.courier_soittolista, T().emptyPlCourier, {
      btnId: 'courier-playlist-embed-btn',
      getActive: () => courierPlaylistMode,
      onToggle: () => { courierPlaylistMode = !courierPlaylistMode; updateCourier(); }
    });
    renderPlaylistButton('london-playlist-wrap', settings.london_soittolista, T().emptyPlLondon, {
      btnId: 'london-playlist-embed-btn',
      getActive: () => londonPlaylistMode,
      onToggle: () => { londonPlaylistMode = !londonPlaylistMode; updateLondon(); }
    });
    put('courier-story-text', (lang === 'en' && settings.courier_tarina_en) ? settings.courier_tarina_en : (settings.courier_tarina || ''));
    put('london-story-text', (lang === 'en' && settings.london_tarina_en) ? settings.london_tarina_en : (settings.london_tarina || ''));
  }

  function isMobileLayout() {
    return root.clientWidth > 0
      ? root.clientWidth <= 500
      : window.matchMedia('(max-width:500px)').matches;
  }

  function video(element, id, title) {
    const nextId = id || '';
    const key = nextId ? nextId + ':' + lang : '';
    if (key && element.dataset.videoId === key && element.querySelector('iframe')) return;
    element.dataset.videoId = key;
    element.replaceChildren();
    waveSetPlaying(false);
    if (!nextId) {
      const box = document.createElement('div');
      box.className = 'placeholder';
      const heading = document.createElement('strong');
      heading.textContent = title;
      const note = document.createElement('span');
      note.textContent = T().videoSoon;
      box.append(heading, note);
      element.append(box);
      return;
    }
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    if (isIOS) {
      frame.src = playerUrl + '?v=' + encodeURIComponent(nextId) + '&hl=' + encodeURIComponent(lang);
    } else {
      const originParam = (window.location.origin && window.location.origin !== 'null')
        ? '&origin=' + encodeURIComponent(window.location.origin)
        : '';
      frame.src = 'https://www.youtube.com/embed/' + encodeURIComponent(nextId) + '?playsinline=1&enablejsapi=1&hl=' + encodeURIComponent(lang) + originParam;
      frame.addEventListener('load', () => subscribeYtEvents(frame));
    }
    element.append(frame);
  }

  function videoPlaylist(element, listId, title) {
    const key = 'pl:' + (listId || '') + ':' + lang;
    if (listId && element.dataset.videoId === key && element.querySelector('iframe')) return;
    element.dataset.videoId = key;
    element.replaceChildren();
    if (!listId) return;
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    frame.src = playerUrl + '?list=' + encodeURIComponent(listId) + '&hl=' + encodeURIComponent(lang);
    element.append(frame);
  }

  function syncPelButtons() {
    const listId = extractPlaylistId(settings.pel_soittolista);
    const activePlaylist = Boolean(pelPlaylistMode && listId);
    $$('.pel-track-btn').forEach(btn => {
      const s = btn.dataset.pelStyle;
      const e = btn.dataset.pelEdit;
      const item = pel[s] && pel[s][e];
      const avail = item ? item.available !== false : false;
      btn.disabled = !avail;
      if (!avail) btn.title = T().noRadio;
      else btn.removeAttribute('title');
      const nameEl = btn.querySelector('.ln-name');
      if (nameEl) {
        const sLbl = (lang === 'en' ? PEL_LABELS_EN[s] : PEL_LABELS[s]) || s;
        const eLbl = e === 'extended' ? T().extLbl : T().radioLbl;
        nameEl.textContent = sLbl + ' - ' + eLbl;
      }
      const durEl = btn.querySelector('.ln-dur');
      if (durEl) durEl.textContent = avail && item.time ? item.time : '—';
      btn.setAttribute('aria-pressed', String(!activePlaylist && s === style && e === edit));
    });
  }

  function updatePel() {
    if (!pel[style]) return;
    const selected = pel[style];
    if (!selected) return;
    if (selected[edit].available === false) edit = 'extended';
    syncPelButtons();
    const listId = extractPlaylistId(settings.pel_soittolista);
    const activePlaylist = Boolean(pelPlaylistMode && listId);
    const embedBtn = $('#pel-playlist-embed-btn');
    if (embedBtn) {
      embedBtn.setAttribute('aria-pressed', String(activePlaylist));
      embedBtn.textContent = activePlaylist ? T().activePl : T().playPl;
    }
    if (activePlaylist) {
      putHeading('pel-title', PEL_ICONS.energinen, T().plInfo.pelTitle);
      put('pel-mobile-heading', T().plInfo.pelMob);
      put('pel-desc', T().plInfo.pelDesc);
      put('pel-info', T().plInfo.pelInfo);
      put('pel-genre', 'Trance / Rock / Choir');
      put('pel-bpm', '139–150');
      put('pel-duration', T().plInfo.pelDur);
      waveSetTrackBpm(142);
      waveSetPlaying(true);
      videoPlaylist($('#pel-video'), listId, T().plInfo.pelTitle);
      return;
    }
    const track = selected[edit];
    const styleLabel = (lang === 'en' ? PEL_LABELS_EN[style] : PEL_LABELS[style]) || selected.name;
    const editLabel = edit === 'extended' ? T().extLbl : T().radioLbl;
    const fullHeading = styleLabel + ' - ' + editLabel;
    putHeading('pel-title', PEL_ICONS[style] || PEL_ICONS.energinen, fullHeading);
    put('pel-mobile-heading', fullHeading);
    const pelTxt = (lang === 'en' && selected.textEn) ? selected.textEn : selected.text;
    const pelMob = (lang === 'en' && selected.mobileEn) ? selected.mobileEn : (lang === 'en' ? pelTxt : (selected.mobile || selected.text));
    put('pel-desc', isMobileLayout() ? pelMob : pelTxt);
    put('pel-info', lang === 'en' ? 'Jokerit Fan Edition' : (selected.info || 'Jokerit -kannattajaversio'));
    put('pel-genre', selected.genre || selected.name);
    put('pel-bpm', track.bpm);
    put('pel-duration', track.time);
    waveSetTrackBpm(track.bpm);
    video($('#pel-video'), track.id, 'Pelipäivä – ' + fullHeading);
  }

  function updateCourier() {
    if (!courier[episode]) return;
    const track = courier[episode];
    if (!track) return;
    const listId = extractPlaylistId(settings.courier_soittolista);
    const activePlaylist = Boolean(courierPlaylistMode && listId);
    $$('[data-episode]').forEach(btn => {
      const idx = Number(btn.dataset.episode);
      const t = courier[idx];
      if (t) {
        const nEl = btn.querySelector('.ln-name');
        const dEl = btn.querySelector('.ln-dur');
        if (nEl) nEl.textContent = t.name + ' (' + (t.info || '') + ')';
        if (dEl) dEl.textContent = t.time || '';
      }
      btn.setAttribute('aria-pressed', String(!activePlaylist && idx === episode));
    });
    const embedBtn = $('#courier-playlist-embed-btn');
    if (embedBtn) {
      embedBtn.setAttribute('aria-pressed', String(activePlaylist));
      embedBtn.textContent = activePlaylist ? T().activePl : T().playPl;
    }
    if (activePlaylist) {
      putHeading('courier-title', NC_ICON, T().plInfo.ncTitle);
      put('courier-mobile-heading', T().plInfo.ncMob);
      put('courier-desc', T().plInfo.ncDesc);
      put('courier-info', T().plInfo.ncInfo);
      put('courier-genre', 'Synthwave / Synth-Pop');
      put('courier-bpm', '112–133');
      put('courier-duration', '15:37');
      waveSetTrackBpm(122);
      waveSetPlaying(true);
      videoPlaylist($('#courier-video'), listId, T().plInfo.ncTitle);
      return;
    }
    const num = String(episode + 1).padStart(2, '0');
    const partLabel = track.info || ('Part ' + (['I', 'II', 'III', 'IV'][episode] || (episode + 1)));
    putHeading('courier-title', NC_ICON, num + '. ' + track.name);
    put('courier-mobile-heading', num + ' · ' + track.name);
    put('courier-desc', (lang === 'en' && track.descriptionEn) ? track.descriptionEn : track.description);
    put('courier-info', partLabel);
    put('courier-genre', track.genre || 'Synthwave');
    put('courier-bpm', track.bpm);
    put('courier-duration', track.time);
    waveSetTrackBpm(track.bpm);
    video($('#courier-video'), track.videoId || '', track.name);
  }

  function updateLondon() {
    if (!london[londonIdx]) return;
    const track = london[londonIdx];
    if (!track) return;
    const listId = extractPlaylistId(settings.london_soittolista);
    const activePlaylist = Boolean(londonPlaylistMode && listId);
    $$('[data-london]').forEach(btn => {
      const idx = Number(btn.dataset.london);
      const t = london[idx];
      if (t) {
        const nEl = btn.querySelector('.ln-name');
        const dEl = btn.querySelector('.ln-dur');
        if (nEl) nEl.textContent = t.name;
        if (dEl) dEl.textContent = t.time || '';
      }
      btn.setAttribute('aria-pressed', String(!activePlaylist && idx === londonIdx));
    });
    const embedBtn = $('#london-playlist-embed-btn');
    if (embedBtn) {
      embedBtn.setAttribute('aria-pressed', String(activePlaylist));
      embedBtn.textContent = activePlaylist ? T().activePl : T().playPl;
    }
    if (activePlaylist) {
      putHeading('london-title', LN_ICONS[0], T().plInfo.lnTitle);
      put('london-mobile-heading', T().plInfo.lnMob);
      put('london-desc', T().plInfo.lnDesc);
      put('london-info', T().plInfo.lnInfo);
      put('london-genre', 'British Folk & Pub Rock');
      put('london-bpm', '90–112');
      put('london-duration', '48:11');
      waveSetTrackBpm(105);
      waveSetPlaying(true);
      videoPlaylist($('#london-video'), listId, T().plInfo.lnTitle);
      return;
    }
    const num = String(londonIdx + 1).padStart(2, '0');
    putHeading('london-title', LN_ICONS[londonIdx] || LN_ICONS[4], num + '. ' + track.name);
    put('london-mobile-heading', num + ' · ' + track.name);
    const lnTxt = (lang === 'en' && track.textEn) ? track.textEn : track.text;
    const lnMob = (lang === 'en' && track.mobileEn) ? track.mobileEn : (lang === 'en' ? lnTxt : (track.mobile || track.text));
    put('london-desc', isMobileLayout() ? lnMob : lnTxt);
    put('london-info', (lang === 'en' && track.infoEn) ? track.infoEn : (track.info || ''));
    put('london-genre', track.genre || '');
    put('london-bpm', track.bpm || '');
    put('london-duration', track.time || '');
    waveSetTrackBpm(track.bpm);
    video($('#london-video'), track.videoId || '', num + '. ' + track.name);
  }

  function selectAlbum(next) {
    if (album === next) return;
    const previous = album;
    album = next;
    studioSetAlbum(album);
    $$('[data-album]').forEach(button => {
      button.setAttribute('aria-selected', String(button.dataset.album === album));
    });
    $$('[data-panel]').forEach(panel => {
      panel.hidden = panel.dataset.panel !== album;
    });
    waveSetPlaying(false);
    if (previous === 'pelipaiva') $('#pel-video').replaceChildren();
    else if (previous === 'london') $('#london-video').replaceChildren();
    else $('#courier-video').replaceChildren();

    if (album === 'pelipaiva') updatePel();
    else if (album === 'london') updateLondon();
    else updateCourier();
  }

  /* Datan haku paikallisesta tracks.json-tiedostosta */
  async function loadTracks() {
    try {
      const res = await fetch(DATA_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();

      if (data.settings && typeof data.settings === 'object') {
        Object.assign(settings, data.settings);
      }
      if (data.pelipaiva && typeof data.pelipaiva === 'object') {
        Object.keys(data.pelipaiva).forEach(key => {
          pel[key] = data.pelipaiva[key];
        });
      }
      if (Array.isArray(data.courier)) {
        courier.length = 0;
        data.courier.forEach(item => courier.push(item));
      }
      if (Array.isArray(data.london)) {
        london.length = 0;
        data.london.forEach(item => london.push(item));
      }

      applyLanguage();
      $('#pel-video').replaceChildren();
      $('#courier-video').replaceChildren();
      if (album === 'pelipaiva') updatePel();
      else if (album === 'london') updateLondon();
      else updateCourier();
    } catch (err) {
      console.error('Virhe tracks.json-tiedoston latauksessa:', err);
    }
  }

  $$('[data-album]').forEach(button => {
    button.addEventListener('click', () => selectAlbum(button.dataset.album));
  });

  $$('.pel-track-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const nextS = btn.dataset.pelStyle;
      const nextE = btn.dataset.pelEdit;
      if (!pelPlaylistMode && style === nextS && edit === nextE) return;
      pelPlaylistMode = false;
      style = nextS;
      edit = nextE;
      updatePel();
    });
  });
  function stepPel(delta) {
    pelPlaylistMode = false;
    const order = [
      ['energinen', 'radio'], ['rokkaava', 'radio'], ['melodinen', 'radio'], ['lumoava', 'radio'],
      ['energinen', 'extended'], ['rokkaava', 'extended'], ['melodinen', 'extended'], ['lumoava', 'extended']
    ].filter(([s, e]) => pel[s] && pel[s][e] && pel[s][e].available !== false);
    if (!order.length) return;
    const i = order.findIndex(([s, e]) => s === style && e === edit);
    const next = order[(i + delta + order.length) % order.length];
    style = next[0];
    edit = next[1];
    updatePel();
  }
  $('#pel-prev')?.addEventListener('click', () => stepPel(-1));
  $('#pel-next')?.addEventListener('click', () => stepPel(1));

  $$('[data-episode]').forEach(button => {
    button.addEventListener('click', () => {
      const next = Number(button.dataset.episode);
      if (!courierPlaylistMode && episode === next) return;
      courierPlaylistMode = false;
      episode = next;
      updateCourier();
    });
  });
  $('#nc-prev')?.addEventListener('click', () => {
    courierPlaylistMode = false;
    episode = (episode - 1 + courier.length) % courier.length;
    updateCourier();
  });
  $('#nc-next')?.addEventListener('click', () => {
    courierPlaylistMode = false;
    episode = (episode + 1) % courier.length;
    updateCourier();
  });

  $$('[data-london]').forEach(button => {
    button.addEventListener('click', () => {
      const next = Number(button.dataset.london);
      if (!londonPlaylistMode && londonIdx === next) return;
      londonPlaylistMode = false;
      londonIdx = next;
      updateLondon();
    });
  });
  $('#ln-prev')?.addEventListener('click', () => {
    londonPlaylistMode = false;
    londonIdx = (londonIdx - 1 + london.length) % london.length;
    updateLondon();
  });
  $('#ln-next')?.addEventListener('click', () => {
    londonPlaylistMode = false;
    londonIdx = (londonIdx + 1) % london.length;
    updateLondon();
  });

  /* Alkurenderöinti tehdään kun tracks.json on ladattu */
  $$('.album-head .album-heading').forEach(heading => {
    heading.addEventListener('click', () => {
      if (!isMobileLayout()) return;
      const head = heading.closest('.album-head');
      const btn = heading.querySelector('.album-copy-toggle');
      if (!head || !btn) return;
      const open = head.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      const lbl = btn.querySelector('.toggle-txt');
      if (lbl) lbl.textContent = open ? T().toggleOpen : T().toggleClosed;
    });
  });

  function applyLanguage(nextLang) {
    if (nextLang === 'fi' || nextLang === 'en') {
      lang = nextLang;
      try { window.localStorage && window.localStorage.setItem('tv_music_lang', lang); } catch (e) {}
    }
    document.documentElement.lang = lang;
    const t = T();
    document.title = t.pageTitle;
    if (aboutToggle) { aboutToggle.setAttribute('aria-label', t.aboutBtn); aboutToggle.title = t.aboutBtn; }
    const abClose = $('#about-close'); if (abClose) abClose.setAttribute('aria-label', t.aboutClose);
    const tabNav = $('.album-tabs'); if (tabNav) tabNav.setAttribute('aria-label', t.navAlbums);
    const ncNav = $('.nc-tracks'); if (ncNav) ncNav.setAttribute('aria-label', t.navCourier);
    const lnNav = $('.london-tracks'); if (lnNav) lnNav.setAttribute('aria-label', t.navLondon);
    const pelNav = $('.pel-tracks'); if (pelNav) pelNav.setAttribute('aria-label', t.navPel);
    const ncPrev = $('#nc-prev'); if (ncPrev) ncPrev.setAttribute('aria-label', t.prevTrack);
    const ncNext = $('#nc-next'); if (ncNext) ncNext.setAttribute('aria-label', t.nextTrack);
    const lnPrev = $('#ln-prev'); if (lnPrev) lnPrev.setAttribute('aria-label', t.prevTrack);
    const lnNext = $('#ln-next'); if (lnNext) lnNext.setAttribute('aria-label', t.nextTrack);
    const pelPrev = $('#pel-prev'); if (pelPrev) pelPrev.setAttribute('aria-label', t.prevVer);
    const pelNext = $('#pel-next'); if (pelNext) pelNext.setAttribute('aria-label', t.nextVer);
    $$('.lang-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const brand = $('#site-brand'); if (brand) brand.textContent = t.brand;
    const h1 = $('.opening h1'); if (h1) h1.textContent = t.h1;
    const abLbl = $('.about-label'); if (abLbl) abLbl.textContent = t.aboutBtn;
    const abHead = $('.about-head strong'); if (abHead) abHead.textContent = t.aboutBtn;
    const abPs = $$('#about-popover p');
    if (abPs[0]) abPs[0].textContent = t.aboutP1;
    if (abPs[1]) abPs[1].textContent = t.aboutP2;
    const disTab = $('.album-tab[disabled]'); if (disTab) disTab.textContent = t.comingSoon;
    $$('.album-head').forEach(head => {
      const open = head.classList.contains('is-open');
      const lbl = head.querySelector('.toggle-txt');
      if (lbl) lbl.textContent = open ? t.toggleOpen : t.toggleClosed;
      const bLbls = head.querySelectorAll('.head-box-label');
      if (bLbls[0]) bLbls[0].textContent = t.styleLbl;
      if (bLbls[1]) bLbls[1].textContent = t.storyLbl;
      const ps = head.querySelectorAll('.head-box p');
      const key = head.classList.contains('courier') ? 'courier' : (head.classList.contains('london') ? 'london' : 'pelipaiva');
      if (ps[0] && t.heads[key]) ps[0].textContent = t.heads[key][0];
      if (ps[1] && t.heads[key]) ps[1].textContent = t.heads[key][1];
    });
    const ncLbl = $('.nc-tracks .ln-side-label'); if (ncLbl) ncLbl.textContent = t.ncSide;
    const lnPc = $('.ln-label-pc'); if (lnPc) lnPc.textContent = t.lnSide1Pc;
    const lnMob = $('.ln-label-mob'); if (lnMob) lnMob.textContent = t.lnSide1Mob;
    const lnSides = $$('.london-tracks .ln-side-label'); if (lnSides[1]) lnSides[1].textContent = t.lnSide2;
    const pelSides = $$('.pel-tracks .ln-side-label');
    if (pelSides[0]) pelSides[0].textContent = t.pelSide1;
    if (pelSides[1]) pelSides[1].textContent = t.pelSide2;
    $$('.stats .stat small').forEach(s => { if (s.textContent === 'Kesto' || s.textContent === 'Duration') s.textContent = t.durLbl; });
    const foot = $('footer'); if (foot) foot.textContent = t.footer;
    applySettings();
    syncPelButtons();
    if (album === 'pelipaiva') updatePel();
    else if (album === 'london') updateLondon();
    else updateCourier();
  }

  $$('.lang-btn').forEach(b => b.addEventListener('click', () => applyLanguage(b.dataset.lang)));
  loadTracks();

  function syncMobileDesc() {
    const selectedPel = pel[style];
    if (selectedPel && !pelPlaylistMode) {
      const pelTxt = (lang === 'en' && selectedPel.textEn) ? selectedPel.textEn : selectedPel.text;
      const pelMob = (lang === 'en' && selectedPel.mobileEn) ? selectedPel.mobileEn : (lang === 'en' ? pelTxt : (selectedPel.mobile || selectedPel.text));
      put('pel-desc', isMobileLayout() ? pelMob : pelTxt);
    }
    const selectedLn = london[londonIdx];
    if (selectedLn && !londonPlaylistMode) {
      const lnTxt = (lang === 'en' && selectedLn.textEn) ? selectedLn.textEn : selectedLn.text;
      const lnMob = (lang === 'en' && selectedLn.mobileEn) ? selectedLn.mobileEn : (lang === 'en' ? lnTxt : (selectedLn.mobile || selectedLn.text));
      put('london-desc', isMobileLayout() ? lnMob : lnTxt);
    }
  }

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncMobileDesc).observe(root);
  } else {
    const mobileQuery = window.matchMedia('(max-width:500px)');
    mobileQuery.addEventListener?.('change', syncMobileDesc);
  }

  /* === Yläbannerin animoitu ääniaalto (60 BPM lepotila -> kappaleen BPM toistossa) === */
  const IDLE_BPM = 60;
  let waveTrackBpm = 100;
  let waveIsPlaying = false;
  let waveEnabled = true;

  function parseBpmValue(raw) {
    if (typeof raw === 'number' && isFinite(raw) && raw >= 40 && raw <= 220) return raw;
    const m = String(raw || '').match(/\d+(?:[.,]\d+)?/);
    if (!m) return 100;
    const v = parseFloat(m[0].replace(',', '.'));
    return (isFinite(v) && v >= 40 && v <= 220) ? v : 100;
  }
  function waveSetTrackBpm(raw) { waveTrackBpm = parseBpmValue(raw); }
  function waveSetPlaying(playing) { waveIsPlaying = Boolean(playing); }

  function subscribeYtEvents(frame) {
    const ping = () => {
      try {
        if (!frame || !frame.contentWindow) return;
        frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), 'https://www.youtube.com');
        frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }), 'https://www.youtube.com');
      } catch (_) {}
    };
    ping();
    setTimeout(ping, 450);
  }

  window.addEventListener('message', event => {
    if (event.origin !== 'https://www.youtube.com' && event.origin !== 'https://www.youtube-nocookie.com') return;
    let msg = event.data;
    if (typeof msg === 'string') {
      try { msg = JSON.parse(msg); } catch (_) { return; }
    }
    if (!msg || typeof msg !== 'object') return;
    let state = null;
    if (msg.event === 'onStateChange' && typeof msg.info === 'number') state = msg.info;
    else if (msg.event === 'infoDelivery' && msg.info && typeof msg.info.playerState === 'number') state = msg.info.playerState;
    if (state === 1) waveSetPlaying(true);
    else if (state === 0 || state === 2 || state === -1) waveSetPlaying(false);
  });

  let studioTargetAlbum = album;
  function studioSetAlbum(nextAlbum) {
    if (nextAlbum === 'london' || nextAlbum === 'courier' || nextAlbum === 'pelipaiva') {
      studioTargetAlbum = nextAlbum;
    }
  }

  (function initStudioFx() {
    const canvas = $('#header-fx');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CW = 1876, CH = 320;
    const THEMES = {
      london: {
        wall:     [96, 150, 245],
        overhead: [120, 176, 255],
        ledLow:   [110, 176, 255],
        ledMid:   [238, 186, 92],
        ledPeak:  [214, 84, 108],
        btn:      [120, 176, 255]
      },
      courier: {
        wall:     [230, 58, 201],
        overhead: [34, 211, 238],
        ledLow:   [34, 211, 238],
        ledMid:   [129, 140, 248],
        ledPeak:  [230, 58, 201],
        btn:      [34, 211, 238]
      },
      pelipaiva: {
        wall:     [207, 33, 44],
        overhead: [241, 213, 61],
        ledLow:   [241, 213, 61],
        ledMid:   [238, 132, 46],
        ledPeak:  [220, 42, 54],
        btn:      [241, 213, 61]
      }
    };

    function cloneTheme(t) {
      return {
        wall: t.wall.slice(),
        overhead: t.overhead.slice(),
        ledLow: t.ledLow.slice(),
        ledMid: t.ledMid.slice(),
        ledPeak: t.ledPeak.slice(),
        btn: t.btn.slice()
      };
    }
    function lerpRgb(cur, tgt, k) {
      cur[0] += (tgt[0] - cur[0]) * k;
      cur[1] += (tgt[1] - cur[1]) * k;
      cur[2] += (tgt[2] - cur[2]) * k;
    }
    function rgbaStr(c, a) {
      return `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a.toFixed(3)})`;
    }

    const curTheme = cloneTheme(THEMES[studioTargetAlbum] || THEMES.london);

    /* Kattospotit, pöytälamppu ja studion valokeilat (1876x320 koordinaatisto) */
    const SPOTS = [
      { x: 1321, y: 53, rx: 38, ry: 22, phase: 0.0, warm: true },
      { x: 1412, y: 68, rx: 34, ry: 20, phase: 1.7, warm: true },
      { x: 1482, y: 80, rx: 30, ry: 18, phase: 3.1, warm: true }
    ];

    /* Miksauspöydän vasemmalle tasolle upotettu 3D-perspektiiviin lukittu 10-kanavainen LED-tasomittari */
    const METER_COUNT = 10;
    const METER_SEGS = 9;
    const DESK_P0 = [1252.0, 323.0];     /* etuvasen kulma (hieman vasemmalle & 2 lisäriviä etureunaan) */
    const DESK_U  = [106.0, -10.6];      /* nuppirivien suunta (vasen -> oikea) */
    const DESK_V  = [-27.0, -35.0];      /* liukusäätimien syvyyssuunta (etu -> taka) */
    function deskPt(u, v) {
      return [
        DESK_P0[0] + u * DESK_U[0] + v * DESK_V[0],
        DESK_P0[1] + u * DESK_U[1] + v * DESK_V[1]
      ];
    }
    function traceDeskQuad(u0, v0, u1, v1) {
      const a = deskPt(u0, v0), b = deskPt(u1, v0), c = deskPt(u1, v1), d = deskPt(u0, v1);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(d[0], d[1]);
      ctx.closePath();
    }
    const meters = [];
    for (let i = 0; i < METER_COUNT; i++) {
      const u = i / (METER_COUNT - 1);
      const bassW = 0.72 * Math.exp(-Math.pow((u - 0.18) / 0.28, 2)) + 0.18;
      const midW  = 0.65 * Math.exp(-Math.pow((u - 0.56) / 0.28, 2)) + 0.16;
      const hiW   = 0.52 * Math.exp(-Math.pow((u - 0.88) / 0.24, 2)) + 0.14;
      meters.push({ i, u, bassW, midW, hiW, level: 0.18, peak: 0.22 });
    }

    /* Miksauspöydän nuppirivin ja oikean laidan LED-painikkeiden pisteet */
    const KNOBS = [];
    for (let i = 0; i < 11; i++) {
      const u = i / 10;
      KNOBS.push({
        x: 1378 + u * (1564 - 1378),
        y: 286 + u * (268 - 286),
        r: 10.5,
        phase: i * 0.72
      });
    }
    const LED_BTNS = [
      { x: 1592, y: 284, phase: 0.4 },
      { x: 1607, y: 287, phase: 1.9 },
      { x: 1622, y: 292, phase: 3.3 },
      { x: 1636, y: 297, phase: 4.8 }
    ];

    function drawGlow(cx, cy, rx, ry, rgb, peakA) {
      if (peakA <= 0.004) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      grad.addColorStop(0, rgbaStr(rgb, peakA));
      grad.addColorStop(0.48, rgbaStr(rgb, peakA * 0.38));
      grad.addColorStop(1, rgbaStr(rgb, 0));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function beatEnv(f) {
      if (f < 0.14) return Math.pow(Math.sin(0.5 * Math.PI * (f / 0.14)), 1.4);
      return Math.exp(-3.4 * (f - 0.14) / 0.86);
    }

    let currentBpm = IDLE_BPM;
    let energy = 0.42;
    let beatPhase = 0;
    let flowPhase = 0;
    let lastTs = 0;

    function drawFrame(dt) {
      const targetTheme = THEMES[studioTargetAlbum] || THEMES.london;
      const tk = Math.min(1, dt * 3.2);
      lerpRgb(curTheme.wall, targetTheme.wall, tk);
      lerpRgb(curTheme.overhead, targetTheme.overhead, tk);
      lerpRgb(curTheme.ledLow, targetTheme.ledLow, tk);
      lerpRgb(curTheme.ledMid, targetTheme.ledMid, tk);
      lerpRgb(curTheme.ledPeak, targetTheme.ledPeak, tk);
      lerpRgb(curTheme.btn, targetTheme.btn, tk);

      const targetBpm = waveIsPlaying ? waveTrackBpm : IDLE_BPM;
      const targetEnergy = waveIsPlaying ? 1.0 : 0.42;
      const k = Math.min(1, dt * 2.8);
      currentBpm += (targetBpm - currentBpm) * k;
      energy += (targetEnergy - energy) * k;

      beatPhase = (beatPhase + (currentBpm / 60.0) * dt) % 10000;
      flowPhase = (flowPhase + (currentBpm / 100.0) * dt * 1.65) % (Math.PI * 200);

      const kick = beatEnv(beatPhase % 1.0);
      const snare = beatEnv((beatPhase + 0.5) % 1.0);
      const slowBreath = 0.5 + 0.5 * Math.sin(flowPhase * 0.55);

      ctx.clearRect(0, 0, CW, CH);

      /* 1. Studion kattospotit, ylävalo, kulmalamppu ja oikean seinän albumikohtainen korostusvalo */
      for (let s = 0; s < SPOTS.length; s++) {
        const sp = SPOTS[s];
        const b = 0.5 + 0.5 * Math.sin(flowPhase * 0.62 + sp.phase);
        const alpha = (0.10 + 0.11 * b + 0.06 * kick * energy);
        drawGlow(sp.x, sp.y, sp.rx, sp.ry, [255, 240, 212], alpha);
      }
      /* Keskiylävalo soittajien yläpuolella */
      drawGlow(1522, 72, 118, 54, curTheme.overhead, 0.11 + 0.09 * slowBreath + 0.07 * kick * energy);
      /* Vasemman kulman lämmin pöytälamppu */
      drawGlow(1290, 152, 46, 36, [255, 186, 102], 0.09 + 0.06 * (0.5 + 0.5 * Math.sin(flowPhase * 0.48 + 1.2)));
      /* Oikean akustiikkaseinän albumikohtainen korostusvalo */
      drawGlow(1692, 160, 74, 102, curTheme.wall, 0.16 + 0.10 * (0.5 + 0.5 * Math.sin(flowPhase * 0.72 + 2.1)) + 0.09 * snare * energy);

      /* 2. Pöytään upotettu fyysinen LED-tasomittaripaneeli (vasen taso, liukujen ja nuppien kulmassa) */
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      /* Pöydän lämpimään tummaan hiilisävyyn (RGB 33,29,26) sovitettu upotettu kehys + lasipinta */
      traceDeskQuad(-0.038, -0.045, 1.038, 1.045);
      ctx.fillStyle = 'rgba(14, 13, 13, 0.86)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(48, 42, 38, 0.48)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      traceDeskQuad(0.0, 0.0, 1.0, 1.0);
      ctx.fillStyle = 'rgba(8, 8, 10, 0.91)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(28, 25, 24, 0.62)';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      /* 10 kanavaa x 9 LED-segmenttiä suoraan pöydän perspektiivissä */
      const colSpan = 0.91 / METER_COUNT;
      const segSpan = 0.89 / METER_SEGS;
      for (let idx = 0; idx < meters.length; idx++) {
        const m = meters[idx];
        const w1 = 0.5 + 0.5 * Math.sin(flowPhase * 2.1 - m.u * 7.5 + m.i * 0.4);
        const w2 = 0.5 + 0.5 * Math.cos(flowPhase * 3.4 + m.u * 11.0 - m.i * 0.9);
        const pulse = m.bassW * kick + m.midW * snare * 0.82 + m.hiW * w2 * 0.55;
        const targetLvl = Math.min(1.0, (0.14 + 0.24 * w1 + 0.52 * pulse) * (0.40 + 0.66 * energy));
        const rise = targetLvl > m.level ? Math.min(1, dt * 18) : Math.min(1, dt * 7.5);
        m.level += (targetLvl - m.level) * rise;
        if (m.level > m.peak) m.peak = m.level;
        else m.peak = Math.max(m.level, m.peak - dt * 0.42);

        const activeSegs = Math.round(m.level * METER_SEGS);
        const peakSeg = Math.min(METER_SEGS - 1, Math.floor(m.peak * METER_SEGS));
        const u0 = 0.045 + idx * colSpan;
        const u1 = u0 + colSpan * 0.68;

        for (let seg = 0; seg < METER_SEGS; seg++) {
          const v0 = 0.055 + seg * segSpan;
          const v1 = v0 + segSpan * 0.62;
          const isLit = seg < activeSegs;
          const isPeak = seg === peakSeg && m.peak > 0.20;
          traceDeskQuad(u0, v0, u1, v1);
          if (isLit || isPeak) {
            const segCol = seg < 5 ? curTheme.ledLow : (seg < 7 ? curTheme.ledMid : curTheme.ledPeak);
            const segAlpha = isLit ? (0.56 + 0.34 * energy) : (0.64 + 0.28 * energy);
            ctx.fillStyle = rgbaStr(segCol, Math.min(0.95, segAlpha));
            ctx.shadowColor = rgbaStr(segCol, 0.52);
            ctx.shadowBlur = 4;
            ctx.fill();
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = 'rgba(34, 30, 28, 0.46)';
            ctx.fill();
          }
        }
      }
      ctx.restore();

      /* 3. Miksauspöydän meripihkanuppien ja oikean laidan LED-painikkeiden elävä hehku */
      for (let i = 0; i < KNOBS.length; i++) {
        const kn = KNOBS[i];
        const flicker = 0.5 + 0.5 * Math.sin(flowPhase * 1.45 + kn.phase);
        const a = 0.08 + 0.11 * flicker + 0.10 * kick * energy;
        drawGlow(kn.x, kn.y, kn.r, kn.r * 0.68, [255, 190, 108], a);
      }
      for (let i = 0; i < LED_BTNS.length; i++) {
        const lb = LED_BTNS[i];
        const pulse = 0.5 + 0.5 * Math.sin(flowPhase * 2.2 + lb.phase);
        const a = 0.22 + 0.24 * pulse + 0.18 * snare * energy;
        drawGlow(lb.x, lb.y, 11, 7.5, curTheme.btn, a);
      }
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      drawFrame(0);
      return;
    }

    function tick(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      if (!document.hidden && !isMobileLayout()) {
        drawFrame(dt);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

})();
