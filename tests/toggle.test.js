const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function fixture() {
  const state = {reloaded: []};
  const event = name => ({addListener(handler) {state[name] = handler;}});
  const chrome = {
    runtime: {onInstalled: event('install'), onStartup: event('startup')},
    action: {
      onClicked: event('click'),
      setTitle({title}) {state.title = title;},
      setBadgeBackgroundColor() {},
      setBadgeText({text}) {state.badge = text;}
    },
    storage: {local: {
      async get(defaults) {return state.value ?? defaults;},
      async set(value) {state.value = value;}
    }},
    declarativeNetRequest: {
      async updateEnabledRulesets({enableRulesetIds, disableRulesetIds}) {
        state.rule = enableRulesetIds.includes('archivo');
        assert.equal(disableRulesetIds.includes('archivo'), !state.rule);
      }
    },
    tabs: {
      async query({url}) {
        assert.equal(url, 'https://www.pocketgamer.com/*');
        return ['/ios/?page=1987','/chopper/review/','/chopper/review/?page=1','/','/ios/']
          .map((path,id) => ({id, url:'https://www.pocketgamer.com'+path, discarded:id===4}));
      },
      async reload(id) {
        assert.equal(state.rule, state.value.enabled);
        state.reloaded.push(id);
      }
    }
  };
  state.run = file => vm.runInNewContext(fs.readFileSync(require.resolve('../extension/'+file),'utf8'), {chrome,URL,console});
  state.run('background.js');
  return state;
}

test('toggle restores original pages, persists, and survives rapid clicks', async () => {
  const f = fixture();
  await f.install();
  assert.equal(f.rule,true);
  await f.click();
  assert.equal(f.rule,false);
  assert.equal(f.badge,'OFF');
  assert.deepEqual(f.reloaded,[0,1]);
  f.rule = true;
  await f.startup();
  assert.equal(f.rule,false);
  await f.install();
  assert.equal(f.rule,false);
  // Both readers must return before accessing location or document.
  await f.run('archivo.js');
  await f.run('articulo.js');
  await Promise.all([f.click(),f.click(),f.click()]);
  assert.equal(f.value.enabled,true);
  assert.equal(f.rule,true);
  assert.equal(f.badge,'');
  assert.match(f.title,/Desactivar/);
  assert.deepEqual(f.reloaded,[0,1,0,1,0,1,0,1]);
});
