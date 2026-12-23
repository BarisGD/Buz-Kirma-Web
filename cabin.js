// Runs after the game script, sharing its live save and graphics settings.
(() => {
  const menu = $('menu')
  let opening = true
  const title = menu.firstElementChild
  const card = document.createElement('article')
  card.id = 'cabin'
  card.hidden = true
  card.innerHTML = `
    <div class="lake">◆　ÇAM GÖLÜ</div>
    <h2 tabindex="-1"></h2>
    <div id="breakPage">
      <div id="lakeProgress"></div>
      <button id="resume"><span id="startLabel">Devam et</span> <strong>▶</strong></button>
      <button id="preferences">Ayarlar <strong>›</strong></button>
      <button id="advancedCabin">Görüntü ve kayıt yuvaları <strong>›</strong></button>
      <button id="controls">Kontroller <strong>›</strong></button>
    </div>
    <div id="optionsPage" hidden>
      <label>Ses düzeyi <input type="range" min="0" max="100" id="loudness"><output for="loudness"></output></label>
      <button id="graphics">Grafik kalitesi <strong></strong></button>
      <button id="snow" role="switch">Gün döngüsü ve tipi <strong></strong></button>
      <button id="backup">Yedek indir <strong>↓</strong></button>
    </div>
    <div id="keysPage" hidden></div>
    <button id="returnPage" hidden>←　Geri</button>
    <div id="saveNote" role="status"></div>`
  menu.append(card)
  $('keysPage').innerHTML = $('keys').innerHTML
  const heading = card.querySelector('h2')
  const slider = $('loudness')
  function refresh() {
    $('lakeProgress').hidden = !opening
    $('lakeProgress').textContent = zones[g.stage] + '  ·  ' + weight(g.left) + ' kaldı'
    $('startLabel').textContent = opening ? $('start').textContent.replace('▶','').trim() : 'Devam et'
    $('advancedCabin').hidden = opening
    slider.value = Math.round(g.volume * 100)
    card.querySelector('output').value = '%' + slider.value
    $('graphics').lastElementChild.textContent = $('quality').textContent.split('•').pop().trim() + ' ›'
    $('snow').lastElementChild.textContent = g.weather ? 'Açık' : 'Kapalı'
    $('snow').setAttribute('aria-checked', String(g.weather))
    $('backup').disabled = guestMode || !saveOK
    $('saveNote').textContent = guestMode ? 'Misafir oturumu' : saveOK ?
      '✓　Yuva ' + slot + ' · İlerleme otomatik kaydedilir.' : 'Kayıt için depolama kullanılamıyor.'
  }
  function show(page) {
    title.hidden = true
    card.hidden = false
    for (const id of ['breakPage','optionsPage','keysPage']) $(id).hidden = page !== id
    $('returnPage').hidden = page === 'breakPage'
    heading.textContent = {breakPage:opening ? 'Buz Hasadı' : 'Oyun duraklatıldı', optionsPage:'Ayarlar', keysPage:'Kontroller'}[page]
    refresh()
    menu.scrollTop = 0
    heading.focus({preventScroll:true})
  }
  const originalPause = pause
  pause = () => {
    if (!playing) return
    opening = false
    originalPause()
    show('optionsPage')
  }
  // Keep the same card when opening settings from the management screen.
  let fromBoard = false
  $('base').addEventListener('click', e => {
    if (!inBase || !e.target.closest('[data-tab="5"]')) return
    e.stopImmediatePropagation()
    fromBoard = true
    $('base').style.display = 'none'
    pause()
  }, true)
  function back() {
    if (!fromBoard) return show('breakPage')
    fromBoard = false
    card.hidden = true
    title.hidden = false
    $('menu').style.display = 'none'
    playing = true
    $('base').style.display = 'flex'
    showBoard()
  }
  $('advancedCabin').onclick = () => {
    page = 5
    inBase = true
    fromBoard = true
    back()
  }
  $('resume').onclick = () => {
    card.hidden = true
    title.hidden = false
    opening = false
    $('start').click()
  }
  $('preferences').onclick = () => show('optionsPage')
  $('controls').onclick = () => show('keysPage')
  $('returnPage').onclick = back
  slider.oninput = () => {
    g.volume = Number(slider.value) / 100
    refresh()
  }
  slider.onchange = () => { sound(740); sync(); refresh() }
  $('graphics').onclick = () => { $('quality').click(); refresh() }
  $('snow').onclick = () => { g.weather = !g.weather; sync(); refresh() }
  $('backup').onclick = () => {
    sync()
    refresh()
    if ($('backup').disabled) return
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([localStorage.getItem(key)], {type:'application/json'}))
    link.download = 'CamGolu-kayit.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 2000)
  }
  window.addEventListener('keydown', event => {
    if (card.hidden || event.code !== 'Escape' || event.repeat) return
    event.stopImmediatePropagation()
    if ($('breakPage').hidden) back()
    else if (!opening) $('resume').click()
  }, true)
  show('breakPage')
})()
