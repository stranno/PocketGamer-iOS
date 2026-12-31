'use strict';

const rules = chrome.declarativeNetRequest;

async function showState(enabled) {
  await Promise.all([
    chrome.action.setBadgeBackgroundColor({color: '#465568'}),
    chrome.action.setBadgeText({text: enabled ? '' : 'OFF'}),
    chrome.action.setTitle({title: enabled
      ? 'Pocket Gamer · Desactivar vista simplificada'
      : 'Pocket Gamer · Activar vista simplificada'})
  ]);
}

async function applyState(enabled) {
  await rules.updateEnabledRulesets({
    enableRulesetIds: enabled ? ['archivo'] : [],
    disableRulesetIds: enabled ? [] : ['archivo']
  });
  await showState(enabled);
}

async function synchronize(toggle) {
  const {enabled} = await chrome.storage.local.get({enabled: true});
  if (!toggle) return applyState(enabled);

  await applyState(!enabled);
  try {
    await chrome.storage.local.set({enabled: !enabled});
  } catch (error) {
    await applyState(enabled);
    throw error;
  }

  // Reload only pages covered by the extension, after both settings agree.
  const tabs = await chrome.tabs.query({url: 'https://www.pocketgamer.com/*'});
  for (const tab of tabs) {
    if (!tab.url || tab.discarded) continue;
    const url = new URL(tab.url);
    if (url.pathname === '/ios/' || (!url.search && /^\/[^/]+\/[^/]+\/$/.test(url.pathname))) {
      await chrome.tabs.reload(tab.id).catch(console.warn);
    }
  }
}

// Serialize rapid clicks and restore static rule preferences after updates.
let pending = Promise.resolve();
function queue(toggle = false) {
  pending = pending.then(() => synchronize(toggle)).catch(console.error);
  return pending;
}
chrome.runtime.onInstalled.addListener(() => queue());
chrome.runtime.onStartup.addListener(() => queue());
chrome.action.onClicked.addListener(() => queue(true));
