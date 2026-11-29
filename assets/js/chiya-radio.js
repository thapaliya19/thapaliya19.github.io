(() => {
  const root = document.getElementById('chiya-radio');
  if (!root) return;
  const songs = JSON.parse(document.getElementById('chiya-songs').textContent);
  if (!songs.length) return;
  const find = selector => root.querySelector(selector);
  const play = find('.chiya-play');
  const volume = find('.chiya-volume input');
  const status = find('.chiya-status');
  const digits = new Intl.NumberFormat('ne-NP');
  let current = 0, cups = 0, player, ready = false, wanted = false;
  const history = [];
  const messages = ['पहिलो कप मेरो तर्फबाट!', 'चिया थपियो। अब गफ पनि थपौँ।', 'तेस्रो कप! बिस्कुट पनि चाहियो कि?', 'चिया पसले पनि अब साथी भइसक्यो।', 'ल, अब एकछिन पानी पनि पिऔँ है।'];
  function videoId(index) {
    const url = new URL(songs[index].link);
    const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v');
    return /^[\w-]{11}$/.test(id || '') ? id : null;
  }
  function render() {
    find('.chiya-title').textContent = songs[current].title;
    find('.chiya-artist').textContent = songs[current].artist;
    find('.chiya-listen').href = songs[current].link;
    find('.chiya-dial span').style.left = (current / Math.max(1, songs.length - 1) * 98) + '%';
    find('.chiya-previous').disabled = history.length === 0;
    if (ready) player.getIframe().title = songs[current].title + ' — ' + songs[current].artist;
  }
  function select(index, remember = true) {
    if (remember && index !== current) history.push(current);
    current = index;
    wanted = true;
    render();
    status.textContent = 'गीत मिलाउँदै छ…';
    if (ready) player.loadVideoById(videoId(current));
  }
  function next() {
    select((current + 1 + Math.floor(Math.random() * Math.max(1, songs.length - 1))) % songs.length);
  }
  play.addEventListener('click', () => {
    if (!ready) return;
    const state = player.getPlayerState();
    if (state === 1 || state === 3) { wanted = false; player.pauseVideo(); }
    else { wanted = true; player.playVideo(); }
  });
  find('.chiya-shuffle').addEventListener('click', next);
  find('.chiya-previous').addEventListener('click', () => { if (history.length) select(history.pop(), false); });
  volume.addEventListener('input', () => {
    find('.chiya-volume output').textContent = digits.format(Number(volume.value)) + '%';
    if (ready) { player.setVolume(Number(volume.value)); if (Number(volume.value) > 0) player.unMute(); }
  });
  find('.chiya-pour').addEventListener('click', () => {
    cups = (cups + 1) % messages.length;
    find('.chiya-message').textContent = messages[cups];
  });
  function failed() {
    wanted = false;
    play.textContent = 'फेरि बजाऊ';
    status.textContent = 'यहाँ बजेन? अर्को गीत छानौँ वा YouTube मा खोलौँ।';
  }
  function initialize() {
    player = new YT.Player('chiya-youtube', {
      host: 'https://www.youtube-nocookie.com',
      videoId: videoId(current),
      playerVars: {playsinline:1, rel:0, controls:1, origin:window.location.origin},
      events: {
        onReady(event) {
          player = event.target;
          ready = true; play.disabled = false; volume.disabled = false;
          player.setVolume(Number(volume.value));
          render();
          status.textContent = 'तयार छ। बजाऊ थिचौँ।';
          if (wanted) player.loadVideoById(videoId(current));
        },
        onStateChange(event) {
          const playing = event.data === 1;
          play.textContent = playing || event.data === 3 ? 'रोकौँ' : 'बजाऊ';
          status.textContent = playing ? 'अहिले बज्दै छ' : event.data === 3 ? 'गीत आउँदै छ…' : 'रेडियो तयार छ';
          if (event.data === 0) next();
        },
        onError: failed,
        onAutoplayBlocked() { wanted = false; play.textContent = 'बजाऊ'; status.textContent = 'सुरु गर्न बजाऊ थिचौँ।'; }
      }
    });
  }
  render();
  if (window.YT?.Player) initialize();
  else {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (previous) previous(); initialize(); };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = failed;
    document.head.appendChild(script);
  }
})();
