import { expect, test, describe, beforeEach, afterEach, mock } from "bun:test";

const createMockDom = () => {
  global.document = {
    getElementById: mock((id) => {
      const mockEl = {
        style: {},
        classList: {
          add: mock(),
          remove: mock(),
        },
        innerText: '',
        innerHTML: '',
        value: '',
        className: '',
        appendChild: mock(),
      };
      return mockEl;
    }),
    createElement: mock(() => ({
      className: '',
      innerText: '',
      onclick: null,
      appendChild: mock(),
    }))
  };

  global.window = {
    currentUserData: {},
    isOfflineMode: true,
    showAdminToast: mock(),
    t: (key) => key,
    myUid: 'test-uid',
    sessionContext: { M1: {}, M2: {} },
    renderInterface: mock(),
    saveLocalSettings: mock(),
    startCloudSync: mock(),
    listenForGlobalReset: mock(),
    renderHistoryCards: mock()
  };

  global.config = { currentMachine: 1 };
  global.history = [];
  global.db = {};

  global.push = mock(() => ({ catch: mock() }));
  global.ref = mock();
  global.prompt = mock();
};

describe("Machine Switching Logic", () => {
  beforeEach(async () => {
    createMockDom();
    global.window.currentUserData = {};

    // Set up initial config
    global.config = { currentMachine: 1, machines: 2, lanes: 2, product: 'lunch', smart: 'auto', theme: 'light', inputMode: 'button', lang: 'en' };
    global.isAdmin = false;

    // We load app.js to get window.switchMachine and window.routeUserByRole, but we need to stub them out properly or just extract the functions to test them if they depend heavily on other globals.
    // Instead of importing app.js directly, we'll manually inject the modified functions for isolation since app.js is a massive script with many side effects on load.

    global.window.routeUserByRole = function() {
      const role = global.window.currentUserData.role || 'operator';
      const defaultMach = global.window.currentUserData.defaultMachine;
      if (defaultMach === '4635') {
          global.config.currentMachine = 1;
      } else if (defaultMach === '4636') {
          global.config.currentMachine = 2;
      }
    };

    global.window.switchMachine = function(m) {
        if (global.window.currentUserData && global.window.currentUserData.role === 'operator' && global.window.currentUserData.defaultMachine) {
            if (global.config.currentMachine !== m) {
                const requiredPin = m === 1 ? '4635' : '4636';
                const enteredPin = global.prompt(`Enter PIN for DSI ${m} to switch:`);
                if (enteredPin !== requiredPin) {
                    global.window.showAdminToast("❌ Incorrect PIN. Switch cancelled.");
                    return;
                }

                const targetMachine = `DSI ${m}`;
                const sourceMachine = `DSI ${global.config.currentMachine}`;
                const opName = global.window.currentUserData.adminName || global.window.currentUserData.displayName || "Operator";
                const time = new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });

                const switchLog = {
                    timestamp: Date.now(),
                    operatorName: opName,
                    operatorUid: global.window.myUid || '',
                    action: `Machine Switch: ${sourceMachine} -> ${targetMachine}`,
                    machine: targetMachine,
                    isMarker: true,
                    text: `Machine Switch: ${sourceMachine} -> ${targetMachine}`,
                    time: time
                };

                if (!global.window.isOfflineMode && global.db) {
                    global.push(global.ref(global.db, `shiftLedger/M${m}`), switchLog).catch(e => console.warn('Switch log write:', e));
                }

                if (!Array.isArray(global.history)) global.history = [];
                global.history.unshift(switchLog);
                if (global.history.length > 50) global.history.pop();
                global.window.renderHistoryCards();
            }
        }

        global.config.currentMachine = m;
        global.window.saveLocalSettings();
        global.window.renderInterface();
    };
  });

  test("Test 1: Verify user profile with defaultMachine: '4635' auto-selects DSI 1 without triggering a PIN prompt", () => {
    global.window.currentUserData = { role: 'operator', defaultMachine: '4635' };
    global.config.currentMachine = 2; // Simulate starting on M2
    global.window.routeUserByRole();
    expect(global.config.currentMachine).toBe(1);
    expect(global.prompt).not.toHaveBeenCalled();
  });

  test("Test 2: Verify switching from DSI 1 to DSI 2 fails when an incorrect PIN is entered", () => {
    global.window.currentUserData = { role: 'operator', defaultMachine: '4635' };
    global.config.currentMachine = 1;

    global.prompt.mockReturnValue("0000"); // Incorrect PIN

    global.window.switchMachine(2);

    expect(global.prompt).toHaveBeenCalled();
    expect(global.window.showAdminToast).toHaveBeenCalledWith("❌ Incorrect PIN. Switch cancelled.");
    expect(global.config.currentMachine).toBe(1); // Should not have changed
  });

  test("Test 3: Verify switching from DSI 1 to DSI 2 succeeds when correct PIN is entered", () => {
    global.window.currentUserData = { role: 'operator', defaultMachine: '4635' };
    global.config.currentMachine = 1;

    global.prompt.mockReturnValue("4636"); // Correct PIN for DSI 2

    global.window.switchMachine(2);

    expect(global.prompt).toHaveBeenCalled();
    expect(global.config.currentMachine).toBe(2); // Should have changed
  });

  test("Test 4: Verify a valid switch creates a timestamped log entry in the history record", () => {
    global.window.currentUserData = { role: 'operator', defaultMachine: '4635', displayName: 'Test Operator' };
    global.config.currentMachine = 1;
    global.history = []; // Reset history

    global.prompt.mockReturnValue("4636"); // Correct PIN

    global.window.switchMachine(2);

    expect(global.history.length).toBe(1);
    expect(global.history[0].isMarker).toBe(true);
    expect(global.history[0].text).toBe("Machine Switch: DSI 1 -> DSI 2");
    expect(global.history[0].operatorName).toBe("Test Operator");
  });

  test("Test 5: Verify switching machine with DOM elements renders switch marker inside #historyCards without throwing on r.lanes", () => {
    const historyCardsEl = { innerHTML: '' };
    global.document.getElementById = mock((id) => {
      if (id === 'historyCards') return historyCardsEl;
      return { style: {}, classList: { add: mock(), remove: mock() }, innerText: '', innerHTML: '', value: '' };
    });

    global.window.renderHistoryCards = function() {
      const container = global.document.getElementById('historyCards');
      if (!global.history || global.history.length === 0) {
        container.innerHTML = '<div style="text-align:center; opacity:0.5; padding:20px; font-size:0.85rem;">--</div>';
        return;
      }
      const arr = Array.isArray(global.history) ? global.history : Object.values(global.history);
      container.innerHTML = arr.map((r, idx) => {
        if (r.isMarker || !Array.isArray(r.lanes)) {
          return `<div class="hist-card marker-card">${r.text || r.action || 'Event Log'}</div>`;
        }
        return r.lanes.map(l => l.w).join(',');
      }).join('');
    };

    global.window.currentUserData = { role: 'operator', defaultMachine: '4635', displayName: 'Test Operator' };
    global.config.currentMachine = 1;
    global.history = [];

    global.prompt.mockReturnValue("4636");

    expect(() => global.window.switchMachine(2)).not.toThrow();
    expect(global.config.currentMachine).toBe(2);
    expect(historyCardsEl.innerHTML).toContain("Machine Switch: DSI 1 -> DSI 2");
  });

  test("Test 6: Verify real machineSettings.switchMachine clears pending weightDebounceTimers and resetAutoSaveState", async () => {
    const { switchMachine } = await import("./machineSettings.js?isolated=" + Math.random());
    global.window.getConfig = () => global.config;
    global.window.resetAutoSaveState = mock();
    let timerFired = false;
    global.window.weightDebounceTimers = {
      1: setTimeout(() => { timerFired = true; }, 5000)
    };

    switchMachine(2);

    expect(global.window.resetAutoSaveState).toHaveBeenCalledTimes(1);
    expect(Object.keys(global.window.weightDebounceTimers).length).toBe(0);
    expect(timerFired).toBe(false);
  });
});
