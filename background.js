chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== 'download-current-image') return;
  try {
    const u = new URL(message.url);
    if (u.protocol !== 'https:' || !sender.url || !new URL(sender.url).hostname.endsWith('instagram.com')) {
      sendResponse({ok:false,error:'Invalid source'});return;
    }
    const filename = typeof message.filename === 'string' && /^instagram-image-[\w-]+\.jpg$/.test(message.filename)
      ? message.filename : 'instagram-image.jpg';
    chrome.downloads.download({url:u.href,filename,saveAs:true},id => {
      if(chrome.runtime.lastError || id == null) sendResponse({ok:false,error:chrome.runtime.lastError?.message});
      else sendResponse({ok:true,id});
    });
  } catch(e) { sendResponse({ok:false,error:String(e)}); }
  return true;
});
