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
          'Kantavana ideana on tarinankerronta, jota tukee brittiläinen musiikkityyli eri vivahteineen. Levy yhdistelee pubimusiikkia, folk-rockia, skiffleä ja country-Americanaa. Menevät pubiraidat ja kiireettömämmät tarinabiisit vuorottelevat, ja yhteinen akustinen bändisoundi sekä lämmin baritonilaulu sitovat kokonaisuuden yhteen.',
          'Kolmen ystävän pitkän viikonlopun jalkapallomatkoista on kasvanut vuosien mittaan oma perinteensä. Kymmenen tarinaa Lontoosta ja sen ympäristöstä – stadioneista, pubeista, nähtävyyksistä, kulttuurista ja kaikesta siitä, mitä matkan varrelle sattuu.'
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
          'Built around storytelling supported by British musical traditions in all their shades. The album blends pub music, folk-rock, skiffle, and country-Americana — upbeat pub anthems alternate with unhurried story songs, tied together by an acoustic band sound and a warm baritone vocal.',
          'Three friends\' long-weekend football trips have grown into a lasting tradition over the years. Ten stories from London and beyond — stadiums, pubs, sights, culture, and everything that happens along the way.'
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
      ver.textContent = String(settings.versio || '').replace(/-testi$/i, '');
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

  function video(element, id, title, autoplay) {
    const nextId = id || '';
    const key = nextId;
    const existing = element.querySelector('iframe');
    if (key && element.dataset.videoId === key && existing) {
      existing.title = title;
      if (autoplay && existing.dataset.ytApi === '1' && existing.contentWindow) {
        try {
          const cmd = waveIsPlaying ? 'pauseVideo' : 'playVideo';
          existing.contentWindow.postMessage(JSON.stringify({ event: 'command', func: cmd, args: [] }), 'https://www.youtube.com');
        } catch (_) {}
      }
      return;
    }
    if (autoplay && nextId && existing && existing.dataset.ytApi === '1' && existing.contentWindow) {
      element.dataset.videoId = key;
      existing.title = title;
      try {
        existing.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'loadVideoById', args: [nextId] }), 'https://www.youtube.com');
        return;
      } catch (_) {}
    }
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
    let inIframe = false;
    try { inIframe = window.self !== window.top; } catch (_) { inIframe = true; }
    if (inIframe && isIOS) {
      frame.src = playerUrl + '?v=' + encodeURIComponent(nextId) + '&hl=' + encodeURIComponent(lang) + (autoplay ? '&autoplay=1' : '');
    } else {
      const originParam = (window.location.origin && window.location.origin !== 'null')
        ? '&origin=' + encodeURIComponent(window.location.origin)
        : '';
      const autoParam = autoplay ? '&autoplay=1' : '';
      frame.dataset.ytApi = '1';
      frame.src = 'https://www.youtube.com/embed/' + encodeURIComponent(nextId) + '?playsinline=1&enablejsapi=1' + autoParam + '&hl=' + encodeURIComponent(lang) + originParam;
      frame.addEventListener('load', () => subscribeYtEvents(frame));
    }
    element.append(frame);
  }

  function videoPlaylist(element, listId, title) {
    const key = listId ? 'pl:' + listId : '';
    const existing = element.querySelector('iframe');
    if (listId && element.dataset.videoId === key && existing) {
      existing.title = title;
      return;
    }
    element.dataset.videoId = key;
    element.replaceChildren();
    if (!listId) return;
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    let inIframe = false;
    try { inIframe = window.self !== window.top; } catch (_) { inIframe = true; }
    if (inIframe) {
      frame.src = playerUrl + '?list=' + encodeURIComponent(listId) + '&hl=' + encodeURIComponent(lang);
    } else {
      const originParam = (window.location.origin && window.location.origin !== 'null')
        ? '&origin=' + encodeURIComponent(window.location.origin)
        : '';
      frame.src = 'https://www.youtube.com/embed/videoseries?list=' + encodeURIComponent(listId) + '&playsinline=1&enablejsapi=1&hl=' + encodeURIComponent(lang) + originParam;
      frame.addEventListener('load', () => subscribeYtEvents(frame));
    }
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

  function updatePel(autoplay) {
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
    video($('#pel-video'), track.id, 'Pelipäivä – ' + fullHeading, Boolean(autoplay));
  }

  function updateCourier(autoplay) {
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
    video($('#courier-video'), track.videoId || '', track.name, Boolean(autoplay));
  }

  function updateLondon(autoplay) {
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
    video($('#london-video'), track.videoId || '', num + '. ' + track.name, Boolean(autoplay));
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
      pelPlaylistMode = false;
      style = nextS;
      edit = nextE;
      updatePel(true);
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
    updatePel(true);
  }
  $('#pel-prev')?.addEventListener('click', () => stepPel(-1));
  $('#pel-next')?.addEventListener('click', () => stepPel(1));

  $$('[data-episode]').forEach(button => {
    button.addEventListener('click', () => {
      const next = Number(button.dataset.episode);
      courierPlaylistMode = false;
      episode = next;
      updateCourier(true);
    });
  });
  $('#nc-prev')?.addEventListener('click', () => {
    courierPlaylistMode = false;
    episode = (episode - 1 + courier.length) % courier.length;
    updateCourier(true);
  });
  $('#nc-next')?.addEventListener('click', () => {
    courierPlaylistMode = false;
    episode = (episode + 1) % courier.length;
    updateCourier(true);
  });

  $$('[data-london]').forEach(button => {
    button.addEventListener('click', () => {
      const next = Number(button.dataset.london);
      londonPlaylistMode = false;
      londonIdx = next;
      updateLondon(true);
    });
  });
  $('#ln-prev')?.addEventListener('click', () => {
    londonPlaylistMode = false;
    londonIdx = (londonIdx - 1 + london.length) % london.length;
    updateLondon(true);
  });
  $('#ln-next')?.addEventListener('click', () => {
    londonPlaylistMode = false;
    londonIdx = (londonIdx + 1) % london.length;
    updateLondon(true);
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
  const IDLE_BPM = 40;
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
  function waveSetPlaying(playing) { waveIsPlaying = Boolean(playing); if (root) root.classList.toggle('is-playing', waveIsPlaying); }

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
    setTimeout(ping, 1200);
    setTimeout(ping, 2500);
  }

  let ytLastState = -1;
  let ytLastAdvanceTs = 0;

  function advanceNextTrack() {
    if (album === 'london') {
      if (londonPlaylistMode) return false;
      for (let i = londonIdx + 1; i < london.length; i++) {
        if (london[i] && london[i].videoId) {
          londonIdx = i;
          updateLondon(true);
          return true;
        }
      }
      return false;
    }
    if (album === 'courier') {
      if (courierPlaylistMode) return false;
      for (let i = episode + 1; i < courier.length; i++) {
        if (courier[i] && courier[i].videoId) {
          episode = i;
          updateCourier(true);
          return true;
        }
      }
      return false;
    }
    if (album === 'pelipaiva') {
      if (pelPlaylistMode) return false;
      const order = [
        ['energinen', 'radio'], ['rokkaava', 'radio'], ['melodinen', 'radio'], ['lumoava', 'radio'],
        ['energinen', 'extended'], ['rokkaava', 'extended'], ['melodinen', 'extended'], ['lumoava', 'extended']
      ].filter(([s, e]) => pel[s] && pel[s][e] && pel[s][e].available !== false && pel[s][e].id);
      const i = order.findIndex(([s, e]) => s === style && e === edit);
      if (i >= 0 && i + 1 < order.length) {
        style = order[i + 1][0];
        edit = order[i + 1][1];
        updatePel(true);
        return true;
      }
      return false;
    }
    return false;
  }

  window.addEventListener('message', event => {
    if (event.origin !== 'https://www.youtube.com' && event.origin !== 'https://www.youtube-nocookie.com') return;
    const activeSel = album === 'pelipaiva' ? '#pel-video iframe' : (album === 'london' ? '#london-video iframe' : '#courier-video iframe');
    const activeFrame = $(activeSel);
    if (activeFrame && activeFrame.contentWindow && event.source !== activeFrame.contentWindow) return;
    let msg = event.data;
    if (typeof msg === 'string') {
      try { msg = JSON.parse(msg); } catch (_) { return; }
    }
    if (!msg || typeof msg !== 'object') return;
    let state = null;
    if (msg.event === 'onStateChange' && typeof msg.info === 'number') state = msg.info;
    else if (msg.event === 'infoDelivery' && msg.info && typeof msg.info.playerState === 'number') state = msg.info.playerState;
    if (state === null) return;
    const prevState = ytLastState;
    ytLastState = state;
    if (state === 1) {
      waveSetPlaying(true);
    } else if (state === 0) {
      waveSetPlaying(false);
      const now = Date.now();
      if (prevState !== 0 && (now - ytLastAdvanceTs) > 1200) {
        if (advanceNextTrack()) ytLastAdvanceTs = now;
      }
    } else if (state === 2 || state === -1) {
      waveSetPlaying(false);
    }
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

    const CW = 1876, CH = 350;
    let recSpriteReady = false;
    const recSprite = new Image();
    recSprite.onload = () => { recSpriteReady = true; };
    recSprite.src = 'data:image/webp;base64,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';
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

    /* Konsolin sisäisen analysaattorilasiruudun 4 kulmaa (1876x350): TL, TR, BR, BL */
    const SCR_TL = [1257.0, 281.0];
    const SCR_TR = [1363.0, 273.0];
    const SCR_BR = [1386.0, 306.0];
    const SCR_BL = [1272.0, 314.0];
    /* Bilineaarinen projektio (u: 0 vasen -> 1 oikea, v: 0 pohja -> 1 yläreuna) */
    function scrPt(u, v) {
      const bx = SCR_BL[0] + u * (SCR_BR[0] - SCR_BL[0]);
      const by = SCR_BL[1] + u * (SCR_BR[1] - SCR_BL[1]);
      const tx = SCR_TL[0] + u * (SCR_TR[0] - SCR_TL[0]);
      const ty = SCR_TL[1] + u * (SCR_TR[1] - SCR_TL[1]);
      return [bx + v * (tx - bx), by + v * (ty - by)];
    }
    function traceScrQuad(u0, v0, u1, v1) {
      const a = scrPt(u0, v0), b = scrPt(u1, v0), c = scrPt(u1, v1), d = scrPt(u0, v1);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.lineTo(d[0], d[1]);
      ctx.closePath();
    }

    const SPEC_BARS = 14;
    const SPEC_SEGS = 8;
    const spec = [];
    for (let i = 0; i < SPEC_BARS; i++) {
      const u = i / (SPEC_BARS - 1);
      const bassW = 0.78 * Math.exp(-Math.pow((u - 0.16) / 0.24, 2)) + 0.16;
      const midW  = 0.68 * Math.exp(-Math.pow((u - 0.52) / 0.25, 2)) + 0.14;
      const hiW   = 0.54 * Math.exp(-Math.pow((u - 0.86) / 0.22, 2)) + 0.12;
      spec.push({ i, u, bassW, midW, hiW, level: 0.16, peak: 0.20 });
    }
    const stereoVu = [
      { level: 0.18, peak: 0.22, phase: 0.0 },
      { level: 0.16, peak: 0.20, phase: 0.85 }
    ];

    /* 4 studion kattospottia + vasemman kitaraspotin valokeila */
    const SPOTS = [
      { x: 1338, y: 52, rx: 38, ry: 24, phase: 0.0 },
      { x: 1424, y: 65, rx: 34, ry: 20, phase: 1.4 },
      { x: 1492, y: 78, rx: 30, ry: 18, phase: 2.9 },
      { x: 1608, y: 66, rx: 34, ry: 20, phase: 4.3 }
    ];

    /* 5 pyörönuppia analysaattorin alla + oikean puolen nupit ja LED-painikkeet */
    const LEFT_KNOBS = [
      { x: 1283, y: 323, phase: 0.2 },
      { x: 1306, y: 320, phase: 1.3 },
      { x: 1330, y: 317, phase: 2.5 },
      { x: 1353, y: 314, phase: 3.7 },
      { x: 1376, y: 311, phase: 4.9 }
    ];
    const KNOBS = [];
    for (let i = 0; i < 11; i++) {
      const u = i / 10;
      KNOBS.push({
        x: 1404 + u * (1582 - 1404),
        y: 275 + u * (258 - 275),
        r: 9.5,
        phase: i * 0.72
      });
    }
    const LED_BTNS = [
      { x: 1606, y: 276, phase: 0.5 },
      { x: 1622, y: 279, phase: 2.0 },
      { x: 1637, y: 284, phase: 3.6 }
    ];

    function drawGlow(cx, cy, rx, ry, rgb, peakA) {
      if (peakA <= 0.004) return;
      const effA = Math.min(0.95, peakA * (isMobileLayout() ? 1.28 : 1.0));
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      grad.addColorStop(0, rgbaStr(rgb, effA));
      grad.addColorStop(0.48, rgbaStr(rgb, effA * 0.36));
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
    let energy = 0.28;
    let recGlow = 0.0;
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
      const targetEnergy = waveIsPlaying ? 1.0 : 0.28;
      const targetRec = waveIsPlaying ? 1.0 : 0.0;
      const k = Math.min(1, dt * 2.8);
      currentBpm += (targetBpm - currentBpm) * k;
      energy += (targetEnergy - energy) * k;
      recGlow += (targetRec - recGlow) * Math.min(1, dt * 3.8);

      beatPhase = (beatPhase + (currentBpm / 60.0) * dt) % 10000;
      flowPhase = (flowPhase + (currentBpm / 100.0) * dt * 1.55) % (Math.PI * 200);

      const kick = beatEnv(beatPhase % 1.0);
      const snare = beatEnv((beatPhase + 0.5) % 1.0);
      const slowBreath = 0.5 + 0.5 * Math.sin(flowPhase * 0.55);

      ctx.clearRect(0, 0, CW, CH);

      /* 1. Studion valot (4 kattospottia + kitaravalokeila + ylävalo + kulmalamppu + oikean seinän albumivalo) */
      for (let s = 0; s < SPOTS.length; s++) {
        const sp = SPOTS[s];
        const b = 0.5 + 0.5 * Math.sin(flowPhase * 0.70 + sp.phase);
        drawGlow(sp.x, sp.y, sp.rx, sp.ry, [255, 240, 212], 0.08 + 0.11 * b + 0.06 * kick * energy);
      }
      /* Vasemman kitaraspotin pehmeä vinovalo seinäkitaroihin */
      drawGlow(1306, 118, 66, 78, [255, 216, 152], 0.05 + 0.07 * (0.5 + 0.5 * Math.sin(flowPhase * 0.52 + 0.6)) + 0.04 * kick * energy);
      /* Keskiylävalo soittajien yläpuolella */
      drawGlow(1532, 68, 122, 56, curTheme.overhead, 0.10 + 0.09 * slowBreath + 0.07 * kick * energy);
      /* Vasemman kulman lämmin pöytälamppu */
      drawGlow(1306, 165, 44, 34, [255, 186, 102], 0.08 + 0.06 * (0.5 + 0.5 * Math.sin(flowPhase * 0.45 + 1.2)));
      /* Oikean akustiikkaseinän albumikohtainen korostusvalo */
      drawGlow(1698, 162, 74, 104, curTheme.wall, 0.15 + 0.10 * (0.5 + 0.5 * Math.sin(flowPhase * 0.72 + 2.1)) + 0.09 * snare * energy);

      /* 2. "RECORDING"-valokyltti: lämmin punainen studiokyltin valokehä + additiivinen neonhehku kun kappale soi */
      if (recGlow > 0.01 && recSpriteReady) {
        const recPulse = 0.78 + 0.22 * (0.5 + 0.5 * Math.sin(flowPhase * 1.45)) + 0.08 * kick;
        const rg = Math.min(1.08, recGlow * recPulse);
        /* Ympäröivä lämmin punainen seinä-/kehyshehku + tiiviimpi valolaatikon ydin */
        drawGlow(1130, 42, 138, 62, [255, 38, 28], 0.34 * rg);
        drawGlow(1130, 42, 82, 30, [255, 76, 52], 0.42 * rg);
        ctx.save();
        ctx.globalAlpha = Math.min(1, rg * 0.95);
        ctx.drawImage(recSprite, 990, 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(1, rg * 0.72);
        ctx.drawImage(recSprite, 990, 0);
        ctx.restore();
      }

      /* 3. Konsolin sisäisen näytön elävä spektrianalysaattori (14 kanavaa) + Stereo L/R VU */
      ctx.save();
      /* Hento taustaruudukko lasiruudun sisään */
      ctx.strokeStyle = 'rgba(130, 165, 215, 0.09)';
      ctx.lineWidth = 0.8;
      for (let g = 1; g <= 3; g++) {
        const gv = g * 0.25;
        const pL = scrPt(0.03, gv), pR = scrPt(0.97, gv);
        ctx.beginPath();
        ctx.moveTo(pL[0], pL[1]);
        ctx.lineTo(pR[0], pR[1]);
        ctx.stroke();
      }

      const barSpan = 0.74 / SPEC_BARS;
      const segSpan = 0.84 / SPEC_SEGS;
      for (let idx = 0; idx < spec.length; idx++) {
        const m = spec[idx];
        const w1 = 0.5 + 0.5 * Math.sin(flowPhase * 2.1 - m.u * 7.8 + m.i * 0.45);
        const w2 = 0.5 + 0.5 * Math.cos(flowPhase * 3.3 + m.u * 11.2 - m.i * 0.85);
        const pulse = m.bassW * kick + m.midW * snare * 0.82 + m.hiW * w2 * 0.58;
        const targetLvl = Math.min(1.0, (0.14 + 0.26 * w1 + 0.54 * pulse) * (0.34 + 0.72 * energy));
        const rise = targetLvl > m.level ? Math.min(1, dt * 18) : Math.min(1, dt * 7.5);
        m.level += (targetLvl - m.level) * rise;
        if (m.level > m.peak) m.peak = m.level;
        else m.peak = Math.max(m.level, m.peak - dt * 0.44);

        const activeSegs = Math.max(1, Math.round(m.level * SPEC_SEGS));
        const peakSeg = Math.min(SPEC_SEGS - 1, Math.floor(m.peak * SPEC_SEGS));
        const u0 = 0.04 + idx * barSpan;
        const u1 = u0 + barSpan * 0.68;

        for (let seg = 0; seg < SPEC_SEGS; seg++) {
          const v0 = 0.08 + seg * segSpan;
          const v1 = v0 + segSpan * 0.64;
          const isLit = seg < activeSegs;
          const isPeak = seg === peakSeg && m.peak > 0.20;
          traceScrQuad(u0, v0, u1, v1);
          if (isLit || isPeak) {
            const segCol = seg < 5 ? curTheme.ledLow : (seg < 7 ? curTheme.ledMid : curTheme.ledPeak);
            const segAlpha = isLit ? (0.58 + 0.36 * energy) : (0.68 + 0.26 * energy);
            ctx.fillStyle = rgbaStr(segCol, Math.min(0.96, segAlpha));
            ctx.shadowColor = rgbaStr(segCol, 0.55);
            ctx.shadowBlur = 4;
            ctx.fill();
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = 'rgba(28, 42, 66, 0.26)';
            ctx.fill();
          }
        }
      }

      /* Oikean reunan 2 Stereo L/R VU -palkkia näytön sisällä */
      for (let ch = 0; ch < 2; ch++) {
        const vu = stereoVu[ch];
        const vuWave = 0.5 + 0.5 * Math.sin(flowPhase * 2.5 + vu.phase);
        const vuTarget = Math.min(1.0, (0.18 + 0.26 * vuWave + 0.52 * (ch === 0 ? kick : snare)) * (0.36 + 0.70 * energy));
        vu.level += (vuTarget - vu.level) * Math.min(1, dt * (vuTarget > vu.level ? 16 : 7));
        if (vu.level > vu.peak) vu.peak = vu.level;
        else vu.peak = Math.max(vu.level, vu.peak - dt * 0.4);

        const u0 = 0.835 + ch * 0.068;
        const u1 = u0 + 0.046;
        const activeSegs = Math.max(1, Math.round(vu.level * SPEC_SEGS));
        for (let seg = 0; seg < SPEC_SEGS; seg++) {
          const v0 = 0.08 + seg * segSpan;
          const v1 = v0 + segSpan * 0.64;
          traceScrQuad(u0, v0, u1, v1);
          if (seg < activeSegs) {
            const c = seg < 5 ? curTheme.ledMid : curTheme.ledPeak;
            ctx.fillStyle = rgbaStr(c, Math.min(0.95, 0.55 + 0.38 * energy));
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(28, 42, 66, 0.24)';
            ctx.fill();
          }
        }
      }
      ctx.restore();

      /* 4. Konsolin pyörönuppien ja oikean laidan LED-painikkeiden elävä hehku */
      for (let i = 0; i < LEFT_KNOBS.length; i++) {
        const lk = LEFT_KNOBS[i];
        const p = 0.5 + 0.5 * Math.sin(flowPhase * 1.4 + lk.phase);
        const c = i < 3 ? [255, 192, 110] : curTheme.btn;
        drawGlow(lk.x, lk.y, 11, 7.5, c, 0.09 + 0.11 * p + 0.08 * kick * energy);
      }
      for (let i = 0; i < KNOBS.length; i++) {
        const kn = KNOBS[i];
        const flicker = 0.5 + 0.5 * Math.sin(flowPhase * 1.45 + kn.phase);
        drawGlow(kn.x, kn.y, kn.r, kn.r * 0.66, [255, 190, 108], 0.07 + 0.10 * flicker + 0.09 * kick * energy);
      }
      for (let i = 0; i < LED_BTNS.length; i++) {
        const lb = LED_BTNS[i];
        const pulse = 0.5 + 0.5 * Math.sin(flowPhase * 2.2 + lb.phase);
        drawGlow(lb.x, lb.y, 10.5, 7.0, curTheme.btn, 0.20 + 0.22 * pulse + 0.18 * snare * energy);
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
      if (!document.hidden) {
        drawFrame(dt);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

})();
