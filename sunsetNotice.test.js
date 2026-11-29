import { expect, test, describe, beforeEach, mock } from "bun:test";

mock.module("https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js", () => ({
    ref: mock((db, path) => path),
    update: mock(() => Promise.resolve()),
    push: mock(() => ({ key: "mock-key", catch: mock() })),
    goOnline: mock(),
    goOffline: mock(),
}));

describe("Sunset Retirement Notice Overlay", () => {
    let storeMap;
    let overlayEl;
    let dismissBtnEl;
    let sunsetEnEl;
    let sunsetEsEl;
    let docListeners;
    let overlayListeners;
    let mod;
    let seq = 0;

    const PRE_SUNSET_MS = new Date(2026, 11, 31, 23, 59, 59).getTime();
    const POST_SUNSET_MS = new Date(2027, 0, 1, 0, 0, 0).getTime();

    beforeEach(async () => {
        storeMap = new Map();
        docListeners = {};
        overlayListeners = {};

        overlayEl = {
            style: { display: "none", zIndex: "" },
            attrs: {},
            setAttribute(k, v) { this.attrs[k] = v; },
            getAttribute(k) { return this.attrs[k]; },
            querySelectorAll: mock(() => []),
            addEventListener: mock((evt, fn) => { overlayListeners[evt] = fn; }),
            removeEventListener: mock((evt, fn) => {
                if (overlayListeners[evt] === fn) delete overlayListeners[evt];
            }),
        };

        dismissBtnEl = {
            style: { display: "none" },
            hidden: false,
        };

        const makeClassList = (initial = []) => {
            const set = new Set(initial);
            return {
                add: (c) => set.add(c),
                remove: (c) => set.delete(c),
                contains: (c) => set.has(c),
                toggle: (c, force) => {
                    if (force === undefined) {
                        if (set.has(c)) { set.delete(c); return false; }
                        set.add(c); return true;
                    }
                    if (force) set.add(c); else set.delete(c);
                    return !!force;
                },
            };
        };

        sunsetEnEl = { classList: makeClassList(["active"]) };
        sunsetEsEl = { classList: makeClassList([]) };

        global.sessionStorage = {
            getItem: mock((k) => (storeMap.has(k) ? storeMap.get(k) : null)),
            setItem: mock((k, v) => { storeMap.set(k, String(v)); }),
            removeItem: mock((k) => { storeMap.delete(k); }),
            clear: mock(() => { storeMap.clear(); }),
        };

        global.localStorage = {
            getItem: mock(() => null),
            setItem: mock(),
            removeItem: mock(),
            clear: mock(),
        };

        global.document = {
            getElementById: mock((id) => {
                if (id === "sunsetNoticeOverlay") return overlayEl;
                if (id === "sunsetDismissBtn") return dismissBtnEl;
                if (id === "sunsetLangEn") return sunsetEnEl;
                if (id === "sunsetLangEs") return sunsetEsEl;
                if (id === "langToggleBtnOp" || id === "langToggleBtnSup") return { innerText: "" };
                if (id === "lanesContainer") return { children: [] };
                if (id === "supervisorDashboard") return { style: { display: "none" } };
                return null;
            }),
            querySelectorAll: mock(() => []),
            addEventListener: mock((evt, fn) => { docListeners[evt] = fn; }),
            removeEventListener: mock((evt, fn) => {
                if (docListeners[evt] === fn) delete docListeners[evt];
            }),
            body: { classList: makeClassList() },
        };

        const mockConfig = { lang: "en", theme: "light", currentMachine: 1, lanes: 4, product: "lunch" };
        global.window = {
            getConfig: mock(() => mockConfig),
            saveLocalSettings: mock(),
            getStore: mock(() => null),
            getHistory: mock(() => null),
            getCachedHistories: mock(() => null),
            isOfflineMode: false,
            db: null,
        };

        seq++;
        mod = await import(`./machineSettings.js?isolated=sunset_${seq}`);
    });

    test("SUNSET_CUTOFF_MS matches Jan 1, 2027 00:00:00 local time", () => {
        expect(mod.SUNSET_CUTOFF_MS).toBe(POST_SUNSET_MS);
        expect(mod.isPostSunset(PRE_SUNSET_MS)).toBe(false);
        expect(mod.isPostSunset(POST_SUNSET_MS)).toBe(true);
    });

    test("Pre-sunset (2026-12-31T23:59:59 local) shows overlay with dismiss button and persists sessionStorage dismissal", () => {
        const res = mod.initSunsetNotice(PRE_SUNSET_MS);

        expect(res).toEqual({ shown: true, postSunset: false });
        expect(overlayEl.style.display).toBe("flex");
        expect(dismissBtnEl.style.display).toBe("block");
        expect(dismissBtnEl.hidden).toBe(false);
        expect(overlayEl.getAttribute("data-sunset-mode")).toBe("dismissible");

        // Dismiss via button handler
        const closed = mod.dismissSunsetNotice();
        expect(closed).toBe(true);
        expect(overlayEl.style.display).toBe("none");
        expect(global.sessionStorage.setItem).toHaveBeenCalledWith("sunsetNoticeDismissed", "1");
        expect(storeMap.get("sunsetNoticeDismissed")).toBe("1");

        // Re-running startup check in same session stays hidden
        const secondRes = mod.initSunsetNotice(PRE_SUNSET_MS);
        expect(secondRes).toEqual({ shown: false, postSunset: false });
        expect(overlayEl.style.display).toBe("none");
    });

    test("Pre-sunset allows dismissing via Escape key and backdrop click", () => {
        mod.initSunsetNotice(PRE_SUNSET_MS);
        expect(typeof docListeners.keydown).toBe("function");
        expect(typeof overlayListeners.click).toBe("function");

        // Escape closes overlay and records sessionStorage
        docListeners.keydown({ key: "Escape" });
        expect(overlayEl.style.display).toBe("none");
        expect(storeMap.get("sunsetNoticeDismissed")).toBe("1");

        // Reset sessionStorage and test backdrop click
        storeMap.clear();
        mod.initSunsetNotice(PRE_SUNSET_MS);
        expect(overlayEl.style.display).toBe("flex");

        // Clicking inside modal (target !== overlay) should NOT dismiss
        overlayListeners.click({ target: {} });
        expect(overlayEl.style.display).toBe("flex");

        // Clicking backdrop (target === overlay) SHOULD dismiss
        overlayListeners.click({ target: overlayEl });
        expect(overlayEl.style.display).toBe("none");
        expect(storeMap.get("sunsetNoticeDismissed")).toBe("1");
    });

    test("Post-sunset (2027-01-01T00:00:00 local) ignores sessionStorage dismissal, hides dismiss button, and blocks closing", () => {
        // Simulate prior pre-sunset dismissal in sessionStorage
        storeMap.set("sunsetNoticeDismissed", "1");

        const res = mod.initSunsetNotice(POST_SUNSET_MS);

        expect(res).toEqual({ shown: true, postSunset: true });
        expect(overlayEl.style.display).toBe("flex");
        expect(dismissBtnEl.style.display).toBe("none");
        expect(dismissBtnEl.hidden).toBe(true);
        expect(overlayEl.getAttribute("data-sunset-mode")).toBe("permanent");

        // No Escape or backdrop dismiss listeners attached
        expect(docListeners.keydown).toBeUndefined();
        expect(overlayListeners.click).toBeUndefined();

        // Programmatic dismissal is refused
        expect(mod.dismissSunsetNotice()).toBe(false);
        expect(mod.dismissSunsetNotice(POST_SUNSET_MS)).toBe(false);
        expect(overlayEl.style.display).toBe("flex");
    });

    test("Guards cleanly when sessionStorage is undefined in headless environments", () => {
        const savedSS = global.sessionStorage;
        global.sessionStorage = undefined;
        try {
            expect(() => mod.initSunsetNotice(PRE_SUNSET_MS)).not.toThrow();
            expect(overlayEl.style.display).toBe("flex");
            expect(() => mod.dismissSunsetNotice(PRE_SUNSET_MS)).not.toThrow();
            expect(overlayEl.style.display).toBe("none");
        } finally {
            global.sessionStorage = savedSS;
        }
    });

    test("Provides exact English and Spanish bilingual copy and toggles active indicator", async () => {
        await import(`./translations.js?isolated=sunset_i18n_${seq}`);

        // English copy
        global.window.getConfig().lang = "en";
        expect(window.t("sunsetTitle")).toBe("This App Is Retiring — December 31, 2026");
        expect(window.t("sunsetBody")).toBe(
            "Thank you to everyone who has been part of the development process of this GitHub app. It served its purpose well—finding practical solutions to real pain points in the industry—and on December 31, 2026, this legacy version will officially be sunset. The new app is a refined evolution of everything built here, engineered for better performance and reliability, and it will continue expanding toward feature parity wherever it makes sense."
        );
        expect(window.t("sunsetAndroidBeta")).toBe(
            "Android Beta Access: If you use an Android device, email below to be added to the beta tester page."
        );
        expect(window.t("sunsetOutsideTeams")).toBe(
            "Other Teams & Facilities: If you are an outside user interested in bringing this app to your own work environment, reach out directly. CliftWorks takes its reputation seriously, and we will work with you to design a system that fits your operation best."
        );
        expect(window.t("sunsetOpenWebApp")).toBe("Open New Web App");
        expect(window.t("sunsetEmailCta")).toBe("Email CliftWorks");
        expect(window.t("sunsetDismiss")).toBe("Continue to Legacy App");

        // Toggle to Spanish
        window.toggleLanguage();
        expect(global.window.getConfig().lang).toBe("es");
        expect(sunsetEnEl.classList.contains("active")).toBe(false);
        expect(sunsetEsEl.classList.contains("active")).toBe(true);

        // Spanish copy
        expect(window.t("sunsetTitle")).toBe("Esta aplicación se retirará el 31 de diciembre de 2026");
        expect(window.t("sunsetBody")).toBe(
            "Gracias a todos los que formaron parte del desarrollo de esta aplicación de GitHub. Cumplió su propósito al encontrar soluciones prácticas a problemas reales de la industria, y el 31 de diciembre de 2026, esta versión anterior será retirada oficialmente. La nueva aplicación es un producto refinado de todo lo construido aquí y seguirá avanzando hacia la paridad de funciones donde tenga más sentido."
        );
        expect(window.t("sunsetAndroidBeta")).toBe(
            "Acceso Beta para Android: Si utilizas un dispositivo Android, envía un correo electrónico abajo para agregarte a la página de probadores beta."
        );
        expect(window.t("sunsetOutsideTeams")).toBe(
            "Otros equipos e instalaciones: Si eres un usuario externo interesado en usar esta nueva aplicación en tu entorno de trabajo, contáctanos directamente. CliftWorks se toma muy en serio su reputación y diseñaremos el sistema que mejor se adapte a tu operación."
        );
        expect(window.t("sunsetOpenWebApp")).toBe("Abrir Nueva App Web");
        expect(window.t("sunsetEmailCta")).toBe("Enviar Correo a CliftWorks");
        expect(window.t("sunsetDismiss")).toBe("Continuar a la app anterior");
    });
});
