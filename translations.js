// =====================================================================
// TRANSLATIONS.JS — i18n Dictionary + Translation Engine
// All text strings and language functions live here.
// To add a new language: duplicate the 'es' block with new locale key.
// =====================================================================

const i18n = {
    en: {
        title: "The Advantage", target: "Target", lane: "LANE", density: "DENSITY", avgWt: "AVG WEIGHT",
        newDens: "New Density:", tapApply: "TAP TO APPLY", history: "Shift History", saveCheck: "SAVE CHECK",
        clearTable: "CLEAR TABLE", clearTableConfirm: "Clear shift history?", deleteEntryConfirm: "Delete this history entry?", wipeYieldConfirm: "Permanently delete all saved yield history?", lineAvg: "LINE AVG", lineSd: "LINE SD", options: "⚙️ Options",
        dispName: "Your Display Name", targetWt: "Target Weight (g)", unlockMethod: "Unlock Method",
        machines: "Machines", config: "Configuration", prodMode: "Product Mode", smartMode: "Smart Mode",
        theme: "Theme", enableAlerts: "🔔 ENABLE SYSTEM ALERTS", reset: "FACTORY RESET (LOCAL)",
        lunch: "Lunch", bfast: "Breakfast", dispatch: "📻 Line Dispatch", weightOff: "⚖️ WEIGHT OFF",
        maintReq: "🔧 MAINTENANCE REQ", send: "SEND", radioOpen: "Radio channel open...",
        accessPending: "🔒 Access Pending", accessWait: "Your device is waiting for Admin approval.",
        identify: "Identify Yourself to Admin", pingAdmin: "PING ADMIN FOR ACCESS", workOffline: "WORK OFFLINE",
        cmdCenter: "👑 Command Center", pendingAppr: "⏳ Pending Approvals", allUsers: "All Users",
        lockBtn: "Lock Button (Default)", longPress: "Long Press (1s)", doubleTap: "Double Tap",
        dualLane: "Dual Lane", quadLane: "Quad Lane", changeTarget: "⚠️ Change target weight mid-shift?",
        enterName: "Enter your name / role...", typeMsg: "Type message...",
        errWt: "⚖️ WEIGHT OFF: Need calibration.", errMech: "🔧 MAINTENANCE: Mechanical failure.",
        weighNow: "⚠️ WEIGH NOW", driftingFast: "DRIFTING FAST",
        systemGuideBtn: "🧠 SYSTEM GUIDE", systemGuideTitle: "🧠 System Guide",
        helpDotTitle: "🟢 Status Dot & Connection Reset",
        helpDotText: "Shows live connection status. Green = syncing. Red = offline. Yellow = pushing data. Tap it to force a radio reset if stuck.",
        helpPveTitle: "⏱️ Predictive Velocity Engine (PVE)",
        helpPveText: "Anticipates drift before it happens. Watches your last 3 checks, calculates drift speed, and shows a countdown runway bar. Under 15 min: red alert. Under 5 min: vibrate + WEIGH NOW.",
        helpAdaptTitle: "🤖 SMART Adapt",
        helpAdaptText: "Auto-tunes density based on how your cutter is actually behaving. Activates after 2 misses. Ignores swings over 15g (woody breast, double-stack). Shuts off after 2 stable hits. Bails out after 5 consecutive failures — check the hardware.",
        helpSnipeTitle: "🎯 SMART-S (Snipe Override)",
        helpSnipeText: "Reduces department-wide STD across all machines. Supervisor broadcasts a target to your lane. Card glows red: FIX TO Xg. Card glows green: LOCKED ON TARGET. Density locks once you hit the pocket.",
        helpMatrixTitle: "🔧 Maintenance Matrix",
        helpMatrixText: "Log hardware faults as Degraded or Hard Down. Times are recorded to the OEE ledger. Tap 🧠 SMART ROUTE on a degraded cutter to see the optimal reassignment for remaining healthy cutters.",
        helpYieldTitle: "📊 Live Yield & Kerf Loss",
        helpYieldText: "Enter Fillets, Nuggets, and Trim. The app multiplies output by 1.03 to account for 3% waterjet kerf vapor loss — matching your company EOS reports. Trim over 22% turns red.",
        helpStreamTitle: "💧 Stream Test Compliance",
        helpStreamText: "Mandatory inspections at 1:10 AM, 3:45 AM, and 5:45 AM. Tap the banner, inspect the cutout, photo optional. Result is logged to the Supervisor Ledger with your name and timestamp.",
        dispatchWarningConfirm: "Dispatch weight warning to {machine} Lane {lane}?",
        offTargetMsg: "⚠️ OFF TARGET: Please check weight on {machine}, Lane {lane}.",
        maintMatrix: "Hardware Matrix", maintHint: "Tap a component to toggle its status.",
        waterjets: "Waterjet Cutters", belts: "Transport Belts",
        infeed: "Infeed", outfeed: "Outfeed", nuggetBelt: "Nuggets", filletBelt: "Fillets",
        faultReason: "Fault Reason", notesOpt: "Notes (Optional)",
        disable: "DISABLE", repair: "REPAIR", close: "CLOSE",
        maintLogs: "Maintenance Logs", backToMatrix: "BACK TO MATRIX",
        noLogs: "No downtime logged yet.", loadingLogs: "Loading logs...",
        sysRunning: "RUNNING", sysDegraded: "DEGRADED",
        allActive: "All components active. Tap for Maintenance.",
        compsDown: "component(s) down. TAP TO VIEW.", selectReason: "-- Select Reason --",
        comp_bin: "Infeed Belt", comp_bout: "Outfeed Belt", comp_bnug: "Nugget Belt", comp_bfil: "Fillet Belt",
        f_orifice: "Orifice", f_blocker: "Blocker", f_water: "Water Line",
        f_tracking: "Belt Tracking", f_broken: "Belt Broken", f_motor: "Motor Failure",
        f_jam: "Product Jam", f_other: "Other",
        disableComp: "Disable", repairComp: "Repair",
        confirmRepair: "Confirm this component is back online before clearing its downtime.",
        cancel: "CANCEL", backOnline: "✅ BACK ONLINE",
        sysDown: "DOWN", globalSys: "System Level", comp_sys: "Entire Machine (Hard Stop)",
        impactLevel: "Impact Level",
        impactDegraded: "⚠️ Reduces Capacity (Degraded)",
        impactDown: "🔴 Stops Machine (Hard Down)",
        endShift: "🏁 END SHIFT",
        endShiftConfirm: "🏁 END SHIFT?\nThis will clear the board for the next operator. The Supervisor Ledger will NOT be deleted.",
        liveYield: "LIVE YIELD UPDATE", trim: "Trim", fillets: "Fillets", nuggets: "Nuggets",
        streamReq: "💧 STREAM TEST REQUIRED", tapToLog: "Tap here to log results",
        stVerify: "Stream Test Verification", stPrompt: "Inspect the cardboard cutout for all active lanes. Are the jet streams cutting cleanly?",
        stPass: "✅ ALL STREAMS VERIFIED", stFail: "⚠️ LOG A FAILURE",
        takePhoto: "📸 Take Photo (Optional)", retakePhoto: "📸 Retake Photo",
        photoBypass: "No photo attached. Proceed without photo?",
        copilotSurrender: "🚨 COPILOT SURRENDER:",
        copilotSurrenderDesc: "Mechanical scatter detected. Surrendered after 5 interventions.",
        machinePrefix: "Machine M",
        lanePrefix: "Lane",
        dsiPrefix: "DSI",
        snipeTarget: "🎯 SNIPE TARGET:",
        lockedOnTarget: "🎯 LOCKED ON TARGET",
        chronicOutlier: "⚠️ CHRONIC OUTLIER: Consistently pulling mean by",
        pullingDeptStd: "Pulling dept STD with",
        fromMean: "from mean",
        totalHardDown: "Total Hard Down (24h)",
        totalDegraded: "Total Degraded (24h)",
        limit: "Limit:",
        ourStory: "Our Story", missionTitle: "Built by an Operator",
        missionText: "I've been in the portioning industry for almost 10 years as a team leader and an operator. For a decade, the reality of the job was \"playing with the machine\" — guessing and adjusting density settings just to chase good weights. You'd check it every 30 minutes, hoping you were still in spec. It was a rhythmic approach to the constant problem of machine variation. Sometimes, all it takes is one issue to destabilize your entire workflow. The high speed and unpredictable nature of production mishaps can send even the most veteran operators spiraling.\n\nI wanted a solution, but a real one didn't exist. The tools we had were too slow, too out of touch, and relied too much on the blind hope that everything would just go smoothly. So, I built one. The Night Shift Advantage was built from the ground up by an operator who understands the chaotic nature of portioning and production. It was engineered to take back control from the chaos that robs your peace of mind. It is rigorously battle-tested. When you use this app, you will understand: it just works.\n\nThis tool can turn a new operator into a veteran, and a veteran into an elite operator. Set your own density formula, or let our SMART Adapt technology handle the headache for you — it accounts for the variation between all cutter performances so you hit your target weights instantly. The Predictive Velocity Engine tells you exactly when a lane is predicted to drift, keeping your target weights in the green for much longer. If there's downtime, you track Degraded vs. Hard Down events in seconds — no scrambling, no lethargic paperwork. And by sharing data securely in the cloud, operators and supervisors finally understand each other's strengths and weaknesses in real-time.\n\nBuilt with the operator front and center. Take back control.",
        sunsetTitle: "This App Is Retiring — December 31, 2026",
        sunsetBody: "Thank you to everyone who has been part of the development process of this GitHub app. It served its purpose well—finding practical solutions to real pain points in the industry—and on December 31, 2026, this legacy version will officially be sunset. The new app is a refined evolution of everything built here, engineered for better performance and reliability, and it will continue expanding toward feature parity wherever it makes sense.",
        sunsetAndroidBeta: "Android Beta Access: If you use an Android device, email below to be added to the beta tester page.",
        sunsetOutsideTeams: "Other Teams & Facilities: If you are an outside user interested in bringing this app to your own work environment, reach out directly. CliftWorks takes its reputation seriously, and we will work with you to design a system that fits your operation best.",
        sunsetOpenWebApp: "Open New Web App",
        sunsetEmailCta: "Email CliftWorks",
        sunsetDismiss: "Continue to Legacy App"
    },
    es: {
        title: "La Ventaja", target: "Objetivo", lane: "CARRIL", density: "DENSIDAD", avgWt: "PESO PROM",
        newDens: "Nueva Densidad:", tapApply: "TOCA PARA APLICAR", history: "Historial de Turno", saveCheck: "GUARDAR",
        clearTable: "BORRAR TABLA", clearTableConfirm: "¿Borrar historial del turno?", deleteEntryConfirm: "¿Eliminar este registro?", wipeYieldConfirm: "¿Eliminar permanentemente todo el historial de rendimiento guardado?", lineAvg: "PROM LÍNEA", lineSd: "SD LÍNEA", options: "⚙️ Opciones",
        dispName: "Tu Nombre", targetWt: "Peso Objetivo (g)", unlockMethod: "Método Desbloqueo",
        machines: "Máquinas", config: "Configuración", prodMode: "Modo Producto", smartMode: "Modo Inteligente",
        theme: "Tema", enableAlerts: "🔔 ACTIVAR ALERTAS", reset: "RESETEO DE FÁBRICA",
        lunch: "Almuerzo", bfast: "Desayuno", dispatch: "📻 Radio de Línea", weightOff: "⚖️ PESO INCORRECTO",
        maintReq: "🔧 REQ. MANTENIMIENTO", send: "ENVIAR", radioOpen: "Canal de radio abierto...",
        accessPending: "🔒 Acceso Pendiente", accessWait: "Tu dispositivo espera aprobación del Admin.",
        identify: "Identifícate al Admin", pingAdmin: "CONTACTAR ADMIN", workOffline: "TRABAJAR OFFLINE",
        cmdCenter: "👑 Centro de Mando", pendingAppr: "⏳ Aprobaciones Pendientes", allUsers: "Todos los Usuarios",
        lockBtn: "Botón Bloqueo", longPress: "Pulsar 1s", doubleTap: "Doble Toque",
        dualLane: "Dos Carriles", quadLane: "Cuatro Carriles", changeTarget: "⚠️ ¿Cambiar objetivo en medio turno?",
        enterName: "Ingresa tu nombre...", typeMsg: "Escribe un mensaje...",
        errWt: "⚖️ PESO INCORRECTO: Requiere calibración.", errMech: "🔧 MANTENIMIENTO: Falla mecánica.",
        weighNow: "⚠️ PESAR AHORA", driftingFast: "DESVIACIÓN RÁPIDA",
        systemGuideBtn: "🧠 GUÍA DEL SISTEMA", systemGuideTitle: "🧠 Guía del Sistema",
        helpDotTitle: "🟢 Punto de Estado y Reconexión",
        helpDotText: "Muestra el estado en tiempo real. Verde = sincronizando. Rojo = desconectado. Amarillo = enviando datos. Tócalo para forzar un reinicio de conexión si está atascado.",
        helpPveTitle: "⏱️ Motor de Velocidad Predictiva (PVE)",
        helpPveText: "Anticipa la desviación antes de que ocurra. Analiza tus últimos 3 pesos y muestra un contador de tiempo. Menos de 15 min: alerta roja. Menos de 5 min: vibración + PESAR AHORA.",
        helpAdaptTitle: "🤖 Adaptación SMART",
        helpAdaptText: "Ajusta la densidad según cómo responde tu cortador. Se activa tras 2 fallos. Ignora saltos mayores de 15g. Se apaga tras 2 aciertos estables. Se cancela tras 5 fallos seguidos — revisa el hardware.",
        helpSnipeTitle: "🎯 SMART-S (Anulación Snipe)",
        helpSnipeText: "Reduce la STD global de toda la planta. El Supervisor envía un objetivo a tu carril. Rojo: FIX TO Xg. Verde: OBJETIVO BLOQUEADO. La densidad se fija cuando alcanzas el rango.",
        helpMatrixTitle: "🔧 Matriz de Mantenimiento",
        helpMatrixText: "Registra fallas como Degradado o Parada. Se registra el tiempo exacto en el historial OEE. Toca 🧠 RUTA INTELIGENTE en un cortador degradado para ver la reasignación óptima.",
        helpYieldTitle: "📊 Rendimiento y Pérdida por Corte",
        helpYieldText: "Ingresa Filetes, Nuggets y Recorte. El sistema multiplica la salida por 1.03 para compensar el 3% de pérdida por vapor del chorro de agua — coincide con los reportes EOS de tu empresa. Recorte sobre 22% se vuelve rojo.",
        helpStreamTitle: "💧 Verificación de Prueba de Flujo",
        helpStreamText: "Inspecciones obligatorias a la 1:10 AM, 3:45 AM y 5:45 AM. Toca el banner, inspecciona el cartón, foto opcional. El resultado queda registrado en el Libro del Supervisor con tu nombre y hora.",
        dispatchWarningConfirm: "¿Enviar alerta de peso a {machine} Carril {lane}?",
        offTargetMsg: "⚠️ FUERA DE OBJETIVO: Por favor revise el peso en {machine}, Carril {lane}.",
        maintMatrix: "Matriz de Hardware", maintHint: "Toca un componente para cambiar su estado.",
        waterjets: "Cortadoras de Agua", belts: "Cintas de Transporte",
        infeed: "Entrada", outfeed: "Salida", nuggetBelt: "Nuggets", filletBelt: "Filetes",
        faultReason: "Razón de Falla", notesOpt: "Notas (Opcional)",
        disable: "DESACTIVAR", repair: "REPARAR", close: "CERRAR",
        maintLogs: "Registros de Mantenimiento", backToMatrix: "VOLVER A LA MATRIZ",
        noLogs: "Sin registros de inactividad.", loadingLogs: "Cargando registros...",
        sysRunning: "ACTIVO", sysDegraded: "DEGRADADO",
        allActive: "Todos activos. Toca para Mantenimiento.",
        compsDown: "comp. inactivos. TOCA PARA VER.", selectReason: "-- Seleccionar Razón --",
        comp_bin: "Cinta de Entrada", comp_bout: "Cinta de Salida", comp_bnug: "Cinta de Nuggets", comp_bfil: "Cinta de Filetes",
        f_orifice: "Orificio", f_blocker: "Bloqueador", f_water: "Línea de Agua",
        f_tracking: "Alineación de Cinta", f_broken: "Cinta Rota", f_motor: "Falla de Motor",
        f_jam: "Atasco de Producto", f_other: "Otro",
        disableComp: "Desactivar", repairComp: "Reparar",
        confirmRepair: "Confirma que el componente está en línea antes de borrar el tiempo.",
        cancel: "CANCELAR", backOnline: "✅ EN LÍNEA",
        sysDown: "DETENIDA", globalSys: "Nivel de Sistema", comp_sys: "Máquina Completa (Parada)",
        impactLevel: "Nivel de Impacto",
        impactDegraded: "⚠️ Reduce Capacidad (Degradado)",
        impactDown: "🔴 Detiene la Máquina (Parada)",
        endShift: "🏁 FINALIZAR TURNO",
        endShiftConfirm: "🏁 ¿FINALIZAR TURNO?\nEsto limpiará la pantalla para el próximo operador. El registro del supervisor NO se borrará.",
        liveYield: "ACTUALIZACIÓN DE RENDIMIENTO", trim: "Recorte", fillets: "Filetes", nuggets: "Nuggets",
        streamReq: "💧 PRUEBA DE CHORRO REQUERIDA", tapToLog: "Toca aquí para registrar",
        stVerify: "Verificación de Chorro", stPrompt: "Inspeccione el corte de cartón. ¿Los chorros están cortando limpiamente?",
        stPass: "✅ TODOS VERIFICADOS", stFail: "⚠️ REGISTRAR FALLA",
        takePhoto: "📸 Tomar Foto (Opcional)", retakePhoto: "📸 Volver a Tomar",
        photoBypass: "Sin foto adjunta. ¿Continuar sin foto?",
        copilotSurrender: "🚨 RENDICIÓN DEL COPILOTO:",
        copilotSurrenderDesc: "Dispersión mecánica detectada. Rendición tras 5 intervenciones.",
        machinePrefix: "Máquina M",
        lanePrefix: "Carril",
        dsiPrefix: "DSI",
        snipeTarget: "🎯 OBJETIVO SNIPE:",
        lockedOnTarget: "🎯 OBJETIVO BLOQUEADO",
        chronicOutlier: "⚠️ VALOR ATÍPICO CRÓNICO: Desviando constantemente la media por",
        pullingDeptStd: "Desviando el STD del depto. con",
        fromMean: "de la media",
        totalHardDown: "Inactividad Total (24h)",
        totalDegraded: "Degradado Total (24h)",
        limit: "Límite:",
        ourStory: "Nuestra Historia", missionTitle: "Creado por un Operador",
        missionText: "Llevo casi 10 años en la industria del porcionado como líder de equipo y operador. Durante una década, la realidad del trabajo era \"jugar con la máquina\" — adivinar y ajustar la densidad solo para alcanzar buenos pesos. Revisabas cada 30 minutos, esperando seguir dentro de los parámetros. Era un enfoque rítmico al problema constante de la variación de la máquina. A veces, un solo problema desestabiliza todo el flujo de trabajo. La velocidad y la naturaleza impredecible de la producción puede hacer espiral incluso a los operadores más veteranos.\n\nQuería una solución real, pero no existía. Las herramientas disponibles eran demasiado lentas, demasiado desconectadas, y dependían demasiado de la esperanza de que todo saliera bien. Así que la construí yo. The Night Shift Advantage fue construida desde cero por un operador que entiende la naturaleza caótica del porcionado y la producción. Fue diseñada para recuperar el control del caos que roba tu paz mental. Está rigurosamente probada en campo. Cuando uses esta aplicación, entenderás: simplemente funciona.\n\nEsta herramienta puede convertir a un operador nuevo en veterano, y a un veterano en un operador élite. Configura tu propia fórmula de densidad, o deja que la tecnología SMART Adapt lo haga por ti — toma en cuenta la variación entre todos los cortadores para que alcances los pesos objetivo al instante. El Motor de Velocidad Predictiva te dice exactamente cuándo se predice que un carril se desviará, manteniendo los pesos en verde por mucho más tiempo. Si hay tiempo de inactividad, registras eventos Degradado vs. Parada en segundos — sin carreras, sin papeleo lento. Y al compartir datos de forma segura en la nube, operadores y supervisores finalmente entienden las fortalezas y debilidades del equipo en tiempo real.\n\nConstruido con el operador al frente. Recupera el control.",
        sunsetTitle: "Esta aplicación se retirará el 31 de diciembre de 2026",
        sunsetBody: "Gracias a todos los que formaron parte del desarrollo de esta aplicación de GitHub. Cumplió su propósito al encontrar soluciones prácticas a problemas reales de la industria, y el 31 de diciembre de 2026, esta versión anterior será retirada oficialmente. La nueva aplicación es un producto refinado de todo lo construido aquí y seguirá avanzando hacia la paridad de funciones donde tenga más sentido.",
        sunsetAndroidBeta: "Acceso Beta para Android: Si utilizas un dispositivo Android, envía un correo electrónico abajo para agregarte a la página de probadores beta.",
        sunsetOutsideTeams: "Otros equipos e instalaciones: Si eres un usuario externo interesado en usar esta nueva aplicación en tu entorno de trabajo, contáctanos directamente. CliftWorks se toma muy en serio su reputación y diseñaremos el sistema que mejor se adapte a tu operación.",
        sunsetOpenWebApp: "Abrir Nueva App Web",
        sunsetEmailCta: "Enviar Correo a CliftWorks",
        sunsetDismiss: "Continuar a la app anterior"
    }
};

// Translation lookup — uses config from app.js via getter
window.t = function(key) {
    return i18n[window.getConfig().lang][key] || key;
};

window.toggleLanguage = function() {
    window.getConfig().lang = window.getConfig().lang === 'en' ? 'es' : 'en';
    window.saveLocalSettings();
    window.applyTranslations();
};

window.applyTranslations = function() {
    const lang = window.getConfig().lang;
    const langOp = document.getElementById('langToggleBtnOp');
    if (langOp) langOp.innerText = lang.toUpperCase();
    const langSup = document.getElementById('langToggleBtnSup');
    if (langSup) langSup.innerText = lang.toUpperCase();
    const sunsetEn = document.getElementById('sunsetLangEn');
    const sunsetEs = document.getElementById('sunsetLangEs');
    if (sunsetEn && sunsetEn.classList && typeof sunsetEn.classList.toggle === 'function') sunsetEn.classList.toggle('active', lang === 'en');
    if (sunsetEs && sunsetEs.classList && typeof sunsetEs.classList.toggle === 'function') sunsetEs.classList.toggle('active', lang === 'es');
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang][key]) el.innerText = i18n[lang][key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (i18n[lang][key]) el.placeholder = i18n[lang][key];
    });
    const store = window.getStore();
    const history = window.getHistory();
    if (document.getElementById('lanesContainer') && document.getElementById('lanesContainer').children.length > 0) {
        window.renderInterface();
    }
    if (store && store.lanes) window.updateUIFromCloud();
    if (history && history.length > 0) window.renderHistoryCards();
    const supDash = document.getElementById('supervisorDashboard');
    const cachedHistories = window.getCachedHistories ? window.getCachedHistories() : null;
    if (supDash && supDash.style.display !== 'none' && cachedHistories) window.renderSupervisorDashboard(cachedHistories);
    if (window.db && !window.isOfflineMode && typeof window.startCommsListener === 'function') window.startCommsListener();
    if (typeof window.updateBannerState === 'function') window.updateBannerState();
};
