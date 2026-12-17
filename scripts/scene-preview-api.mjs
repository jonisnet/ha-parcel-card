import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
export async function loadScenePreview({ phu = true } = {}) {
    const elements = new Map();
    const fixture = JSON.parse(await readFile(new URL('./scene-preview-phu.json', import.meta.url), 'utf8'));
    class Element { attachShadow() { this.shadowRoot = {}; } }
    const context = vm.createContext({
        // The card registers page listeners for its self-update and start-tab handling.
        window: { LitElement: Element, html: () => '', css: () => '', addEventListener() {} },
        document: { addEventListener() {}, visibilityState: 'visible' },
        HTMLElement: Element,
        customElements: { get: name => elements.get(name), define: (name, value) => elements.set(name, value) },
        console: { info() {} },
    });
    if (phu) context.window.customIconsets = { phu: async name => fixture.icons[name] || '' };
    vm.runInContext(await readFile(new URL('../ha-parcel-card.js', import.meta.url), 'utf8'), context);
    // The card defines itself once Home Assistant's Lit is found (an async step since v2.0.9),
    // so wait for its scene API instead of reading it right away.
    for (let i = 0; i < 100 && !context.window.HAParcelCard?.stepScenes; i++) {
        await new Promise((resolve) => setTimeout(resolve, 0));
    }
    const api = context.window.HAParcelCard.stepScenes;
    await api.preload(api.types);
    return { api, context, elements };
}
