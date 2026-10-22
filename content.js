(() => {
  'use strict';
  if (window.__igMediaPlusLoaded) return;
  window.__igMediaPlusLoaded = true;

  const root = document.createElement('div');
  root.id = 'ig-media-plus-root';
  root.style.cssText = 'all:initial;position:fixed;inset:0;width:0;height:0;z-index:2147483646;pointer-events:none';
  const shadow = root.attachShadow({mode:'closed'});
  shadow.innerHTML = `
  <style>
  * {box-sizing:border-box}
  .dock {position:fixed;right:14px;top:76px;pointer-events:auto;color:#fff;font:13px system-ui,sans-serif;z-index:7;user-select:none}
  .dock-bar {display:flex;align-items:center;background:rgba(22,22,22,.87);border:1px solid #ffffff30;box-shadow:0 3px 12px #0006;border-radius:10px;overflow:hidden}
  .dock-grip {cursor:grab;padding:7px 7px;color:#ccc;touch-action:none;font-size:15px}
  .dock-grip:active {cursor:grabbing}
  .dock-toggle {padding:9px 12px;background:transparent;font-size:12px;font-weight:650}
  .dock-menu {display:none;position:absolute;right:0;top:calc(100% + 5px);min-width:225px;padding:7px;background:#202020f5;border:1px solid #ffffff30;border-radius:10px;box-shadow:0 5px 18px #0008}
  .dock-menu.open {display:grid;gap:5px}
  .dock-menu button {text-align:left;padding:10px;background:#ffffff12;font-size:13px;white-space:nowrap}
  .dock-menu button:disabled {opacity:.4;cursor:not-allowed}
  .dock-status {color:#ccc;font-size:11px;line-height:1.4;padding:5px 7px 2px;max-width:240px}
  .post-actions {position:fixed;inset:0;pointer-events:none;z-index:6}
  .post-action {position:fixed;display:flex;align-items:center;gap:5px;padding:6px 9px;border-radius:8px;background:rgba(18,18,18,.83);color:white;font:12px system-ui,sans-serif;box-shadow:0 2px 8px #0005;border:1px solid #ffffff3b;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .13s ease;white-space:nowrap}
  .post-action.is-active,.post-action:focus-visible {pointer-events:auto;opacity:1;visibility:visible}
  .post-action:hover {background:rgba(50,50,50,.97)}
  .seek {display:none;position:fixed;align-items:center;gap:8px;height:38px;padding:5px 8px;border-radius:9px;background:rgba(0,0,0,.76);color:#fff;font:12px system-ui,sans-serif;pointer-events:auto}
  .seek input {flex:1;min-width:20px;accent-color:#fff;cursor:pointer}
  .time {min-width:75px;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
  button {appearance:none;border:0;border-radius:7px;background:rgba(36,36,36,.88);color:#fff;font:14px system-ui,sans-serif;cursor:pointer;pointer-events:auto}
  button:hover {background:rgba(75,75,75,.96)}
  button:focus-visible,input:focus-visible {outline:2px solid #73bcff;outline-offset:2px}
  .expand-video {height:27px;width:30px;font-size:20px;line-height:1}
  .expand-image {display:none;position:fixed;right:20px;bottom:22px;padding:11px 15px;box-shadow:0 2px 14px #000b;font-size:14px;z-index:5}
  .image-info {display:none;position:fixed;right:20px;bottom:70px;color:white;background:#111c;border-radius:6px;padding:6px 9px;max-width:300px;font:12px system-ui,sans-serif;pointer-events:none;text-align:right}
  .viewer {display:none;position:fixed;inset:0;background:rgba(0,0,0,.96);pointer-events:auto;align-items:center;justify-content:center}
  .viewer.open {display:flex}
  .viewer img,.viewer video {display:block;max-width:calc(100vw - 28px);max-height:calc(100vh - 65px);width:auto;height:auto;object-fit:contain}
  .image-stage {position:absolute;inset:58px 0 32px;overflow:auto;overscroll-behavior:contain;display:none}
  .image-stage.active {display:block}
  .image-canvas {min-width:100%;min-height:100%;display:flex;align-items:center;justify-content:center;width:max-content;height:max-content;margin:auto}
  .image-stage img {display:block;flex:none;max-width:none;max-height:none;object-fit:contain}
  .image-tools {display:none;position:absolute;right:75px;top:14px;gap:6px;z-index:2}
  .image-tools.active {display:flex}
  .image-tools button {padding:9px 11px;font-size:12px;white-space:nowrap}
  .image-tools button[aria-pressed="true"] {background:#287cba}
  .image-tools button:disabled {opacity:.5;cursor:wait}
  @media(max-width:620px) {.image-tools {top:58px;right:12px}.detail{max-width:calc(100vw - 100px)}}
  .viewer video {background:#000;flex-shrink:0;object-fit:contain !important}
  /* Fullscreen is a separate layout: keep the *entire* portrait/landscape frame visible. */
  .viewer video:fullscreen {width:100vw !important;height:100vh !important;max-width:100vw !important;max-height:100vh !important;object-fit:contain !important;background:#000 !important}
  .fullscreen {position:absolute;right:75px;top:14px;padding:10px 12px;font-size:13px;z-index:2;display:none}
  .close {position:absolute;right:18px;top:14px;padding:8px 13px;font-size:22px;z-index:2}
  .detail {position:absolute;left:16px;top:17px;right:80px;color:#fff;background:#171717cc;width:max-content;max-width:calc(100vw - 115px);padding:7px 10px;border-radius:7px;font:12px system-ui,sans-serif;pointer-events:none;white-space:normal}
  .hint {position:absolute;left:16px;bottom:11px;color:#b8b8b8;font:12px system-ui,sans-serif;pointer-events:none}
  </style>
  <div class="post-actions" aria-label="投稿別拡大ボタン"></div>
  <div class="dock" aria-label="メディア操作メニュー">
    <div class="dock-bar"><span class="dock-grip" title="ドラッグで位置を移動" aria-label="メニューを移動">⠿</span><button class="dock-toggle" type="button" aria-expanded="false" aria-controls="igmp-dock-menu" title="画像・動画の操作">Media ▾</button></div>
    <div class="dock-menu" id="igmp-dock-menu">
      <button class="dock-image" type="button">▣ 写真を拡大</button>
      <button class="dock-video" type="button">⛶ 動画を拡大</button>
      <div class="dock-status" role="status">表示中の投稿を確認します</div>
    </div>
  </div>
  <div class="seek" aria-label="動画のシークバー">
    <input aria-label="再生位置" type="range" min="0" max="1000" step="1" value="0">
    <span class="time">0:00 / 0:00</span>
    <button type="button" class="expand-video" aria-label="動画を拡大" title="動画を拡大">⛶</button>
  </div>
  <button class="expand-image" type="button" aria-label="画像を拡大" title="現在の投稿写真を拡大 (Alt+Shift+I)">⛶ 写真を拡大</button>
  <div class="image-info" aria-hidden="true"></div>
  <div class="viewer" role="dialog" aria-modal="true" aria-label="写真・動画の拡大表示">
    <div class="detail" role="status" aria-live="polite"></div>
    <div class="image-tools">
      <button class="fit-image" type="button" aria-pressed="true" title="ウィンドウ内に画像全体を表示">画面に合わせる</button>
      <button class="actual-image" type="button" aria-pressed="false" title="画像1画素をディスプレイ物理1画素で表示">1:1 (100%)</button>
      <button class="save-image" type="button" title="表示中の画像を保存">画像を保存 ↓</button>
    </div>
    <div class="image-stage"><div class="image-canvas"></div></div>
    <button class="fullscreen" type="button" title="ブラウザの全画面表示へ切り替え">全画面</button>
    <button class="close" type="button" aria-label="閉じる" title="閉じる (Esc)">×</button>
    <div class="hint">Escで閉じる・動画は下部の操作バーでシークできます</div>
  </div>`;
  const postActions=shadow.querySelector('.post-actions');
  const postButtons=new Map();
  const dock=shadow.querySelector('.dock');
  const dockToggle=shadow.querySelector('.dock-toggle');
  const dockMenu=shadow.querySelector('.dock-menu');
  const dockImage=shadow.querySelector('.dock-image');
  const dockVideo=shadow.querySelector('.dock-video');
  const dockStatus=shadow.querySelector('.dock-status');
  const seekEl = shadow.querySelector('.seek');
  const slider = shadow.querySelector('input');
  const timeEl = shadow.querySelector('.time');
  const imageButton = shadow.querySelector('.expand-image');
  const imageInfo = shadow.querySelector('.image-info');
  const viewer = shadow.querySelector('.viewer');
  const closeButton = shadow.querySelector('.close');
  const fullscreenButton = shadow.querySelector('.fullscreen');
  const detail = shadow.querySelector('.detail');
  const imageTools=shadow.querySelector('.image-tools');
  const imageStage=shadow.querySelector('.image-stage');
  const imageCanvas=shadow.querySelector('.image-canvas');
  const fitImageBtn=shadow.querySelector('.fit-image');
  const actualImageBtn=shadow.querySelector('.actual-image');
  const saveImageBtn=shadow.querySelector('.save-image');
  let imageMode='fit', imageURL='';
  document.documentElement.appendChild(root);

  let currentVideo = null, hoveredImage = null, dragging = false, modalMedia = null, originalVideo = null, priorFocus = null;
  let session = 0, videoObserver = null, videoParking = null;
  const format = s => {
    if (!Number.isFinite(s) || s < 0) return '0:00';
    const n = Math.floor(s), h = Math.floor(n / 3600), m = Math.floor(n / 60) % 60, sec = n % 60;
    return h ? `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}` : `${m}:${String(sec).padStart(2,'0')}`;
  };
  // A carousel can keep neighbouring slides in the DOM while clipping them
  // with overflow:hidden. Use the *actually visible* video area, not its raw
  // bounding box, for hit testing and floating-control placement.
  const visibleRect = el => {
    if (!el?.isConnected) return null;
    const original=el.getBoundingClientRect();
    let left=Math.max(0,original.left), top=Math.max(0,original.top);
    let right=Math.min(innerWidth,original.right), bottom=Math.min(innerHeight,original.bottom);
    for (let ancestor=el.parentElement; ancestor && ancestor!==document.documentElement; ancestor=ancestor.parentElement) {
      const style=getComputedStyle(ancestor);
      if (style.display==='none' || style.visibility==='hidden') return null;
      const clipX=/(hidden|clip|auto|scroll)/.test(style.overflowX);
      const clipY=/(hidden|clip|auto|scroll)/.test(style.overflowY);
      if (!clipX && !clipY) continue;
      const r=ancestor.getBoundingClientRect();
      if (clipX) {left=Math.max(left,r.left);right=Math.min(right,r.right);}
      if (clipY) {top=Math.max(top,r.top);bottom=Math.min(bottom,r.bottom);}
      if (right<=left || bottom<=top) return null;
    }
    const rect={left,top,right,bottom,width:right-left,height:bottom-top};
    if (rect.width<100 || rect.height<90 || original.width<120 || getComputedStyle(el).visibility==='hidden') return null;
    return {rect,area:rect.width*rect.height};
  };
  function selectVideo() {
    const items = [...document.querySelectorAll('video')].map(video => {
      const info = visibleRect(video);
      if (!info || !Number.isFinite(video.duration) || video.duration <= 0) return null;
      const r=info.rect, cx=innerWidth/2, cy=innerHeight/2;
      const distance = Math.hypot(cx-Math.max(r.left,Math.min(cx,r.right)),cy-Math.max(r.top,Math.min(cy,r.bottom)));
      return {video, rect:r, score:info.area-distance*500+(!video.paused && !video.ended?1000000:0)};
    }).filter(Boolean);
    items.sort((a,b)=>b.score-a.score);
    return items[0]?.video || null;
  }
  function selectImage() {
    // Choose the largest main-photo candidate currently on screen. Exclude
    // tiny avatars/icons even when their source image is high resolution.
    const candidates = [...document.querySelectorAll('img')].map(img => {
      const info=visibleRect(img);
      if (!info || img.naturalWidth < 180 || img.naturalHeight < 150) return null;
      const r=info.rect;
      if (r.width < 180 || r.height < 160 || info.area < 38000) return null;
      const style=getComputedStyle(img);
      if (style.opacity==='0' || style.display==='none') return null;
      // Do not select profile images and navigation icons.
      if (img.closest('header, nav') && !img.closest('article')) return null;
      if (img.closest('a[href^="/stories/"]')) return null;
      const visibleCenterX=Math.max(0,Math.min(innerWidth,r.left+r.width/2));
      const visibleCenterY=Math.max(0,Math.min(innerHeight,r.top+r.height/2));
      const distance=Math.hypot(visibleCenterX-innerWidth/2,visibleCenterY-innerHeight/2);
      const score=info.area - distance*175;
      return {img,score};
    }).filter(Boolean).sort((a,b)=>b.score-a.score);
    return candidates[0]?.img || null;
  }
  // Bind each action to a concrete media element, rather than to the currently
  // focused / most prominent post. Position in the viewer viewport; no DOM
  // changes inside Instagram's React-owned post tree.
  // Pointer position identifies the actual post under the mouse, not the
  // globally selected video/image. Keep the action visible while hovering it.
  let pointerX=-10000, pointerY=-10000;
  const containsPoint=(r,x,y)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
  document.addEventListener('pointermove',e=>{
    pointerX=e.clientX;pointerY=e.clientY;
  },{passive:true,capture:true});
  document.addEventListener('pointerout',e=>{
    if (!e.relatedTarget) {pointerX=-10000;pointerY=-10000;}
  },{passive:true});
  function refreshPostButtons(hide=false) {
    const seen=new Set();
    if (!hide) {
      const media=[...document.querySelectorAll('article img, article video, div[role="dialog"] img, div[role="dialog"] video')];
      // Extra fallback for standalone Reels pages, without matching nav avatars.
      if (!media.length) media.push(...document.querySelectorAll('main img, main video'));
      for (const el of media) {
        if (seen.size >= 40) break;
        const info=visibleRect(el);
        if (!info || info.area < 35000 || info.rect.width < 175 || info.rect.height < 150) continue;
        if (el instanceof HTMLImageElement) {
          if (el.naturalWidth < 180 || el.naturalHeight < 150) continue;
          if (el.closest('header,nav,a[href^="/stories/"]')) continue;
          const video=el.parentElement?.querySelector('video');
          if (video && visibleRect(video)) continue;
        } else if (!(el instanceof HTMLVideoElement)) continue;
        if (getComputedStyle(el).opacity==='0') continue;
        const r=info.rect;
        // A carousel's offscreen slides are omitted by visibleRect.
        if (r.right < 35 || r.left > innerWidth-35) continue;
        seen.add(el);
        let button=postButtons.get(el);
        if (!button) {
          button=document.createElement('button');
          button.type='button';button.className='post-action';
          const isVideo=el instanceof HTMLVideoElement;
          button.textContent=isVideo?'⛶ 動画を拡大':'⛶ 写真を拡大';
          button.title=isVideo?'この動画を拡大':'この写真を拡大';
          button.setAttribute('aria-label',button.title);
          button.addEventListener('click',e=>{
            e.preventDefault();e.stopPropagation();
            if (isVideo) openVideo(el); else openImage(el);
          });
          postActions.appendChild(button);postButtons.set(el,button);
        }
        // Place controls OUTSIDE the image whenever the viewport has room.
        // Prefer the right margin; use the left or top/bottom margin otherwise.
        const buttonWidth=112, buttonHeight=34, gap=8;
        let left, top, region;
        if (innerWidth-r.right >= buttonWidth+gap+6) {
          left=r.right+gap; top=Math.max(5,Math.min(innerHeight-buttonHeight-5,r.top+8)); region='right';
        } else if (r.left >= buttonWidth+gap+6) {
          left=r.left-buttonWidth-gap; top=Math.max(5,Math.min(innerHeight-buttonHeight-5,r.top+8)); region='left';
        } else if (r.top >= buttonHeight+gap+5) {
          left=Math.max(5,Math.min(innerWidth-buttonWidth-5,r.left)); top=r.top-buttonHeight-gap; region='top';
        } else if (innerHeight-r.bottom >= buttonHeight+gap+5) {
          left=Math.max(5,Math.min(innerWidth-buttonWidth-5,r.left)); top=r.bottom+gap; region='bottom';
        } else {
          // Edge case: full-viewport media leaves no margins.
          left=Math.max(5,Math.min(innerWidth-buttonWidth-5,r.right-buttonWidth-8));
          top=Math.max(5,Math.min(innerHeight-buttonHeight-5,r.top+8)); region='overlay';
        }
        button.style.left=`${left}px`;button.style.top=`${top}px`;
        button.style.display='flex';
        const b={left,top,right:left+buttonWidth,bottom:top+buttonHeight};
        const hoveredMedia=containsPoint(r,pointerX,pointerY);
        const hoveredButton=containsPoint(button.getBoundingClientRect(),pointerX,pointerY);
        // Bridge the small gap so the button stays available while moving to it.
        const inBridge=region==='right' ? pointerX>=r.right&&pointerX<=b.left&&pointerY>=b.top&&pointerY<=b.bottom :
          region==='left' ? pointerX>=b.right&&pointerX<=r.left&&pointerY>=b.top&&pointerY<=b.bottom :
          region==='top' ? pointerY>=b.bottom&&pointerY<=r.top&&pointerX>=b.left&&pointerX<=b.right :
          region==='bottom' ? pointerY>=r.bottom&&pointerY<=b.top&&pointerX>=b.left&&pointerX<=b.right : false;
        const keyboardFocus=shadow.activeElement===button;
        const active=hoveredMedia||hoveredButton||inBridge||keyboardFocus;
        button.classList.toggle('is-active',active);
        // Hidden buttons must not intercept Instagram's normal controls.
        button.tabIndex=active?0:-1;
      }
    }
    for (const [el,button] of postButtons) {
      if (!seen.has(el) || !el.isConnected) {button.remove();postButtons.delete(el);}
    }
  }
  function update() {
    if (!root.isConnected) document.documentElement.appendChild(root);
    if (viewer.classList.contains('open')) {seekEl.style.display='none';imageButton.style.display='none';imageInfo.style.display='none';dock.style.display='none';refreshPostButtons(true);return;}
    dock.style.display='none';
    refreshPostButtons(false);
    const selected=selectVideo();
    // Prefer the video that the pointer is over (rather than some other playing
    // video), so the seek bar clearly belongs to that specific post.
    const hoveredVideo=[...document.querySelectorAll('video')].find(video=>{
      const info=visibleRect(video);
      return info && Number.isFinite(video.duration) && video.duration>0 && containsPoint(info.rect,pointerX,pointerY);
    });
    const seekHovered=seekEl.style.display==='flex' && containsPoint(seekEl.getBoundingClientRect(),pointerX,pointerY);
    if (!dragging && !seekHovered) currentVideo=hoveredVideo || selected;
    if (!currentVideo?.isConnected) {dragging=false;currentVideo=selected;}
    const info=visibleRect(currentVideo);
    if (!info) seekEl.style.display='none';
    else {
      const r=info.rect, left=r.left+8;
      // Reserve a clear zone on the right for Instagram's native mute/unmute
      // button. Its bottom-right hit target must remain unobstructed.
      const nativeAudioClearance=64;
      const width=Math.max(0,Math.min(r.width-16-nativeAudioClearance,r.right-left-8));
      const overVideo=containsPoint(r,pointerX,pointerY);
      const overSeek=seekEl.style.display==='flex' && containsPoint(seekEl.getBoundingClientRect(),pointerX,pointerY);
      const seekFocused=shadow.activeElement===slider || shadow.activeElement===shadow.querySelector('.expand-video');
      if (width < 115 || (!overVideo && !overSeek && !dragging && !seekFocused)) seekEl.style.display='none';
      else {
        seekEl.style.display='flex';seekEl.style.left=`${left}px`;seekEl.style.top=`${Math.max(r.top+4,r.bottom-46)}px`;seekEl.style.width=`${width}px`;
        const dur=currentVideo.duration;
        if (!dragging) slider.value=String(Math.round(1000*currentVideo.currentTime/dur));
        timeEl.textContent=`${format(dragging ? dur*Number(slider.value)/1000 : currentVideo.currentTime)} / ${format(dur)}`;
      }
    }
    // A fixed-position control avoids Instagram's layered hit targets which
    // can prevent pointerover from ever reaching the underlying <img>.
    const chosen=selectImage();
    if (chosen) hoveredImage=chosen;
    else hoveredImage=null;
    if (chosen) {
      imageButton.style.display='none';
      imageInfo.style.display='none';
      imageInfo.textContent=`表示中の写真：${chosen.naturalWidth} × ${chosen.naturalHeight} px（選択候補）`;
    } else {
      imageButton.style.display='none';
      imageInfo.style.display='none';
    }
    dockImage.disabled=!chosen;
    dockVideo.disabled=!selected;
    dockStatus.textContent=chosen ? `写真 ${chosen.naturalWidth} × ${chosen.naturalHeight}px を検出` : selected ? `動画 ${selected.videoWidth || '?'} × ${selected.videoHeight || '?'}px を検出` : '表示中の写真・動画が見つかりません';
  }
  function seek() {
    if (!currentVideo || !Number.isFinite(currentVideo.duration)) return;
    try {currentVideo.currentTime=currentVideo.duration*Number(slider.value)/1000;} catch(_) {}
  }
  slider.addEventListener('pointerdown',()=>{dragging=true;});
  slider.addEventListener('input',()=>{dragging=true;seek();update();});
  slider.addEventListener('change',()=>{seek();dragging=false;update();});
  for (const event of ['pointerup','pointercancel','blur']) slider.addEventListener(event,()=>{dragging=false;update();});

  function showMedia(media) {
    if (!media) return;
    priorFocus=document.activeElement;
    toggleDock(false);
    viewer.classList.add('open');
    viewer.style.display='flex';
    modalMedia=media;
    if (media instanceof HTMLImageElement) {
      imageCanvas.replaceChildren(media);
      imageStage.classList.add('active');
      imageTools.classList.add('active');
      imageMode='fit';
      fitImageBtn.setAttribute('aria-pressed','true');
      actualImageBtn.setAttribute('aria-pressed','false');
      applyImageSize();
    } else {
      imageStage.classList.remove('active');
      imageTools.classList.remove('active');
      viewer.appendChild(media);
    }
    fullscreenButton.style.display=media instanceof HTMLVideoElement ? 'block' : 'none';
    detail.textContent='';
    closeButton.focus();
    update();
  }
  // Only consider image URLs already exposed in the page's own img/srcset.
  // Instagram originals are not generally available from the browser.
  function imageCandidates(el) {
    const result = new Map();
    const add = (url, rank=0) => {
      if (!url) return;
      try {
        const u = new URL(url, document.baseURI);
        if (u.protocol !== 'https:' && u.protocol !== 'http:' && u.protocol !== 'blob:') return;
        result.set(u.href, Math.max(rank,result.get(u.href) || 0));
      } catch (_) {}
    };
    add(el.currentSrc, el.naturalWidth || 0);
    add(el.getAttribute('src'), 0);
    const srcset = el.getAttribute('srcset') || '';
    for (const part of srcset.split(/,\s+(?=https?:|\/|\.)|,(?=https?:)/)) {
      const m = part.trim().match(/^(\S+)(?:\s+(\d+(?:\.\d+)?)(w|x))?$/);
      if (m) add(m[1], m[3]==='w' ? Number(m[2]) : m[3]==='x' ? Number(m[2])*Math.max(el.naturalWidth,500):0);
    }
    return [...result].sort((a,b)=>b[1]-a[1]).map(([url])=>url);
  }
  function applyImageSize() {
    if (!(modalMedia instanceof HTMLImageElement)) return;
    const img=modalMedia;
    if (!img.naturalWidth || !img.naturalHeight) return;
    const dpr=Math.max(1,window.devicePixelRatio || 1);
    const stageW=Math.max(50,imageStage.clientWidth-24);
    const stageH=Math.max(50,imageStage.clientHeight-24);
    const size=imageMode==='actual'
      ? Math.min(1,1/dpr) // physical-pixel 1:1 on Retina; do not upscale
      : Math.min(stageW/img.naturalWidth,stageH/img.naturalHeight);
    img.style.width=`${img.naturalWidth*size}px`;
    img.style.height=`${img.naturalHeight*size}px`;
    // Restore origin after switching modes, rather than retaining an unrelated scroll position.
    imageStage.scrollLeft=0;imageStage.scrollTop=0;
    showDimensions(img,'画像');
  }
  function showDimensions(media, kind, prefix='') {
    if (!media || !viewer.classList.contains('open')) return;
    const w = kind==='動画' ? media.videoWidth : media.naturalWidth;
    const h = kind==='動画' ? media.videoHeight : media.naturalHeight;
    if (!w || !h) {detail.textContent=prefix+'解像度を確認中';return;}
    // Compare device pixels, not CSS pixels, to source samples.
    const r=media.getBoundingClientRect(), scale = Math.max(r.width*devicePixelRatio/w,r.height*devicePixelRatio/h);
    const qualifier=scale > 1.05 ? '表示側で拡大補間あり' : '表示に十分な画素数';
    const modeLabel=kind==='画像' ? (imageMode==='actual'?'・ 1:1表示':'・ 画面に合わせる') : '';
    detail.textContent=`${prefix}${kind} ${w} × ${h} px${modeLabel} ・ 表示倍率 約${scale.toFixed(2)}倍（画面物理画素基準）・ ${qualifier}`;
  }
  async function openImage(target=null) {
    const original=target || selectImage() || hoveredImage;
    if (!original) return;
    const candidates=imageCandidates(original);
    imageURL='';
    if (!candidates.length) return;
    const token=++session;
    const img=document.createElement('img');
    img.alt=original.alt || 'Instagram image';
    showMedia(img);
    detail.textContent='ページから確認できる高解像度候補を読み込み中…';
    // Try highest declared srcset candidate first; fall back on failure.
    let index=0;
    const next=()=>{
      if (token!==session || !viewer.classList.contains('open')) return;
      if(index>=candidates.length) {detail.textContent='画像の読み込みに失敗しました';return;}
      const url=candidates[index++];
      img.onload=()=>{if(token===session) {imageURL=img.currentSrc || img.src;applyImageSize();}};
      img.onerror=next;
      img.src=url;
    };
    next();
  }
  function fitVideo(video) {
    if (!video || !viewer.classList.contains('open')) return;
    if (shadow.fullscreenElement === video || document.fullscreenElement === video) return;
    const w=video.videoWidth, h=video.videoHeight;
    if (!w || !h) return;
    // Limit to the decoded frame's device-pixel size, but never exceed the
    // browser viewport. Preserve aspect ratio for portrait and landscape.
    const dpr=Math.max(1,window.devicePixelRatio || 1);
    const maxW=Math.max(120,innerWidth-28), maxH=Math.max(120,innerHeight-75);
    const scale=Math.min(1/dpr,maxW/w,maxH/h);
    video.style.setProperty('width',`${Math.round(w*scale)}px`,'important');
    video.style.setProperty('height',`${Math.round(h*scale)}px`,'important');
    video.style.setProperty('object-fit','contain','important');
    showDimensions(video,'動画');
  }
  function openVideo(target=null) {
    const video=target || currentVideo;
    if (!video || !video.parentNode) return;
    // Reuse the playing element instead of opening the stream URL again.
    // This also supports MSE/blob: streams that cannot be cloned by src.
    const marker=document.createComment('instagram-media-plus-video-position');
    const parent=video.parentNode;
    parent.insertBefore(marker,video);
    const previous={controls:video.controls, style:video.getAttribute('style'), paused:video.paused};
    videoParking={video,marker,parent,previous};
    originalVideo=video;
    video.controls=true;
    showMedia(video);
    detail.textContent='動画の解像度を確認中…';
    if (video.readyState >= 1) fitVideo(video);
    video.addEventListener('loadedmetadata',onVideoMetadata);
    video.addEventListener('resize',onVideoMetadata);
    if (!previous.paused) video.play().catch(()=>{});
  }
  function onVideoMetadata(e) {
    if (viewer.classList.contains('open') && modalMedia===e.currentTarget) fitVideo(e.currentTarget);
  }
  function closeViewer() {
    if (!viewer.classList.contains('open')) return;
    session++;
    if (document.fullscreenElement && viewer.contains(document.fullscreenElement)) document.exitFullscreen?.().catch(()=>{});
    viewer.classList.remove('open');viewer.style.display='none';
    if (videoParking) {
      const {video,marker,parent,previous}=videoParking;
      video.removeEventListener('loadedmetadata',onVideoMetadata);
      video.removeEventListener('resize',onVideoMetadata);
      if (marker.parentNode) marker.parentNode.replaceChild(video,marker);
      else if (parent.isConnected) parent.appendChild(video);
      video.controls=previous.controls;
      if (previous.style===null) video.removeAttribute('style');
      else video.setAttribute('style',previous.style);
      if (previous.paused) video.pause();
      videoParking=null;
      modalMedia=null;
    } else if (modalMedia) {
      if (modalMedia instanceof HTMLVideoElement) modalMedia.pause();
      modalMedia.remove();modalMedia=null;
    }
    originalVideo=null;
    detail.textContent='';
    fullscreenButton.style.display='none';
    imageTools.classList.remove('active');
    imageStage.classList.remove('active');
    imageCanvas.replaceChildren();
    imageURL='';
    if (priorFocus?.isConnected) priorFocus.focus();
    update();
  }
  function toggleDock(force) {
    const opened=typeof force==='boolean'?force:!dockMenu.classList.contains('open');
    dockMenu.classList.toggle('open',opened);
    dockToggle.setAttribute('aria-expanded',String(opened));
    dockToggle.textContent=opened?'Media ▴':'Media ▾';
  }
  dockToggle.addEventListener('click',()=>toggleDock());
  dockImage.addEventListener('click',()=>{toggleDock(false);openImage();});
  dockVideo.addEventListener('click',()=>{toggleDock(false);currentVideo=selectVideo();openVideo();});
  // The grip alone drags the small menu, leaving clicks on menu options reliable.
  const grip=shadow.querySelector('.dock-grip');
  let dockDrag=null;
  grip.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    const r=dock.getBoundingClientRect();
    dockDrag={x:e.clientX-r.left,y:e.clientY-r.top};
    grip.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  grip.addEventListener('pointermove',e=>{
    if(!dockDrag)return;
    const x=Math.max(0,Math.min(innerWidth-dock.offsetWidth,e.clientX-dockDrag.x));
    const y=Math.max(0,Math.min(innerHeight-dock.offsetHeight,e.clientY-dockDrag.y));
    dock.style.left=`${x}px`;dock.style.top=`${y}px`;dock.style.right='auto';
  });
  const stopDockDrag=()=>dockDrag=null;
  grip.addEventListener('pointerup',stopDockDrag);
  grip.addEventListener('pointercancel',stopDockDrag);
  document.addEventListener('pointerdown',e=>{
    if(dockMenu.classList.contains('open') && !e.composedPath().includes(dock))toggleDock(false);
  },true);
  shadow.querySelector('.expand-video').addEventListener('click',openVideo);
  imageButton.addEventListener('click',openImage);
  fitImageBtn.addEventListener('click',()=>{
    imageMode='fit';fitImageBtn.setAttribute('aria-pressed','true');actualImageBtn.setAttribute('aria-pressed','false');applyImageSize();
  });
  actualImageBtn.addEventListener('click',()=>{
    imageMode='actual';fitImageBtn.setAttribute('aria-pressed','false');actualImageBtn.setAttribute('aria-pressed','true');applyImageSize();
  });
  saveImageBtn.addEventListener('click',()=>{
    if (!imageURL || !(modalMedia instanceof HTMLImageElement)) {detail.textContent='画像の読込完了後に保存できます';return;}
    saveImageBtn.disabled=true;
    const filename=`instagram-image-${new Date().toISOString().replace(/[:.]/g,'-')}.jpg`;
    try {
      chrome.runtime.sendMessage({type:'download-current-image',url:imageURL,filename},response=>{
        saveImageBtn.disabled=false;
        if (chrome.runtime.lastError || !response?.ok) {
          detail.textContent='直接保存できませんでした。画像を別タブで開いて保存してください。';
          window.open(imageURL,'_blank','noopener,noreferrer');
        } else detail.textContent=`画像の保存を開始しました：${filename}`;
      });
    } catch (_) {saveImageBtn.disabled=false;window.open(imageURL,'_blank','noopener,noreferrer');}
  });
  closeButton.addEventListener('click',closeViewer);
  fullscreenButton.addEventListener('click', async ()=>{
    const video=modalMedia;
    if (!(video instanceof HTMLVideoElement)) return;
    try {
      await video.requestFullscreen();
      // Inline important sizing used for windowed mode otherwise overrides
      // fullscreen styles on some Chrome/Instagram combinations.
      video.style.setProperty('width','100vw','important');
      video.style.setProperty('height','100vh','important');
      video.style.setProperty('max-width','100vw','important');
      video.style.setProperty('max-height','100vh','important');
      video.style.setProperty('object-fit','contain','important');
    } catch (_) {
      detail.textContent='全画面表示に切り替えられませんでした';
    }
  });
  const onFullscreenChange=()=>{
    if (!(modalMedia instanceof HTMLVideoElement)) return;
    const video=modalMedia;
    if (shadow.fullscreenElement === video || document.fullscreenElement === video) {
      video.style.setProperty('width','100vw','important');
      video.style.setProperty('height','100vh','important');
      video.style.setProperty('object-fit','contain','important');
    } else {
      video.style.removeProperty('max-width');
      video.style.removeProperty('max-height');
      fitVideo(video);
    }
  };
  shadow.addEventListener('fullscreenchange',onFullscreenChange);
  document.addEventListener('fullscreenchange',onFullscreenChange);
  viewer.addEventListener('click',e=>{if(e.target===viewer) closeViewer();});
  document.addEventListener('keydown',e=>{if(e.altKey && e.shiftKey && e.code==='KeyI' && !viewer.classList.contains('open')) {e.preventDefault();openImage();return;} if(e.key==='Escape' && viewer.classList.contains('open')) {e.preventDefault();closeViewer();}},true);
  setInterval(update,300);
  addEventListener('scroll',update,{capture:true,passive:true});
  addEventListener('resize',()=>{update(); if(modalMedia instanceof HTMLVideoElement) fitVideo(modalMedia); else if(modalMedia) applyImageSize();},{passive:true});
  update();
})();
