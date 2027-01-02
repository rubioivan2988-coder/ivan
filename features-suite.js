/**
 * Guardian Senior AI — Suite Completa de Demostraciones Interactivas, Sincronización de Precios y Asistente Elena
 * RubioIIA Services LLC (South Carolina, Estados Unidos)
 *
 * Todas las simulaciones utilizan datos 100% ficticios de demostración en el navegador
 * y se sincronizan localmente con los teléfonos de Eduardo y María.
 */
(function () {
  const SUITE_STATE = {
    lang: 'es',
    // SOS offline queue demo
    sosOnline: true,
    pendingOfflineAlerts: 0,
    sosHistory: [
      { time: '09:15 AM', es: 'Aviso familiar enviado · En casa', en: 'Family ping sent · At home', status: 'delivered' },
    ],

    // Enhanced Safe Zone 3D demo
    zoneNameEs: 'Casa Jardín (Ejemplo)',
    zoneNameEn: 'Garden Home (Sample)',
    zoneRadiusMeters: 150,
    trackingEnabled: true,
    zoneReadingStage: 0, // 0 = inside (18m), 1 = reading 1/2 outside (190m), 2 = confirmed 2/2 outside (245m)

    // Medication Center demo
    meds: [
      {
        id: 'med-1',
        nameEs: 'Vitamina D3 (Ejemplo)',
        nameEn: 'Vitamin D3 (Sample)',
        doseEs: '1000 UI · 1 cápsula',
        doseEn: '1000 IU · 1 capsule',
        times: '08:00 AM · 08:00 PM',
        stock: 14,
        lowThreshold: 5,
        status: 'confirmed', // 'pending' | 'confirmed' | 'missed'
        photoTagEs: 'Foto registrada',
        photoTagEn: 'Photo on file',
      },
      {
        id: 'med-2',
        nameEs: 'Magnesio Diario (Ejemplo)',
        nameEn: 'Daily Magnesium (Sample)',
        doseEs: '200 mg · 1 tableta',
        doseEn: '200 mg · 1 tablet',
        times: '02:00 PM',
        stock: 4,
        lowThreshold: 5,
        status: 'pending',
        photoTagEs: 'Foto registrada',
        photoTagEn: 'Photo on file',
      },
      {
        id: 'med-3',
        nameEs: 'Complejo B (Ejemplo)',
        nameEn: 'B-Complex (Sample)',
        doseEs: '1 tableta con alimentos',
        doseEn: '1 tablet with food',
        times: '09:00 PM',
        stock: 18,
        lowThreshold: 5,
        status: 'pending',
        photoTagEs: 'Foto registrada',
        photoTagEn: 'Photo on file',
      },
    ],
    medLog: [
      { time: '08:02 AM', es: 'Vitamina D3 confirmada por Eduardo', en: 'Vitamin D3 confirmed by Eduardo' },
    ],

    // Health Suite active tab
    activeHealthTab: 'medcard',
    medCardSharedPreview: false,

    // Medical Calendar demo
    appointments: [
      {
        id: 'apt-1',
        doctorEs: 'Clínica Vista Clara — Control General (Ejemplo)',
        doctorEn: 'ClearView Clinic — General Checkup (Sample)',
        dateEs: '14 Ene 2027 · 10:30 AM',
        dateEn: 'Jan 14, 2027 · 10:30 AM',
        reasonEs: 'Revisión anual de rutina',
        reasonEn: 'Annual routine checkup',
        notesEs: 'Llevar lista de suplementos registrados',
        notesEn: 'Bring registered supplement list',
      },
      {
        id: 'apt-2',
        doctorEs: 'Centro Oftalmológico Sur (Ejemplo)',
        doctorEn: 'South Eye Care Center (Sample)',
        dateEs: '28 Ene 2027 · 03:00 PM',
        dateEn: 'Jan 28, 2027 · 03:00 PM',
        reasonEs: 'Ajuste de lentes de lectura',
        reasonEn: 'Reading glasses check',
        notesEs: 'María acompaña',
        notesEn: 'María accompanying',
      },
    ],

    // Medical Documents demo
    documents: [
      { id: 'doc-1', titleEs: 'Receta_Optica_Ejemplo.pdf', titleEn: 'Optical_Prescription_Sample.pdf', type: 'PDF', date: '2026-12-10', accessEs: 'Círculo autorizado', accessEn: 'Authorized circle' },
      { id: 'doc-2', titleEs: 'Foto_Envase_VitaminaD.jpg', titleEn: 'VitaminD_Bottle_Photo.jpg', type: 'JPG', date: '2026-12-18', accessEs: 'Círculo autorizado', accessEn: 'Authorized circle' },
      { id: 'doc-3', titleEs: 'Tarjeta_Seguro_Demo.png', titleEn: 'Insurance_Card_Demo.png', type: 'PNG', date: '2026-12-20', accessEs: 'Solo lectura autorizada', accessEn: 'Authorized view only' },
    ],

    // Daily Wellness demo (manual vs automatic)
    wellness: {
      checkinDone: true,
      mood: 'calm', // 'calm' | 'happy' | 'tired' | 'none'
      waterGlasses: 5,
      steps: 3420,
      sleepHours: 7.5,
      pendingSync: false,
    },

    // AI Assistant demo
    aiOnlineMode: true,
    aiSelectedPrompt: 'routine',

    // Family Peace Center ("¿Cómo está mi familiar hoy?")
    peacePreset: 'live', // 'live' | 'attention' | 'missing' | 'emergency'

    // Family Circle demo
    inviteCode: '482-915',
    selectedRoleInfo: 'senior',

    // Cognitive games: Memory Match & Word Search
    memoryCards: [],
    memoryFlipped: [],
    memoryMoves: 0,
    memoryLocked: false,
    wordFound: { CALMA: false, SALUD: false, HOGAR: false },

    // Home Safety manual checklist
    homeChecks: {
      doors: true,
      gas: true,
      electric: false,
      lights: false,
    },

    // Phone Status & Manufacturer guide
    batteryLevel: 86,
    lowBatteryAlertsEnabled: true,
    phoneOnline: true,
    activeBrand: 'samsung',
  };

  const MEMORY_ICONS = ['🌻', '🎵', '📚', '☕'];

  function isEn() {
    return SUITE_STATE.lang === 'en';
  }

  function notifyTwinPhones(badgeEs, badgeEn, textEs, textEn, tone, icon) {
    if (typeof window.gsaiPushCustomFamilyEvent === 'function') {
      window.gsaiPushCustomFamilyEvent(
        isEn() ? badgeEn : badgeEs,
        isEn() ? textEn : textEs,
        tone || 'emerald',
        icon || '✓'
      );
    }
  }

  /* =========================================================================
   * 1. SINCRONIZACIÓN CENTRALIZADA DE PRECIOS DESDE site-config.js
   * ========================================================================= */
  window.syncAllPricingFromConfig = function () {
    if (!window.GSAI_PRICING || !window.GSAI_CONFIG) return;
    const plan1 = window.GSAI_PRICING.calculatePlan(1);
    const p = window.GSAI_PRICING.getActivePricing();

    document.querySelectorAll('[data-price-base]').forEach((el) => {
      el.textContent = plan1.monthlyBaseFormatted;
    });

    document.querySelectorAll('[data-price-extra]').forEach((el) => {
      if (p.extraSeniorConfirmed && plan1.extraUnitFormatted) {
        el.textContent = '+' + plan1.extraUnitFormatted;
      } else {
        el.textContent = isEn() ? 'Coming soon' : 'Próximamente';
      }
    });

    document.querySelectorAll('[data-family-limit]').forEach((el) => {
      el.textContent = String(plan1.includedFamilyPerSenior);
    });

    document.querySelectorAll('[data-trial-days]').forEach((el) => {
      el.textContent = String(plan1.trialDays);
    });

    const realAnnualNote = document.getElementById('calc-real-annual-note');
    if (realAnnualNote) {
      if (plan1.realAnnualSubscriptionFormatted) {
        realAnnualNote.textContent = isEn()
          ? `Calculated 12-month equivalent (${plan1.monthlyBaseFormatted} × 12). Separate annual store plan (${plan1.realAnnualSubscriptionFormatted}/yr per senior) subject to Google Play availability.`
          : `Equivalente calculado de 12 meses (${plan1.monthlyBaseFormatted} × 12). Suscripción anual independiente en código (${plan1.realAnnualSubscriptionFormatted}/año por adulto) sujeta a disponibilidad en Google Play.`;
      } else {
        realAnnualNote.textContent = isEn()
          ? 'Calculated 12-month equivalent (monthly rate × 12), not a separate annual contract.'
          : 'Equivalente calculado de 12 meses (tarifa mensual × 12), sin contrato anual forzoso.';
      }
    }

    // Google Play official button state on index/beta
    const gpBtn = document.getElementById('google-play-store-btn');
    const gpNote = document.getElementById('google-play-store-note');
    if (gpBtn) {
      if (window.GSAI_CONFIG.release.googlePlayPublished) {
        gpBtn.href = window.GSAI_CONFIG.release.googlePlayUrl;
        gpBtn.removeAttribute('aria-disabled');
        gpBtn.classList.remove('opacity-75', 'cursor-not-allowed');
      } else {
        gpBtn.href = '#precios';
        gpBtn.setAttribute('aria-disabled', 'true');
      }
    }
    if (gpNote) {
      gpNote.textContent = window.GSAI_CONFIG.release.googlePlayPublished
        ? (isEn() ? 'Available on Google Play' : 'Disponible en Google Play')
        : (isEn() ? 'Prepared for Google Play launch · Early Access APK active now' : 'Preparado para Google Play · Acceso Anticipado APK activo hoy');
    }
  };

  /* =========================================================================
   * 2. DEMO SOS Y REGISTRO LOCAL SIN CONEXIÓN (Sección 2)
   * ========================================================================= */
  window.toggleSosConnectionDemo = function () {
    SUITE_STATE.sosOnline = !SUITE_STATE.sosOnline;
    if (SUITE_STATE.sosOnline && SUITE_STATE.pendingOfflineAlerts > 0) {
      const syncedCount = SUITE_STATE.pendingOfflineAlerts;
      SUITE_STATE.pendingOfflineAlerts = 0;
      SUITE_STATE.sosHistory.unshift({
        time: isEn() ? 'Just synced' : 'Sincronizado ahora',
        es: `${syncedCount} alerta(s) pendiente(s) sincronizada(s) al recuperar internet`,
        en: `${syncedCount} pending local alert(s) synced upon reconnecting`,
        status: 'synced',
      });
      notifyTwinPhones(
        '🔄 SOS SINCRONIZADO',
        '🔄 SOS SYNCED',
        'Alerta guardada sin internet entregada al recuperar conexión.',
        'Offline-queued alert delivered after internet reconnection.',
        'coral',
        '🚨'
      );
    }
    renderSosOfflineDemo();
    renderPeaceCenter();
  };

  window.triggerSosQueueDemo = function () {
    if (SUITE_STATE.sosOnline) {
      SUITE_STATE.sosHistory.unshift({
        time: isEn() ? 'Now' : 'Ahora',
        es: 'Alerta SOS prioritaria enviada con última ubicación disponible',
        en: 'Priority SOS alert sent with latest available location',
        status: 'delivered',
      });
      notifyTwinPhones(
        '🚨 ALERTA SOS (2s)',
        '🚨 SOS ALERT (2s)',
        'Eduardo mantuvo SOS 2s · Ubicación enviada al círculo familiar.',
        'Eduardo held SOS 2s · Location sent to family circle.',
        'coral',
        '🚨'
      );
    } else {
      SUITE_STATE.pendingOfflineAlerts += 1;
      SUITE_STATE.sosHistory.unshift({
        time: isEn() ? 'Offline queue' : 'Cola local',
        es: 'Sin internet: alerta SOS guardada localmente para sincronizar al reconectar',
        en: 'Offline: SOS alert saved locally to sync automatically on reconnect',
        status: 'queued',
      });
    }
    if (SUITE_STATE.sosHistory.length > 4) SUITE_STATE.sosHistory.pop();
    renderSosOfflineDemo();
    renderPeaceCenter();
  };

  function renderSosOfflineDemo() {
    const connBtn = document.getElementById('sos-conn-toggle-btn');
    const queueBadge = document.getElementById('sos-queue-status');
    const histBox = document.getElementById('sos-demo-history');
    if (!connBtn || !queueBadge || !histBox) return;

    if (SUITE_STATE.sosOnline) {
      connBtn.className = 'touch-pill px-4 py-2 rounded-full bg-emeraldcalm/15 text-emeraldcalm text-xs font-extrabold border border-emeraldcalm/30 transition-all';
      connBtn.textContent = isEn() ? '● Connection: Online (Tap to simulate offline)' : '● Conexión: En línea (Toca para simular sin internet)';
    } else {
      connBtn.className = 'touch-pill px-4 py-2 rounded-full bg-amber-500/15 text-amber-800 text-xs font-extrabold border border-amber-500/35 transition-all';
      connBtn.textContent = isEn() ? '⚡ Offline Mode Active (Tap to reconnect & sync)' : '⚡ Modo Sin Internet Activo (Toca para reconectar y sincronizar)';
    }

    queueBadge.textContent = SUITE_STATE.pendingOfflineAlerts > 0
      ? (isEn()
          ? `${SUITE_STATE.pendingOfflineAlerts} alert(s) stored locally awaiting internet`
          : `${SUITE_STATE.pendingOfflineAlerts} alerta(s) guardada(s) localmente esperando internet`)
      : (isEn() ? '0 pending offline alerts' : '0 alertas locales pendientes');

    histBox.innerHTML = SUITE_STATE.sosHistory.slice(0, 3).map((h) => {
      const pillClass = h.status === 'queued'
        ? 'bg-amber-500/15 text-amber-800'
        : 'bg-emeraldcalm/15 text-emeraldcalm';
      const pillText = h.status === 'queued'
        ? (isEn() ? 'LOCAL QUEUE' : 'EN COLA LOCAL')
        : (isEn() ? 'RECORDED' : 'REGISTRADA');
      return `
        <div class="p-3 rounded-2xl bg-white/90 border border-black/5 flex items-center justify-between gap-2 text-xs">
          <span class="font-medium text-ink">${isEn() ? h.en : h.es}</span>
          <span class="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${pillClass}">${pillText} · ${h.time}</span>
        </div>
      `;
    }).join('');
  }

  /* =========================================================================
   * 3. ZONA SEGURA 3D AMPLIADA (50-500m, 2 LECTURAS, CALLE FICTICIA) (Sección 3)
   * ========================================================================= */
  window.updateSafeZoneRadiusDemo = function (val) {
    SUITE_STATE.zoneRadiusMeters = Math.max(50, Math.min(500, Number(val) || 150));
    if (typeof window.gsaiUpdate3DZoneRadius === 'function') {
      window.gsaiUpdate3DZoneRadius(SUITE_STATE.zoneRadiusMeters);
    }
    renderSafeZoneExtendedDemo();
  };

  window.setSafeZoneReadingStage = function (stage) {
    SUITE_STATE.zoneReadingStage = Number(stage) || 0;
    if (!SUITE_STATE.trackingEnabled) SUITE_STATE.trackingEnabled = true;

    if (typeof window.setGeofenceSimulation === 'function') {
      // Only confirmed 2nd consecutive reading triggers family exit alert!
      window.setGeofenceSimulation(SUITE_STATE.zoneReadingStage === 2);
    }
    renderSafeZoneExtendedDemo();
    renderPeaceCenter();
  };

  window.toggleSafeZoneTrackingDemo = function () {
    SUITE_STATE.trackingEnabled = !SUITE_STATE.trackingEnabled;
    renderSafeZoneExtendedDemo();
    renderPeaceCenter();
  };

  window.shareSimulatedRouteDemo = function () {
    const out = document.getElementById('geo-route-share-feedback');
    if (!out) return;
    out.classList.remove('hidden');
    out.textContent = isEn()
      ? '✓ Demo route link copied: Maple Ave 410, Columbia, SC (Fictional demo coordinates — shared only with authorized family).'
      : '✓ Ruta ficticia lista para compartir: Av. Las Palmas 410, Columbia, SC (Datos de demostración — solo para familiares autorizados).';
    notifyTwinPhones(
      '📍 RUTA COMPARTIDA',
      '📍 ROUTE SHARED',
      'Ubicación de demostración compartida: Av. Las Palmas 410.',
      'Demo location shared: Maple Ave 410, Columbia, SC.',
      'cobalt',
      '📍'
    );
  };

  function renderSafeZoneExtendedDemo() {
    const radLabel = document.getElementById('geo-radius-val');
    const distLabel = document.getElementById('geo-distance-val');
    const streetLabel = document.getElementById('geo-street-val');
    const trackBtn = document.getElementById('geo-tracking-toggle');
    const readingExplain = document.getElementById('geo-two-readings-status');

    if (radLabel) radLabel.textContent = `${SUITE_STATE.zoneRadiusMeters} m`;

    if (!SUITE_STATE.trackingEnabled) {
      if (distLabel) distLabel.textContent = isEn() ? 'Paused by user' : 'Pausado por el usuario';
      if (streetLabel) streetLabel.textContent = isEn() ? 'Tracking paused (respecting user choice)' : 'Seguimiento desactivado por decisión del usuario';
      if (trackBtn) {
        trackBtn.textContent = isEn() ? '▶ Resume GPS tracking' : '▶ Reactivar seguimiento GPS';
        trackBtn.className = 'touch-pill px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-800 text-xs font-extrabold';
      }
      if (readingExplain) {
        readingExplain.textContent = isEn()
          ? 'Background GPS tracking is paused. Last recorded status is preserved without inventing new positions.'
          : 'El seguimiento en segundo plano está pausado. Se conserva la última ubicación disponible sin inventar posiciones.';
      }
      return;
    }

    if (trackBtn) {
      trackBtn.textContent = isEn() ? '● GPS Tracking Active (Tap to pause)' : '● Seguimiento GPS Activo (Toca para pausar)';
      trackBtn.className = 'touch-pill px-3.5 py-1.5 rounded-full bg-emeraldcalm/15 text-emeraldcalm text-xs font-extrabold';
    }

    if (SUITE_STATE.zoneReadingStage === 0) {
      if (distLabel) distLabel.textContent = `18 m / ${SUITE_STATE.zoneRadiusMeters} m`;
      if (streetLabel) streetLabel.textContent = isEn() ? 'Oak Lane 102, Columbia, SC (Fictional demo)' : 'Calle Roble 102, Columbia, SC (Dato ficticio)';
      if (readingExplain) {
        readingExplain.textContent = isEn()
          ? 'Inside Safe Zone "Garden Home". 0 outside readings.'
          : 'Dentro de la Zona Segura «Casa Jardín». 0 lecturas fuera del perímetro.';
      }
    } else if (SUITE_STATE.zoneReadingStage === 1) {
      const d1 = SUITE_STATE.zoneRadiusMeters + 35;
      if (distLabel) distLabel.textContent = `${d1} m / ${SUITE_STATE.zoneRadiusMeters} m`;
      if (streetLabel) streetLabel.textContent = isEn() ? 'Corner of Oak Ln & Maple Ave (Fictional demo)' : 'Esquina Calle Roble y Av. Las Palmas (Ficticio)';
      if (readingExplain) {
        readingExplain.textContent = isEn()
          ? 'Reading 1 of 2 outside zone: verifying a second consecutive GPS reading before alerting family to prevent GPS drift false alarms.'
          : 'Lectura 1 de 2 fuera de zona: esperando segunda lectura consecutiva para confirmar salida real y evitar falsas alarmas por rebote GPS.';
      }
    } else {
      const d2 = SUITE_STATE.zoneRadiusMeters + 95;
      if (distLabel) distLabel.textContent = `${d2} m / ${SUITE_STATE.zoneRadiusMeters} m`;
      if (streetLabel) streetLabel.textContent = isEn() ? 'Maple Ave 410, Columbia, SC (Fictional demo)' : 'Av. Las Palmas 410, Columbia, SC (Dato ficticio)';
      if (readingExplain) {
        readingExplain.textContent = isEn()
          ? 'Reading 2 of 2 confirmed! Exit alert and street/city sent to authorized family members.'
          : '¡Lectura 2 de 2 confirmada! Alerta de salida con calle y ciudad enviada a los familiares autorizados.';
      }
    }
  }

  /* =========================================================================
   * 4. CENTRO INTELIGENTE DE MEDICAMENTOS (EDUARDO <-> MARÍA) (Sección 5)
   * ========================================================================= */
  window.confirmMedicationDemo = function (medId) {
    const med = SUITE_STATE.meds.find((m) => m.id === medId);
    if (!med) return;
    if (med.status !== 'confirmed' && med.stock > 0) {
      med.stock = Math.max(0, med.stock - 1);
    }
    med.status = 'confirmed';
    const medNameEs = med.nameEs;
    const medNameEn = med.nameEn;
    SUITE_STATE.medLog.unshift({
      time: isEn() ? 'Just now' : 'Ahora mismo',
      es: `✓ Toma confirmada por Eduardo: ${medNameEs} (${med.stock} restantes)`,
      en: `✓ Dose confirmed by Eduardo: ${medNameEn} (${med.stock} left)`,
    });
    notifyTwinPhones(
      '💊 MEDICINA CONFIRMADA',
      '💊 DOSE CONFIRMED',
      `Eduardo confirmó ${medNameEs}. Quedan ${med.stock} unidades.`,
      `Eduardo confirmed ${medNameEn}. ${med.stock} units remaining.`,
      'emerald',
      '💊'
    );
    renderMedicationCenter();
    renderPhoneMedicationScreen();
    renderPeaceCenter();
  };

  window.missMedicationDemo = function (medId) {
    const med = SUITE_STATE.meds.find((m) => m.id === medId);
    if (!med) return;
    med.status = 'missed';
    SUITE_STATE.medLog.unshift({
      time: isEn() ? 'Just now' : 'Ahora mismo',
      es: `⚠ Dosis omitida registrada: ${med.nameEs}`,
      en: `⚠ Missed dose logged: ${med.nameEn}`,
    });
    notifyTwinPhones(
      '⚠ DOSIS OMITIDA',
      '⚠ MISSED DOSE',
      `Se registró omisión de ${med.nameEs} en el horario programado.`,
      `Missed dose logged for ${med.nameEn} at scheduled time.`,
      'amber',
      '⚠'
    );
    renderMedicationCenter();
    renderPhoneMedicationScreen();
    renderPeaceCenter();
  };

  window.deleteMedicationDemo = function (medId) {
    if (SUITE_STATE.meds.length <= 1) return;
    SUITE_STATE.meds = SUITE_STATE.meds.filter((m) => m.id !== medId);
    renderMedicationCenter();
    renderPhoneMedicationScreen();
    renderPeaceCenter();
  };

  window.addSampleMedicationDemo = function () {
    const nextIdx = SUITE_STATE.meds.length + 1;
    SUITE_STATE.meds.push({
      id: 'med-custom-' + Date.now(),
      nameEs: `Omega-3 Suplemento #${nextIdx} (Ejemplo)`,
      nameEn: `Omega-3 Supplement #${nextIdx} (Sample)`,
      doseEs: '500 mg · 1 cápsula',
      doseEn: '500 mg · 1 capsule',
      times: '01:00 PM · 08:00 PM',
      stock: 3,
      lowThreshold: 5,
      status: 'pending',
      photoTagEs: 'Foto registrada',
      photoTagEn: 'Photo on file',
    });
    SUITE_STATE.medLog.unshift({
      time: isEn() ? 'Just now' : 'Ahora mismo',
      es: 'Nuevo medicamento de ejemplo agregado con aviso de pocas existencias (3 u.)',
      en: 'New sample medication added with low-stock warning (3 left)',
    });
    renderMedicationCenter();
    renderPhoneMedicationScreen();
    renderPeaceCenter();
  };

  function renderMedicationCenter() {
    const listEl = document.getElementById('med-demo-list');
    const famSyncEl = document.getElementById('med-family-mirror');
    const logEl = document.getElementById('med-history-log');
    if (!listEl) return;

    listEl.innerHTML = SUITE_STATE.meds.map((m) => {
      const isLow = m.stock <= m.lowThreshold;
      const statusBadge = m.status === 'confirmed'
        ? `<span class="px-2.5 py-1 rounded-full bg-emeraldcalm/15 text-emeraldcalm text-[11px] font-extrabold">${isEn() ? '✓ Confirmed' : '✓ Toma confirmada'}</span>`
        : m.status === 'missed'
          ? `<span class="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 text-[11px] font-extrabold">${isEn() ? '⚠ Missed dose' : '⚠ Dosis omitida'}</span>`
          : `<span class="px-2.5 py-1 rounded-full bg-cobalt/12 text-cobalt text-[11px] font-extrabold">${isEn() ? '⏰ Scheduled' : '⏰ Pendiente'}</span>`;

      const stockBadge = isLow
        ? `<span class="px-2.5 py-0.5 rounded-full bg-coral/12 text-coral text-[11px] font-extrabold">${isEn() ? `⚠ Low stock: ${m.stock} left` : `⚠ Pocas existencias: quedan ${m.stock}`}</span>`
        : `<span class="px-2.5 py-0.5 rounded-full bg-porcelain text-slatebody text-[11px] font-bold">${isEn() ? `Stock: ${m.stock} units` : `Existencias: ${m.stock} u.`}</span>`;

      return `
        <div class="p-4 rounded-3xl bg-white/95 border border-black/8 shadow-sm space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-cobalt/10 text-cobalt flex flex-col items-center justify-center text-lg shrink-0 border border-cobalt/15" title="${isEn() ? m.photoTagEn : m.photoTagEs}">
                <span>💊</span>
                <span class="text-[8px] font-extrabold uppercase">📷</span>
              </div>
              <div>
                <h4 class="text-sm sm:text-base font-display font-extrabold text-ink">${isEn() ? m.nameEn : m.nameEs}</h4>
                <p class="text-xs text-slatebody font-medium">${isEn() ? m.doseEn : m.doseEs} · <strong>${m.times}</strong></p>
              </div>
            </div>
            ${statusBadge}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="flex flex-wrap items-center gap-1.5">
              ${stockBadge}
              <span class="px-2.5 py-0.5 rounded-full bg-porcelain text-slatebody text-[11px] font-semibold">📷 ${isEn() ? m.photoTagEn : m.photoTagEs}</span>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="confirmMedicationDemo('${m.id}')" class="touch-pill px-3.5 py-1.5 rounded-full bg-emeraldcalm hover:bg-[#0b7a50] text-white text-xs font-extrabold transition-colors">
                ${isEn() ? '✓ Confirm dose' : '✓ Confirmar toma'}
              </button>
              <button type="button" onclick="missMedicationDemo('${m.id}')" class="touch-pill px-3 py-1.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 text-xs font-bold transition-colors">
                ${isEn() ? 'Log missed' : 'Omitida'}
              </button>
              <button type="button" onclick="deleteMedicationDemo('${m.id}')" aria-label="${isEn() ? 'Remove sample medication' : 'Eliminar medicamento de ejemplo'}" class="touch-pill px-2.5 py-1.5 rounded-full bg-porcelain hover:bg-coral/15 hover:text-coral text-slatebody text-xs font-bold transition-colors">
                ✕
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (famSyncEl) {
      const confirmed = SUITE_STATE.meds.filter((m) => m.status === 'confirmed').length;
      const missed = SUITE_STATE.meds.filter((m) => m.status === 'missed').length;
      const lowStock = SUITE_STATE.meds.filter((m) => m.stock <= m.lowThreshold).length;
      famSyncEl.innerHTML = `
        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="p-3 rounded-2xl bg-emeraldcalm/10 border border-emeraldcalm/25">
            <p class="text-xl font-display font-extrabold text-emeraldcalm">${confirmed}/${SUITE_STATE.meds.length}</p>
            <p class="text-[11px] font-bold text-ink">${isEn() ? 'Confirmed' : 'Confirmadas'}</p>
          </div>
          <div class="p-3 rounded-2xl ${missed > 0 ? 'bg-amber-500/15 border border-amber-500/35' : 'bg-porcelain border border-black/5'}">
            <p class="text-xl font-display font-extrabold ${missed > 0 ? 'text-amber-800' : 'text-ink'}">${missed}</p>
            <p class="text-[11px] font-bold text-ink">${isEn() ? 'Missed' : 'Omitidas'}</p>
          </div>
          <div class="p-3 rounded-2xl ${lowStock > 0 ? 'bg-coral/12 border border-coral/30' : 'bg-porcelain border border-black/5'}">
            <p class="text-xl font-display font-extrabold ${lowStock > 0 ? 'text-coral' : 'text-ink'}">${lowStock}</p>
            <p class="text-[11px] font-bold text-ink">${isEn() ? 'Low stock' : 'Stock bajo'}</p>
          </div>
        </div>
      `;
    }

    if (logEl) {
      logEl.innerHTML = SUITE_STATE.medLog.slice(0, 4).map((entry) => `
        <div class="px-3.5 py-2 rounded-xl bg-porcelain/90 border border-black/5 flex items-center justify-between gap-2 text-xs">
          <span class="text-ink font-medium">${isEn() ? entry.en : entry.es}</span>
          <span class="text-[10.5px] font-bold text-slatebody shrink-0">${entry.time}</span>
        </div>
      `).join('');
    }
  }

  function renderPhoneMedicationScreen() {
    const container = document.getElementById('phone-meds-list');
    if (!container) return;
    container.innerHTML = SUITE_STATE.meds.slice(0, 3).map((m) => {
      const done = m.status === 'confirmed';
      const missed = m.status === 'missed';
      return `
        <div class="p-2.5 rounded-2xl bg-white shadow-sm border border-black/5 space-y-1.5">
          <div class="flex items-center justify-between gap-1">
            <p class="text-[10.5px] font-extrabold text-ink truncate">${isEn() ? m.nameEn : m.nameEs}</p>
            <span class="px-2 py-0.5 rounded-full text-[8.5px] font-extrabold ${done ? 'bg-emeraldcalm/15 text-emeraldcalm' : missed ? 'bg-amber-500/15 text-amber-800' : 'bg-cobalt/12 text-cobalt'}">
              ${done ? (isEn() ? 'TAKEN' : 'TOMADA') : missed ? (isEn() ? 'MISSED' : 'OMITIDA') : m.times.split('·')[0].trim()}
            </span>
          </div>
          <div class="flex items-center justify-between gap-1.5">
            <span class="text-[9.5px] text-slatebody">${isEn() ? `${m.stock} left` : `Quedan ${m.stock}`}</span>
            <button type="button" onclick="confirmMedicationDemo('${m.id}')" class="px-2.5 py-1 rounded-full bg-emeraldcalm text-white text-[9.5px] font-extrabold">
              ${done ? (isEn() ? '✓ Synced to María' : '✓ Visto por María') : (isEn() ? 'Confirm dose' : 'Confirmar toma')}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  /* =========================================================================
   * 5. CENTRO DE TRANQUILIDAD FAMILIAR: "¿CÓMO ESTÁ MI FAMILIAR HOY?" (Sección 11)
   * ========================================================================= */
  window.setPeaceCenterScenario = function (preset) {
    SUITE_STATE.peacePreset = preset;
    renderPeaceCenter();
  };

  function buildPeaceIndicators() {
    const en = isEn();
    const p = SUITE_STATE.peacePreset;

    if (p === 'missing') {
      return {
        summaryEs: 'Resumen honesto: Solo se cuenta con nivel de batería (82%) y zona segura en casa. Faltan registros manuales del día ("Sin registro"). Recomendación: llamar a Eduardo para saludarlo, sin asumir que todo está bien por ausencia de alertas.',
        summaryEn: 'Honest summary: Only battery level (82%) and home safe zone are reported. Today’s manual entries show "No record". Recommendation: give Eduardo a friendly call — missing data is never treated as confirmation that everything is fine.',
        items: [
          { labelEs: 'Chequeo diario', labelEn: 'Daily check-in', valEs: 'Sin registro', valEn: 'No record', noteEs: 'Aún no ha tocado el botón hoy', noteEn: 'Button not tapped yet today', level: 'none' },
          { labelEs: 'Última ubicación disponible', labelEn: 'Last available location', valEs: 'Calle Roble 102 (hace 18 min)', valEn: 'Oak Lane 102 (18 min ago)', noteEs: 'Dato ficticio con permiso activo', noteEn: 'Fictional demo with active permission', level: 'green' },
          { labelEs: 'Estado de Zona Segura', labelEn: 'Safe Zone status', valEs: 'Dentro de Casa Jardín', valEn: 'Inside Garden Home', noteEs: 'Radio configurado: 150 m', noteEn: 'Configured radius: 150 m', level: 'green' },
          { labelEs: 'Medicamentos confirmados', labelEn: 'Confirmed medications', valEs: 'Sin registro', valEn: 'No record', noteEs: '0 tomas registradas hoy', noteEn: '0 doses logged today', level: 'none' },
          { labelEs: 'Medicamentos omitidos', labelEn: 'Logged missed doses', valEs: 'Sin registro', valEn: 'No record', noteEs: 'Sin confirmación manual aún', noteEn: 'No manual confirmation yet', level: 'none' },
          { labelEs: 'Hidratación', labelEn: 'Hydration', valEs: 'Sin registro', valEn: 'No record', noteEs: 'Registro manual no ingresado', noteEn: 'Manual log not entered', level: 'none' },
          { labelEs: 'Actividad física', labelEn: 'Physical activity', valEs: 'Sin registro', valEn: 'No record', noteEs: 'Sensor de pasos sin lecturas hoy', noteEn: 'Step sensor has no readings today', level: 'none' },
          { labelEs: 'Estado de ánimo', labelEn: 'Mood', valEs: 'Sin registro', valEn: 'No record', noteEs: 'No seleccionado por el usuario', noteEn: 'Not selected by user', level: 'none' },
          { labelEs: 'Horas de sueño registradas', labelEn: 'Logged sleep hours', valEs: 'Sin registro', valEn: 'No record', noteEs: 'Dato manual no reportado hoy', noteEn: 'Manual entry not reported today', level: 'none' },
          { labelEs: 'Próxima cita médica', labelEn: 'Next medical appointment', valEs: 'Sin registro', valEn: 'No record', noteEs: 'Sin citas próximas cargadas', noteEn: 'No upcoming appointments entered', level: 'none' },
          { labelEs: 'Alertas pendientes', labelEn: 'Pending alerts', valEs: '0 alertas activas', valEn: '0 active alerts', noteEs: 'No equivale a confirmación médica', noteEn: 'Does not replace a direct check-in', level: 'yellow' },
          { labelEs: 'Nivel de batería', labelEn: 'Battery level', valEs: '82% · En línea', valEn: '82% · Online', noteEs: 'Reportado por el teléfono', noteEn: 'Reported by device', level: 'green' },
        ],
      };
    }

    if (p === 'attention') {
      return {
        summaryEs: 'Atención sugerida (Amarillo): Eduardo confirmó su chequeo matutino, pero tiene 1 dosis omitida registrada (Magnesio 2:00 PM) y batería baja (18%). Conviene recordarle conectar su cargador.',
        summaryEn: 'Attention suggested (Yellow): Eduardo completed his morning check-in, but has 1 logged missed dose (2:00 PM Magnesium) and low battery (18%). Good time to remind him to plug in his charger.',
        items: [
          { labelEs: 'Chequeo diario', labelEn: 'Daily check-in', valEs: 'Confirmado 08:30 AM', valEn: 'Confirmed 08:30 AM', noteEs: 'Botón manual confirmado', noteEn: 'Manual check-in confirmed', level: 'green' },
          { labelEs: 'Última ubicación disponible', labelEn: 'Last available location', valEs: 'Calle Roble 102 (hace 6 min)', valEn: 'Oak Lane 102 (6 min ago)', noteEs: 'Ubicación reciente verificada', noteEn: 'Recent location verified', level: 'green' },
          { labelEs: 'Estado de Zona Segura', labelEn: 'Safe Zone status', valEs: 'En casa (22 m del centro)', valEn: 'At home (22 m from center)', noteEs: 'Dentro del radio de 150 m', noteEn: 'Inside 150 m perimeter', level: 'green' },
          { labelEs: 'Medicamentos confirmados', labelEn: 'Confirmed medications', valEs: '1 de 3 confirmados', valEn: '1 of 3 confirmed', noteEs: 'Vitamina D3 08:00 AM', noteEn: 'Vitamin D3 08:00 AM', level: 'green' },
          { labelEs: 'Medicamentos omitidos', labelEn: 'Logged missed doses', valEs: '1 omitido (02:00 PM)', valEn: '1 missed (02:00 PM)', noteEs: 'Magnesio Diario · Revisar', noteEn: 'Daily Magnesium · Follow up', level: 'yellow' },
          { labelEs: 'Hidratación', labelEn: 'Hydration', valEs: '2 vasos registrados', valEn: '2 glasses logged', noteEs: 'Registro manual bajo hoy', noteEn: 'Low manual intake so far', level: 'yellow' },
          { labelEs: 'Actividad física', labelEn: 'Physical activity', valEs: '1,180 pasos', valEn: '1,180 steps', noteEs: 'Conteo del dispositivo', noteEn: 'Device step counter', level: 'green' },
          { labelEs: 'Estado de ánimo', labelEn: 'Mood', valEs: 'Un poco cansado', valEn: 'A bit tired', noteEs: 'Seleccionado manualmente', noteEn: 'Manually selected', level: 'yellow' },
          { labelEs: 'Horas de sueño registradas', labelEn: 'Logged sleep hours', valEs: '5.5 h registradas', valEn: '5.5 hrs logged', noteEs: 'Registro manual del usuario', noteEn: 'Manual user entry', level: 'yellow' },
          { labelEs: 'Próxima cita médica', labelEn: 'Next medical appointment', valEs: '14 Ene · 10:30 AM', valEn: 'Jan 14 · 10:30 AM', noteEs: 'Clínica Vista Clara (Ejemplo)', noteEn: 'ClearView Clinic (Sample)', level: 'green' },
          { labelEs: 'Alertas pendientes', labelEn: 'Pending alerts', valEs: '2 avisos preventivos', valEn: '2 advisory notices', noteEs: 'Dosis omitida + batería baja', noteEn: 'Missed dose + low battery', level: 'yellow' },
          { labelEs: 'Nivel de batería', labelEn: 'Battery level', valEs: '18% · Batería baja', valEn: '18% · Low battery', noteEs: 'Aviso enviado a familiares', noteEn: 'Low-battery notice sent', level: 'yellow' },
        ],
      };
    }

    if (p === 'emergency') {
      return {
        summaryEs: 'Alerta prioritaria (Rojo): Botón SOS de 2 segundos activado y 2 lecturas consecutivas fuera de Zona Segura (Av. Las Palmas 410 — dato ficticio). Contactar de inmediato o llamar al 911 si corresponde.',
        summaryEn: 'Priority Alert (Red): 2-second SOS triggered and 2 consecutive readings outside Safe Zone (Maple Ave 410 — fictional sample). Contact immediately or dial 911 if needed.',
        items: [
          { labelEs: 'Chequeo diario', labelEn: 'Daily check-in', valEs: 'Confirmado 08:30 AM', valEn: 'Confirmed 08:30 AM', noteEs: 'Previo a la alerta SOS', noteEn: 'Prior to SOS alert', level: 'green' },
          { labelEs: 'Última ubicación disponible', labelEn: 'Last available location', valEs: 'Av. Las Palmas 410 (Ahora)', valEn: 'Maple Ave 410 (Just now)', noteEs: 'Ubicación de emergencia activa', noteEn: 'Emergency GPS active', level: 'red' },
          { labelEs: 'Estado de Zona Segura', labelEn: 'Safe Zone status', valEs: 'Fuera de zona (265 m)', valEn: 'Outside zone (265 m)', noteEs: '2 lecturas consecutivas confirmadas', noteEn: '2 consecutive readings confirmed', level: 'red' },
          { labelEs: 'Medicamentos confirmados', labelEn: 'Confirmed medications', valEs: '1 confirmado', valEn: '1 confirmed', noteEs: 'Horario matutino', noteEn: 'Morning schedule', level: 'green' },
          { labelEs: 'Medicamentos omitidos', labelEn: 'Logged missed doses', valEs: '0 omitidos', valEn: '0 missed', noteEs: 'Sin omisiones registradas', noteEn: 'No missed doses logged', level: 'green' },
          { labelEs: 'Hidratación', labelEn: 'Hydration', valEs: 'Sin registro reciente', valEn: 'No recent record', noteEs: 'Sin ingreso manual esta tarde', noteEn: 'No manual entry this afternoon', level: 'none' },
          { labelEs: 'Actividad física', labelEn: 'Physical activity', valEs: '4,210 pasos', valEn: '4,210 steps', noteEs: 'En desplazamiento', noteEn: 'Moving outdoors', level: 'yellow' },
          { labelEs: 'Estado de ánimo', labelEn: 'Mood', valEs: 'Sin registro reciente', valEn: 'No recent record', noteEs: 'Priorizar contacto directo', noteEn: 'Prioritize direct contact', level: 'none' },
          { labelEs: 'Horas de sueño registradas', labelEn: 'Logged sleep hours', valEs: '7.0 h registradas', valEn: '7.0 hrs logged', noteEs: 'Registro manual matutino', noteEn: 'Morning manual entry', level: 'green' },
          { labelEs: 'Próxima cita médica', labelEn: 'Next medical appointment', valEs: '14 Ene · 10:30 AM', valEn: 'Jan 14 · 10:30 AM', noteEs: 'Clínica Vista Clara (Ejemplo)', noteEn: 'ClearView Clinic (Sample)', level: 'green' },
          { labelEs: 'Alertas pendientes', labelEn: 'Pending alerts', valEs: '1 SOS activo sin atender', valEn: '1 active SOS awaiting action', noteEs: 'Requiere contacto inmediato', noteEn: 'Requires immediate contact', level: 'red' },
          { labelEs: 'Nivel de batería', labelEn: 'Battery level', valEs: '64% · 5G Activo', valEn: '64% · 5G Active', noteEs: 'Enviando ubicación SOS', noteEn: 'Transmitting SOS location', level: 'green' },
        ],
      };
    }

    // Default 'live' scenario synced with visitor's interactive actions!
    const confirmedMeds = SUITE_STATE.meds.filter((m) => m.status === 'confirmed').length;
    const missedMeds = SUITE_STATE.meds.filter((m) => m.status === 'missed').length;
    const nextApt = SUITE_STATE.appointments[0];
    const moodMap = {
      calm: { es: 'Tranquilo (Manual)', en: 'Calm (Manual)', lvl: 'green' },
      happy: { es: 'Animado (Manual)', en: 'Happy (Manual)', lvl: 'green' },
      tired: { es: 'Cansado (Manual)', en: 'Tired (Manual)', lvl: 'yellow' },
      none: { es: 'Sin registro', en: 'No record', lvl: 'none' },
    };
    const mInfo = moodMap[SUITE_STATE.wellness.mood] || moodMap.none;
    const isOutZone = SUITE_STATE.zoneReadingStage === 2;
    const bat = SUITE_STATE.batteryLevel;
    const batLvl = bat <= 20 ? 'red' : bat <= 35 ? 'yellow' : 'green';
    const pendingAlertsCount = (isOutZone ? 1 : 0) + (missedMeds > 0 ? 1 : 0) + (bat <= 20 ? 1 : 0) + SUITE_STATE.pendingOfflineAlerts;

    return {
      summaryEs: `Resumen inteligente del día (basado solo en registros reales): ${SUITE_STATE.wellness.checkinDone ? 'Chequeo diario confirmado' : 'Chequeo diario sin registro'}, ${confirmedMeds}/${SUITE_STATE.meds.length} medicamentos confirmados${missedMeds > 0 ? ` (${missedMeds} omitido)` : ''}, ${SUITE_STATE.wellness.waterGlasses > 0 ? `${SUITE_STATE.wellness.waterGlasses} vasos de agua registrados` : 'hidratación sin registro'} y batería al ${bat}%.`,
      summaryEn: `Smart daily summary (strictly from recorded data): ${SUITE_STATE.wellness.checkinDone ? 'Daily check-in confirmed' : 'Daily check-in has no record'}, ${confirmedMeds}/${SUITE_STATE.meds.length} medications confirmed${missedMeds > 0 ? ` (${missedMeds} missed)` : ''}, ${SUITE_STATE.wellness.waterGlasses > 0 ? `${SUITE_STATE.wellness.waterGlasses} water glasses logged` : 'hydration has no record'}, and battery at ${bat}%.`,
      items: [
        {
          labelEs: 'Chequeo diario',
          labelEn: 'Daily check-in',
          valEs: SUITE_STATE.wellness.checkinDone ? 'Confirmado ("Estoy bien")' : 'Sin registro',
          valEn: SUITE_STATE.wellness.checkinDone ? 'Confirmed ("I’m doing well")' : 'No record',
          noteEs: SUITE_STATE.wellness.checkinDone ? 'Confirmación manual de hoy' : 'Sin toque manual hoy',
          noteEn: SUITE_STATE.wellness.checkinDone ? 'Today’s manual confirmation' : 'No manual tap today',
          level: SUITE_STATE.wellness.checkinDone ? 'green' : 'none',
        },
        {
          labelEs: 'Última ubicación disponible',
          labelEn: 'Last available location',
          valEs: !SUITE_STATE.trackingEnabled ? 'Seguimiento pausado' : (isOutZone ? 'Av. Las Palmas 410 (Ahora)' : 'Calle Roble 102 (hace 2 min)'),
          valEn: !SUITE_STATE.trackingEnabled ? 'Tracking paused' : (isOutZone ? 'Maple Ave 410 (Now)' : 'Oak Lane 102 (2 min ago)'),
          noteEs: 'Dato ficticio de demostración',
          noteEn: 'Fictional demo location',
          level: !SUITE_STATE.trackingEnabled ? 'none' : (isOutZone ? 'yellow' : 'green'),
        },
        {
          labelEs: 'Estado de Zona Segura',
          labelEn: 'Safe Zone status',
          valEs: !SUITE_STATE.trackingEnabled ? 'Sin seguimiento activo' : (isOutZone ? 'Fuera de Zona Segura' : `En casa (${SUITE_STATE.zoneRadiusMeters} m)`),
          valEn: !SUITE_STATE.trackingEnabled ? 'Tracking inactive' : (isOutZone ? 'Outside Safe Zone' : `At home (${SUITE_STATE.zoneRadiusMeters} m)`),
          noteEs: isOutZone ? '2 lecturas consecutivas confirmadas' : 'Dentro del perímetro configurado',
          noteEn: isOutZone ? '2 consecutive readings confirmed' : 'Within configured perimeter',
          level: !SUITE_STATE.trackingEnabled ? 'none' : (isOutZone ? 'yellow' : 'green'),
        },
        {
          labelEs: 'Medicamentos confirmados',
          labelEn: 'Confirmed medications',
          valEs: `${confirmedMeds} de ${SUITE_STATE.meds.length} registrados`,
          valEn: `${confirmedMeds} of ${SUITE_STATE.meds.length} logged`,
          noteEs: 'Actualizado en vivo desde Medicamentos',
          noteEn: 'Synced live from Medication Center',
          level: confirmedMeds > 0 ? 'green' : 'none',
        },
        {
          labelEs: 'Medicamentos omitidos',
          labelEn: 'Logged missed doses',
          valEs: missedMeds > 0 ? `${missedMeds} dosis omitida(s)` : '0 omisiones registradas',
          valEn: missedMeds > 0 ? `${missedMeds} missed dose(s)` : '0 missed doses logged',
          noteEs: missedMeds > 0 ? 'Requiere seguimiento familiar' : 'Según tomas registradas',
          noteEn: missedMeds > 0 ? 'Needs family follow-up' : 'Based on logged doses',
          level: missedMeds > 0 ? 'yellow' : 'green',
        },
        {
          labelEs: 'Hidratación',
          labelEn: 'Hydration',
          valEs: SUITE_STATE.wellness.waterGlasses > 0 ? `${SUITE_STATE.wellness.waterGlasses} vasos de agua` : 'Sin registro',
          valEn: SUITE_STATE.wellness.waterGlasses > 0 ? `${SUITE_STATE.wellness.waterGlasses} glasses of water` : 'No record',
          noteEs: 'Registro manual del usuario',
          noteEn: 'Manual user entry',
          level: SUITE_STATE.wellness.waterGlasses === 0 ? 'none' : (SUITE_STATE.wellness.waterGlasses < 3 ? 'yellow' : 'green'),
        },
        {
          labelEs: 'Actividad física',
          labelEn: 'Physical activity',
          valEs: SUITE_STATE.wellness.steps > 0 ? `${SUITE_STATE.wellness.steps.toLocaleString()} pasos` : 'Sin registro',
          valEn: SUITE_STATE.wellness.steps > 0 ? `${SUITE_STATE.wellness.steps.toLocaleString()} steps` : 'No record',
          noteEs: 'Sensor del teléfono (cuando disponible)',
          noteEn: 'Phone step sensor (when available)',
          level: SUITE_STATE.wellness.steps > 0 ? 'green' : 'none',
        },
        {
          labelEs: 'Estado de ánimo',
          labelEn: 'Mood',
          valEs: mInfo.es,
          valEn: mInfo.en,
          noteEs: mInfo.lvl === 'none' ? 'No reportado hoy' : 'Reportado por Eduardo',
          noteEn: mInfo.lvl === 'none' ? 'Not reported today' : 'Reported by Eduardo',
          level: mInfo.lvl,
        },
        {
          labelEs: 'Horas de sueño registradas',
          labelEn: 'Logged sleep hours',
          valEs: SUITE_STATE.wellness.sleepHours > 0 ? `${SUITE_STATE.wellness.sleepHours} horas` : 'Sin registro',
          valEn: SUITE_STATE.wellness.sleepHours > 0 ? `${SUITE_STATE.wellness.sleepHours} hours` : 'No record',
          noteEs: 'Registro manual (no sensor clínico)',
          noteEn: 'Manual log (not a clinical sensor)',
          level: SUITE_STATE.wellness.sleepHours === 0 ? 'none' : (SUITE_STATE.wellness.sleepHours < 6 ? 'yellow' : 'green'),
        },
        {
          labelEs: 'Próxima cita médica',
          labelEn: 'Next medical appointment',
          valEs: nextApt ? (en ? nextApt.dateEn : nextApt.dateEs) : 'Sin registro',
          valEn: nextApt ? nextApt.dateEn : 'No record',
          noteEs: nextApt ? nextApt.doctorEs : 'Sin citas cargadas',
          noteEn: nextApt ? nextApt.doctorEn : 'No appointments scheduled',
          level: nextApt ? 'green' : 'none',
        },
        {
          labelEs: 'Alertas pendientes',
          labelEn: 'Pending alerts',
          valEs: pendingAlertsCount === 0 ? '0 alertas pendientes' : `${pendingAlertsCount} aviso(s) por revisar`,
          valEn: pendingAlertsCount === 0 ? '0 pending alerts' : `${pendingAlertsCount} notice(s) to review`,
          noteEs: pendingAlertsCount === 0 ? 'Sin alertas activas en cola' : 'Revisar panel de actividad',
          noteEn: pendingAlertsCount === 0 ? 'No active alerts in queue' : 'Check activity feed',
          level: pendingAlertsCount === 0 ? 'green' : (bat <= 20 ? 'red' : 'yellow'),
        },
        {
          labelEs: 'Nivel de batería',
          labelEn: 'Battery level',
          valEs: `${bat}% · ${SUITE_STATE.phoneOnline ? 'Conectado' : 'Sin red'}`,
          valEn: `${bat}% · ${SUITE_STATE.phoneOnline ? 'Online' : 'Offline'}`,
          noteEs: bat <= 20 ? 'Aviso de batería baja activo' : 'Estado reportado por Android',
          noteEn: bat <= 20 ? 'Low-battery alert active' : 'Status reported by Android',
          level: batLvl,
        },
      ],
    };
  }

  function renderPeaceCenter() {
    const grid = document.getElementById('peace-center-grid');
    const summaryEl = document.getElementById('peace-center-summary');
    if (!grid || !summaryEl) return;

    ['live', 'attention', 'missing', 'emergency'].forEach((key) => {
      const btn = document.getElementById('peace-btn-' + key);
      if (!btn) return;
      const active = SUITE_STATE.peacePreset === key;
      btn.className = active
        ? 'touch-pill px-4 py-2 rounded-full bg-ink text-white text-xs font-extrabold shadow-sm transition-all'
        : 'touch-pill px-4 py-2 rounded-full bg-white/85 hover:bg-white text-ink border border-black/10 text-xs font-bold transition-all';
    });

    const data = buildPeaceIndicators();
    summaryEl.textContent = isEn() ? data.summaryEn : data.summaryEs;

    const badgeText = {
      green: isEn() ? 'CONFIRMED / NORMAL' : 'REGISTRADO · NORMAL',
      yellow: isEn() ? 'ATTENTION' : 'ATENCIÓN',
      red: isEn() ? 'PRIORITY ALERT' : 'ALERTA PRIORITARIA',
      none: isEn() ? 'NO RECORD' : 'SIN REGISTRO',
    };
    const badgeColor = {
      green: 'text-emeraldcalm bg-emeraldcalm/12',
      yellow: 'text-amber-800 bg-amber-500/15',
      red: 'text-coral bg-coral/15',
      none: 'text-slate-600 bg-slate-200/80',
    };

    grid.innerHTML = data.items.map((item) => `
      <div class="p-4 rounded-3xl status-card-${item.level} space-y-1.5 transition-all">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-extrabold uppercase tracking-wide text-slatebody">${isEn() ? item.labelEn : item.labelEs}</span>
          <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${badgeColor[item.level]}">
            <span class="w-2 h-2 rounded-full status-dot-${item.level}"></span>
            ${badgeText[item.level]}
          </span>
        </div>
        <p class="text-sm sm:text-base font-display font-extrabold text-ink">${isEn() ? item.valEn : item.valEs}</p>
        <p class="text-xs text-slatebody">${isEn() ? item.noteEn : item.noteEs}</p>
      </div>
    `).join('');
  }

  /* =========================================================================
   * 6. SUITE DE SALUD, DOCUMENTOS, BIENESTAR E IA (Secciones 6, 7, 8, 9, 10)
   * ========================================================================= */
  window.selectHealthSuiteTab = function (tabId) {
    SUITE_STATE.activeHealthTab = tabId;
    ['medcard', 'calendar', 'documents', 'wellness', 'ai'].forEach((id) => {
      const btn = document.getElementById('suite-tab-' + id);
      const panel = document.getElementById('suite-panel-' + id);
      const selected = id === tabId;
      if (btn) btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (panel) panel.classList.toggle('hidden', !selected);
    });
  };

  window.toggleMedicalCardSharePreview = function () {
    SUITE_STATE.medCardSharedPreview = !SUITE_STATE.medCardSharedPreview;
    const box = document.getElementById('medcard-share-preview');
    if (box) {
      box.classList.toggle('hidden', !SUITE_STATE.medCardSharedPreview);
    }
  };

  // Calendar Demo
  window.addDemoAppointment = function () {
    const num = SUITE_STATE.appointments.length + 1;
    SUITE_STATE.appointments.push({
      id: 'apt-' + Date.now(),
      doctorEs: `Consulta Dental Preventiva #${num} (Ejemplo ficticio)`,
      doctorEn: `Preventive Dental Visit #${num} (Fictional sample)`,
      dateEs: '05 Feb 2027 · 11:00 AM',
      dateEn: 'Feb 05, 2027 · 11:00 AM',
      reasonEs: 'Limpieza semestral programada',
      reasonEn: 'Scheduled 6-month cleaning',
      notesEs: 'Visible para familiares autorizados',
      notesEn: 'Visible to authorized family',
    });
    renderCalendarDemo();
    renderPeaceCenter();
  };

  window.removeDemoAppointment = function (id) {
    SUITE_STATE.appointments = SUITE_STATE.appointments.filter((a) => a.id !== id);
    renderCalendarDemo();
    renderPeaceCenter();
  };

  function renderCalendarDemo() {
    const el = document.getElementById('calendar-demo-list');
    if (!el) return;
    if (SUITE_STATE.appointments.length === 0) {
      el.innerHTML = `<div class="p-4 rounded-2xl bg-porcelain text-xs font-semibold text-slatebody">${isEn() ? 'No upcoming appointments logged ("No record" shown on family panel).' : 'Sin citas próximas registradas (el panel familiar mostrará «Sin registro»).'}</div>`;
      return;
    }
    el.innerHTML = SUITE_STATE.appointments.map((a) => `
      <div class="p-4 rounded-2xl bg-white border border-black/8 flex flex-wrap items-start justify-between gap-3">
        <div class="space-y-1">
          <span class="px-2.5 py-0.5 rounded-full bg-cobalt/10 text-cobalt text-[11px] font-extrabold">${isEn() ? a.dateEn : a.dateEs}</span>
          <h4 class="text-sm font-display font-extrabold text-ink pt-0.5">${isEn() ? a.doctorEn : a.doctorEs}</h4>
          <p class="text-xs text-ink font-medium">${isEn() ? 'Reason: ' + a.reasonEn : 'Motivo: ' + a.reasonEs}</p>
          <p class="text-xs text-slatebody">${isEn() ? 'Notes: ' + a.notesEn : 'Notas: ' + a.notesEs}</p>
        </div>
        <button type="button" onclick="removeDemoAppointment('${a.id}')" class="touch-pill px-3 py-1.5 rounded-full bg-porcelain hover:bg-coral/15 hover:text-coral text-slatebody text-xs font-bold">
          ${isEn() ? 'Remove' : 'Eliminar'}
        </button>
      </div>
    `).join('');
  }

  // Medical Documents Demo
  window.addDemoDocument = function () {
    SUITE_STATE.documents.unshift({
      id: 'doc-' + Date.now(),
      titleEs: 'Resumen_Consulta_Ejemplo.pdf',
      titleEn: 'Visit_Summary_Sample.pdf',
      type: 'PDF',
      date: '2026-12-30',
      accessEs: 'Círculo autorizado',
      accessEn: 'Authorized circle',
    });
    renderDocumentsDemo();
  };

  window.removeDemoDocument = function (id) {
    SUITE_STATE.documents = SUITE_STATE.documents.filter((d) => d.id !== id);
    renderDocumentsDemo();
  };

  function renderDocumentsDemo() {
    const el = document.getElementById('documents-demo-list');
    if (!el) return;
    if (SUITE_STATE.documents.length === 0) {
      el.innerHTML = `<div class="p-4 rounded-2xl bg-porcelain text-xs font-semibold text-slatebody">${isEn() ? 'No sample documents in folder.' : 'Carpeta de ejemplo vacía.'}</div>`;
      return;
    }
    el.innerHTML = SUITE_STATE.documents.map((d) => `
      <div class="p-3.5 rounded-2xl bg-white border border-black/8 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-3 min-w-0">
          <span class="px-2.5 py-1.5 rounded-xl bg-cobalt/10 text-cobalt font-mono text-xs font-extrabold shrink-0">${d.type}</span>
          <div class="min-w-0">
            <p class="text-xs sm:text-sm font-bold text-ink truncate">${isEn() ? d.titleEn : d.titleEs}</p>
            <p class="text-[11px] text-slatebody">${d.date} · 🔒 ${isEn() ? d.accessEn : d.accessEs}</p>
          </div>
        </div>
        <button type="button" onclick="removeDemoDocument('${d.id}')" class="touch-pill px-3 py-1 rounded-full bg-porcelain hover:bg-coral/15 hover:text-coral text-xs font-bold text-slatebody">
          ${isEn() ? 'Delete' : 'Eliminar'}
        </button>
      </div>
    `).join('');
  }

  // Daily Wellness Demo
  window.adjustWaterDemo = function (delta) {
    SUITE_STATE.wellness.waterGlasses = Math.max(0, Math.min(12, SUITE_STATE.wellness.waterGlasses + delta));
    SUITE_STATE.peacePreset = 'live';
    renderWellnessDemo();
    renderPeaceCenter();
  };

  window.setMoodDemo = function (mood) {
    SUITE_STATE.wellness.mood = mood;
    SUITE_STATE.peacePreset = 'live';
    if (mood !== 'none') {
      notifyTwinPhones(
        '😊 BIENESTAR DIARIO',
        '😊 DAILY WELLNESS',
        'Eduardo actualizó su registro manual de bienestar.',
        'Eduardo updated his manual daily wellness log.',
        'emerald',
        '♥'
      );
    }
    renderWellnessDemo();
    renderPeaceCenter();
  };

  window.adjustSleepDemo = function (delta) {
    SUITE_STATE.wellness.sleepHours = Math.max(0, Math.min(12, Number((SUITE_STATE.wellness.sleepHours + delta).toFixed(1))));
    SUITE_STATE.peacePreset = 'live';
    renderWellnessDemo();
    renderPeaceCenter();
  };

  window.toggleWellnessSyncDemo = function () {
    SUITE_STATE.wellness.pendingSync = !SUITE_STATE.wellness.pendingSync;
    renderWellnessDemo();
  };

  function renderWellnessDemo() {
    const waterEl = document.getElementById('wellness-water-val');
    const sleepEl = document.getElementById('wellness-sleep-val');
    const stepsEl = document.getElementById('wellness-steps-val');
    const syncBtn = document.getElementById('wellness-sync-btn');
    if (waterEl) waterEl.textContent = SUITE_STATE.wellness.waterGlasses === 0
      ? (isEn() ? 'No record' : 'Sin registro')
      : `${SUITE_STATE.wellness.waterGlasses} ${isEn() ? 'glasses' : 'vasos'}`;
    if (sleepEl) sleepEl.textContent = SUITE_STATE.wellness.sleepHours === 0
      ? (isEn() ? 'No record' : 'Sin registro')
      : `${SUITE_STATE.wellness.sleepHours} h`;
    if (stepsEl) stepsEl.textContent = `${SUITE_STATE.wellness.steps.toLocaleString()} ${isEn() ? 'steps' : 'pasos'}`;

    ['calm', 'happy', 'tired', 'none'].forEach((m) => {
      const btn = document.getElementById('mood-btn-' + m);
      if (!btn) return;
      const active = SUITE_STATE.wellness.mood === m;
      btn.className = active
        ? 'touch-pill px-3.5 py-1.5 rounded-full bg-ink text-white text-xs font-extrabold'
        : 'touch-pill px-3.5 py-1.5 rounded-full bg-porcelain text-ink text-xs font-bold hover:bg-ice';
    });

    if (syncBtn) {
      syncBtn.textContent = SUITE_STATE.wellness.pendingSync
        ? (isEn() ? '⏳ Pending offline sync (Tap to sync)' : '⏳ Registro pendiente de sincronización (Toca para sincronizar)')
        : (isEn() ? '✓ Synced with authorized family' : '✓ Sincronizado con familiares autorizados');
      syncBtn.className = SUITE_STATE.wellness.pendingSync
        ? 'touch-pill px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-900 text-xs font-extrabold'
        : 'touch-pill px-3.5 py-1.5 rounded-full bg-emeraldcalm/15 text-emeraldcalm text-xs font-extrabold';
    }
  }

  // AI Conversational Assistant Demo (Online Gemini vs Local Offline Fallback)
  const AI_PROMPTS = {
    routine: {
      qEs: '«¿Qué citas y medicinas tengo registradas para hoy?»',
      qEn: '“What appointments and medications do I have logged today?”',
      onlineEs: '¡Hola Eduardo! Según tus datos registrados, hoy tienes programado Magnesio Diario a las 2:00 PM y Complejo B a las 9:00 PM (tu Vitamina D3 de las 8:00 AM ya aparece confirmada). Tu próxima cita registrada es el 14 de enero a las 10:30 AM en Clínica Vista Clara.',
      onlineEn: 'Hello Eduardo! Based on your logged records, today you have Daily Magnesium at 2:00 PM and B-Complex at 9:00 PM (your 8:00 AM Vitamin D3 is already confirmed). Your next logged appointment is January 14 at 10:30 AM at ClearView Clinic.',
      localEs: '[Modo local sin conexión] Puedo consultar tus recordatorios guardados en el teléfono: tienes tomas programadas a las 2:00 PM y 9:00 PM. Cuando regrese internet podré darte respuestas conversacionales completas.',
      localEn: '[Offline local mode] I can check reminders stored on your phone: you have scheduled doses at 2:00 PM and 9:00 PM. Full conversational AI will resume once internet reconnects.',
    },
    scam: {
      qEs: '«Me llegó un mensaje diciendo que Medicare cancelará mi tarjeta si no doy un código»',
      qEn: '“I got a text saying Medicare will cancel my card unless I send a verification code”',
      onlineEs: 'Ten mucho cuidado, Eduardo: eso tiene señales claras de posible estafa. Medicare ni los bancos piden códigos de verificación ni amenazan por mensaje urgente. No respondas ni toques enlaces; si quieres, avisa a María con un toque.',
      onlineEn: 'Please be careful, Eduardo: that shows clear signs of a likely scam. Neither Medicare nor banks demand verification codes or make urgent threats by text. Do not reply or tap any links — let María know with one tap if you’d like.',
      localEs: '[Modo local sin conexión] Regla local de seguridad activada: nunca compartas códigos de verificación ni datos de Medicare por SMS. Consulta primero con un familiar de confianza.',
      localEn: '[Offline local mode] Local safety rule triggered: never share verification codes or Medicare info via SMS. Check with a trusted family member first.',
    },
    companion: {
      qEs: '«Dame una idea sencilla para relajarme esta tarde en casa»',
      qEn: '“Give me a simple idea to relax at home this afternoon”',
      onlineEs: 'Una buena idea para esta tarde es tomar un vaso de agua fresca, escuchar tu música favorita unos minutos o jugar una partida tranquila de Encontrar Parejas en tu sección de Memoria. ¿Quieres que le enviemos un saludo a María?',
      onlineEn: 'A lovely idea for this afternoon is having a glass of water, listening to your favorite music for a few minutes, or playing a calm round of Memory Match. Would you like to send a quick hello to María?',
      localEs: '[Modo local sin conexión] El servicio de IA en la nube no está disponible en este momento, pero puedes abrir tus Juegos de Memoria, revisar tu lista del hogar o usar el botón Avisar familia.',
      localEn: '[Offline local mode] Cloud AI is currently unavailable, but you can still open your Memory Games, review your home checklist, or use the Family Ping button.',
    },
  };

  window.toggleAiModeDemo = function () {
    SUITE_STATE.aiOnlineMode = !SUITE_STATE.aiOnlineMode;
    renderAiAssistantDemo();
  };

  window.runAiPromptDemo = function (key, speakNow) {
    SUITE_STATE.aiSelectedPrompt = AI_PROMPTS[key] ? key : 'routine';
    renderAiAssistantDemo();
    if (speakNow && typeof window.gsaiSpeakDemoText === 'function') {
      const item = AI_PROMPTS[SUITE_STATE.aiSelectedPrompt];
      const text = SUITE_STATE.aiOnlineMode
        ? (isEn() ? item.onlineEn : item.onlineEs)
        : (isEn() ? item.localEn : item.localEs);
      window.gsaiSpeakDemoText(text);
    }
  };

  function renderAiAssistantDemo() {
    const modeBtn = document.getElementById('ai-mode-toggle-btn');
    const qEl = document.getElementById('ai-demo-question');
    const aEl = document.getElementById('ai-demo-answer');
    if (!qEl || !aEl) return;

    const item = AI_PROMPTS[SUITE_STATE.aiSelectedPrompt] || AI_PROMPTS.routine;
    qEl.textContent = isEn() ? item.qEn : item.qEs;
    aEl.textContent = SUITE_STATE.aiOnlineMode
      ? (isEn() ? item.onlineEn : item.onlineEs)
      : (isEn() ? item.localEn : item.localEs);

    if (modeBtn) {
      modeBtn.textContent = SUITE_STATE.aiOnlineMode
        ? (isEn() ? '☁️ Cloud AI Active (Tap to test Offline Fallback)' : '☁️ IA Conectada Activa (Toca para probar modo sin internet)')
        : (isEn() ? '📴 Local Fallback Mode (Limited local replies)' : '📴 Modo Local Limitado (Sin conexión a IA)');
      modeBtn.className = SUITE_STATE.aiOnlineMode
        ? 'touch-pill px-4 py-2 rounded-full bg-cobalt/12 text-cobalt text-xs font-extrabold'
        : 'touch-pill px-4 py-2 rounded-full bg-amber-500/15 text-amber-900 text-xs font-extrabold';
    }
  }

  /* =========================================================================
   * 7. MEMORIA Y ESTIMULACIÓN COGNITIVA (PAREJAS + SOPA DE LETRAS) (Sección 13)
   * ========================================================================= */
  window.resetMemoryGameDemo = function () {
    const deck = [...MEMORY_ICONS, ...MEMORY_ICONS]
      .map((icon, i) => ({ id: i, icon, matched: false, revealed: false }));
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    SUITE_STATE.memoryCards = deck;
    SUITE_STATE.memoryFlipped = [];
    SUITE_STATE.memoryMoves = 0;
    SUITE_STATE.memoryLocked = false;
    renderMemoryGameDemo();
  };

  window.flipMemoryCardDemo = function (idx) {
    if (SUITE_STATE.memoryLocked) return;
    const card = SUITE_STATE.memoryCards[idx];
    if (!card || card.matched || card.revealed) return;

    card.revealed = true;
    SUITE_STATE.memoryFlipped.push(idx);
    renderMemoryGameDemo();

    if (SUITE_STATE.memoryFlipped.length === 2) {
      SUITE_STATE.memoryMoves += 1;
      const [aIdx, bIdx] = SUITE_STATE.memoryFlipped;
      const cardA = SUITE_STATE.memoryCards[aIdx];
      const cardB = SUITE_STATE.memoryCards[bIdx];

      if (cardA.icon === cardB.icon) {
        cardA.matched = true;
        cardB.matched = true;
        SUITE_STATE.memoryFlipped = [];
        renderMemoryGameDemo();
      } else {
        SUITE_STATE.memoryLocked = true;
        setTimeout(() => {
          cardA.revealed = false;
          cardB.revealed = false;
          SUITE_STATE.memoryFlipped = [];
          SUITE_STATE.memoryLocked = false;
          renderMemoryGameDemo();
        }, 700);
      }
    }
  };

  function renderMemoryGameDemo() {
    const grid = document.getElementById('memory-game-grid');
    const status = document.getElementById('memory-game-status');
    if (!grid) return;

    const matchedPairs = SUITE_STATE.memoryCards.filter((c) => c.matched).length / 2;
    if (status) {
      status.textContent = matchedPairs === MEMORY_ICONS.length
        ? (isEn() ? `🎉 All 4 pairs found in ${SUITE_STATE.memoryMoves} moves!` : `🎉 ¡Encontraste las 4 parejas en ${SUITE_STATE.memoryMoves} intentos!`)
        : (isEn() ? `Pairs: ${matchedPairs}/4 · Moves: ${SUITE_STATE.memoryMoves}` : `Parejas: ${matchedPairs}/4 · Intentos: ${SUITE_STATE.memoryMoves}`);
    }

    grid.innerHTML = SUITE_STATE.memoryCards.map((c, idx) => {
      const state = c.matched ? 'matched' : (c.revealed ? 'revealed' : 'hidden');
      const label = state === 'hidden' ? '?' : c.icon;
      return `
        <button type="button"
          onclick="flipMemoryCardDemo(${idx})"
          data-state="${state}"
          aria-label="${isEn() ? `Memory card ${idx + 1}` : `Carta de memoria ${idx + 1}`}"
          class="memory-card-btn flex items-center justify-center shadow-sm">
          ${label}
        </button>
      `;
    }).join('');
  }

  // Mini Word Search ("CALMA", "SALUD", "HOGAR" — 3 clear horizontal rows so seniors can tap a word row easily!)
  window.toggleWordSearchRowDemo = function (wordKey) {
    SUITE_STATE.wordFound[wordKey] = !SUITE_STATE.wordFound[wordKey];
    renderWordSearchDemo();
  };

  function renderWordSearchDemo() {
    const container = document.getElementById('word-search-demo');
    if (!container) return;
    const rows = isEn()
      ? [
          { key: 'CALMA', letters: ['C', 'A', 'L', 'M', 'S'], wordLabel: 'CALM' },
          { key: 'SALUD', letters: ['Z', 'C', 'A', 'R', 'E'], wordLabel: 'CARE' },
          { key: 'HOGAR', letters: ['H', 'O', 'M', 'E', 'P'], wordLabel: 'HOME' },
        ]
      : [
          { key: 'CALMA', letters: ['C', 'A', 'L', 'M', 'A'], wordLabel: 'CALMA' },
          { key: 'SALUD', letters: ['S', 'A', 'L', 'U', 'D'], wordLabel: 'SALUD' },
          { key: 'HOGAR', letters: ['H', 'O', 'G', 'A', 'R'], wordLabel: 'HOGAR' },
        ];

    container.innerHTML = rows.map((r) => {
      const found = Boolean(SUITE_STATE.wordFound[r.key]);
      return `
        <div class="flex items-center justify-between gap-2">
          <div class="grid grid-cols-5 gap-1.5 flex-1">
            ${r.letters.map((ch) => `
              <button type="button" onclick="toggleWordSearchRowDemo('${r.key}')" class="word-cell-btn ${found ? 'found' : ''}">
                ${ch}
              </button>
            `).join('')}
          </div>
          <span class="w-20 text-right text-xs font-extrabold ${found ? 'text-emeraldcalm' : 'text-slatebody'}">
            ${found ? '✓ ' : ''}${r.wordLabel}
          </span>
        </div>
      `;
    }).join('');
  }

  /* =========================================================================
   * 8. CÍRCULO FAMILIAR, SEGURIDAD EN EL HOGAR Y ESTADO DEL TELÉFONO (Secciones 12, 14, 15)
   * ========================================================================= */
  window.generateDemoInviteCode = function () {
    const a = Math.floor(100 + Math.random() * 900);
    const b = Math.floor(100 + Math.random() * 900);
    SUITE_STATE.inviteCode = `${a}-${b}`;
    const el = document.getElementById('demo-invite-code');
    if (el) el.textContent = SUITE_STATE.inviteCode;
  };

  window.toggleHomeSafetyCheck = function (key) {
    SUITE_STATE.homeChecks[key] = !SUITE_STATE.homeChecks[key];
    renderHomeSafetyDemo();
  };

  function renderHomeSafetyDemo() {
    const items = [
      { key: 'doors', icon: '🚪', es: 'Puertas principales cerradas con seguro', en: 'Front and back doors locked' },
      { key: 'gas', icon: '🔥', es: 'Estufa y hornillas de gas apagadas', en: 'Stove and gas burners turned off' },
      { key: 'electric', icon: '🔌', es: 'Plancha, cafetera y calentadores desconectados', en: 'Iron, coffee maker, and heaters unplugged' },
      { key: 'lights', icon: '💡', es: 'Pasillo despejado y luz nocturna encendida', en: 'Hallway clear and nightlight turned on' },
    ];
    const listEl = document.getElementById('home-safety-list');
    const countEl = document.getElementById('home-safety-progress');
    if (!listEl) return;

    const doneCount = items.filter((i) => SUITE_STATE.homeChecks[i.key]).length;
    if (countEl) {
      countEl.textContent = isEn() ? `${doneCount}/4 manual checks` : `${doneCount}/4 revisiones manuales`;
    }

    listEl.innerHTML = items.map((item) => {
      const checked = Boolean(SUITE_STATE.homeChecks[item.key]);
      return `
        <button type="button" onclick="toggleHomeSafetyCheck('${item.key}')"
          class="w-full touch-pill p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all ${checked ? 'bg-emeraldcalm/10 border-emeraldcalm/35' : 'bg-white border-black/10 hover:bg-porcelain'}">
          <span class="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-ink">
            <span>${item.icon}</span>
            <span>${isEn() ? item.en : item.es}</span>
          </span>
          <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${checked ? 'bg-emeraldcalm text-white' : 'border-2 border-slate-300 text-transparent'}">✓</span>
        </button>
      `;
    }).join('');
  }

  // Phone Status & Manufacturer Guide
  const BRAND_GUIDES = {
    samsung: {
      titleEs: 'Samsung Galaxy (One UI)',
      titleEn: 'Samsung Galaxy (One UI)',
      stepsEs: 'Ajustes → Aplicaciones → Guardian Senior AI → Batería → selecciona «Sin restricciones». Además, en Cuidado del dispositivo → Batería → Límites de uso en segundo plano, agrégala a «Aplicaciones que nunca se suspenden».',
      stepsEn: 'Settings → Apps → Guardian Senior AI → Battery → select "Unrestricted". Also under Device care → Battery → Background usage limits, add it to "Never auto sleeping apps".',
    },
    xiaomi: {
      titleEs: 'Xiaomi / Redmi / POCO (MIUI & HyperOS)',
      titleEn: 'Xiaomi / Redmi / POCO (MIUI & HyperOS)',
      stepsEs: 'Ajustes → Aplicaciones → Guardian Senior AI → activa «Inicio automático» y en Ahorro de batería elige «Sin restricciones». Bloquea la app con el candado en Aplicaciones recientes.',
      stepsEn: 'Settings → Apps → Guardian Senior AI → enable "Autostart" and set Battery saver to "No restrictions". Lock the app with the padlock in Recent Apps.',
    },
    oneplus: {
      titleEs: 'OnePlus / OPPO / Realme',
      titleEn: 'OnePlus / OPPO / Realme',
      stepsEs: 'Ajustes → Aplicaciones → Guardian Senior AI → Uso de batería → permite «Actividad en segundo plano» e «Inicio automático». Fija el candado en vistas recientes.',
      stepsEn: 'Settings → Apps → Guardian Senior AI → Battery usage → allow "Background activity" and "Auto-launch". Lock it in Recent Apps.',
    },
    motorola: {
      titleEs: 'Motorola / Google Pixel (Android estándar)',
      titleEn: 'Motorola / Google Pixel (Stock Android)',
      stepsEs: 'Mantén presionado el ícono de Guardian Senior AI → Información de la app → Uso de batería de la app → selecciona «Sin restricciones» y Ubicación en «Permitir todo el tiempo».',
      stepsEn: 'Long-press Guardian Senior AI icon → App info → App battery usage → select "Unrestricted" and set Location to "Allow all the time".',
    },
  };

  window.updateBatteryDemo = function (val) {
    SUITE_STATE.batteryLevel = Math.max(5, Math.min(100, Number(val) || 86));
    SUITE_STATE.peacePreset = 'live';
    if (SUITE_STATE.batteryLevel <= 20 && SUITE_STATE.lowBatteryAlertsEnabled) {
      notifyTwinPhones(
        '🪫 BATERÍA BAJA',
        '🪫 LOW BATTERY',
        `Teléfono de Eduardo al ${SUITE_STATE.batteryLevel}%. Recordar cargarlo.`,
        `Eduardo's phone is at ${SUITE_STATE.batteryLevel}%. Remind him to charge.`,
        'amber',
        '🔋'
      );
    }
    renderPhoneStatusDemo();
    renderPeaceCenter();
  };

  window.selectManufacturerGuide = function (brand) {
    SUITE_STATE.activeBrand = BRAND_GUIDES[brand] ? brand : 'samsung';
    renderPhoneStatusDemo();
  };

  function renderPhoneStatusDemo() {
    const batLabel = document.getElementById('phone-demo-bat-label');
    const batAlert = document.getElementById('phone-demo-bat-alert');
    const guideBox = document.getElementById('manufacturer-guide-box');

    if (batLabel) batLabel.textContent = `${SUITE_STATE.batteryLevel}%`;
    if (batAlert) {
      const low = SUITE_STATE.batteryLevel <= 20;
      batAlert.className = low
        ? 'p-3 rounded-2xl bg-coral/12 border border-coral/30 text-coral text-xs font-extrabold'
        : 'p-3 rounded-2xl bg-emeraldcalm/10 border border-emeraldcalm/25 text-emeraldcalm text-xs font-bold';
      batAlert.textContent = low
        ? (isEn() ? `⚠ Low battery warning (${SUITE_STATE.batteryLevel}%): family alert triggered when enabled.` : `⚠ Aviso de batería baja (${SUITE_STATE.batteryLevel}%): se envía notificación preventiva a la familia cuando está habilitado.`)
        : (isEn() ? `✓ Healthy battery (${SUITE_STATE.batteryLevel}%) · Sync & background service active.` : `✓ Batería saludable (${SUITE_STATE.batteryLevel}%) · Sincronización y segundo plano listos.`);
    }

    ['samsung', 'xiaomi', 'oneplus', 'motorola'].forEach((b) => {
      const btn = document.getElementById('brand-btn-' + b);
      if (!btn) return;
      const active = SUITE_STATE.activeBrand === b;
      btn.className = active
        ? 'touch-pill px-3.5 py-1.5 rounded-full bg-ink text-white text-xs font-extrabold'
        : 'touch-pill px-3.5 py-1.5 rounded-full bg-porcelain text-ink text-xs font-bold hover:bg-ice';
    });

    if (guideBox) {
      const g = BRAND_GUIDES[SUITE_STATE.activeBrand];
      guideBox.innerHTML = `
        <p class="text-xs font-extrabold text-cobalt">${isEn() ? g.titleEn : g.titleEs}</p>
        <p class="text-xs text-ink mt-1 leading-relaxed">${isEn() ? g.stepsEn : g.stepsEs}</p>
      `;
    }
  }

  /* =========================================================================
   * 9. MOTOR CONVERSACIONAL COMPLETO DE ELENA (14 TEMAS + PROTECCIÓN DE DATOS) (Sección 18)
   * ========================================================================= */
  window.getElenaComprehensiveReply = function (rawText, lang) {
    const en = lang === 'en';
    const text = (rawText || '').trim();
    const lower = text.toLowerCase();
    const plan1 = window.GSAI_PRICING ? window.GSAI_PRICING.calculatePlan(1) : { monthlyBaseFormatted: '$4.99', trialDays: 7, includedFamilyPerSenior: 5, calculatedAnnualFormatted: '$59.88' };

    // 0. Guardrail de seguridad: NUNCA aceptar contraseñas, códigos OTP/bancarios ni datos sensibles
    if (/(\b\d{4,16}\b|contraseñ|password|clave|pin\b|otp\b|ssn|seguro social|tarjeta de cr[eé]dito|cvv)/i.test(lower)) {
      return en
        ? '🔒 Security reminder: Please never share passwords, banking/OTP codes, card numbers, or medical documents here. Elena and RubioIIA Services LLC will never ask you for secret codes or sensitive records.'
        : '🔒 Aviso de seguridad: Por tu protección, nunca escribas contraseñas, códigos bancarios u OTP, números de tarjeta ni documentos médicos en el chat. Elena y RubioIIA Services LLC jamás te pedirán claves ni archivos sensibles.';
    }

    // 1. Eliminación de cuenta y datos
    if (/(eliminar cuenta|borrar cuenta|borrar mis datos|delete account|erase data|remove account)/i.test(lower)) {
      return en
        ? 'You can delete your account and associated data at any time inside the app (Profile → Delete account and data) or without opening the app at guardianseniorai.com/delete-account.html or by emailing rubioservices88@gmail.com.'
        : 'Puedes eliminar permanentemente tu cuenta y datos en cualquier momento desde la app (Perfil → Eliminar cuenta y datos) o sin abrir la app desde guardianseniorai.com/delete-account.html escribiendo a rubioservices88@gmail.com.';
    }

    // 2. Cancelación de suscripción
    if (/(cancelar|cancelaci[oó]n|unsubscribe|cancel subscription|baja)/i.test(lower)) {
      return en
        ? 'Subscriptions are managed transparently through Google Play Billing. You can cancel anytime in Google Play Store → Payments & subscriptions with no contracts or cancellation fees.'
        : 'Las suscripciones se gestionan mediante Google Play Billing. Puedes cancelar cuando quieras desde Google Play Store → Pagos y suscripciones, sin contratos ni penalizaciones.';
    }

    // 3. Precios y suscripciones (sincronizado con site-config.js)
    if (/(precio|cuesta|costo|cu[aá]nto|suscripci[oó]n|mensual|anual|7\s*d[ií]as|gratis|prueba|price|cost|trial|plan|subscription)/i.test(lower)) {
      return en
        ? `You start with a ${plan1.trialDays}-day free trial ($0 today). After that, the current plan is ${plan1.monthlyBaseFormatted}/month per protected senior (calculated 12-month equivalent: ${plan1.calculatedAnnualFormatted}/yr) and includes up to ${plan1.includedFamilyPerSenior} authorized family/caregiver accounts. Cancel anytime in Google Play.`
        : `Empiezas con ${plan1.trialDays} días gratis de prueba ($0 hoy). Después, el plan actual publicado es de ${plan1.monthlyBaseFormatted}/mes por adulto mayor protegido (equivalente anual calculado: ${plan1.calculatedAnnualFormatted}/año) e incluye hasta ${plan1.includedFamilyPerSenior} cuentas de familiares o cuidadores autorizados. Se cancela cuando quieras en Google Play.`;
    }

    // 4. Emergencias y botón SOS
    if (/(sos|emergencia|911|alarma|silencio|no molestar|emergency|panic|dnd)/i.test(lower)) {
      return en
        ? 'The SOS button requires holding for 2 seconds to avoid accidental triggers. It alerts your family circle with your latest available location, includes a quick 911 shortcut and family ping, and queues alerts locally if offline to sync when reconnected. Note: delivery and loud alarms depend on internet, battery, permissions, and device settings (overriding Silent/Do Not Disturb cannot be guaranteed on every phone).'
        : 'El botón SOS se mantiene presionado 2 segundos para evitar toques accidentales. Envía alerta prioritaria con la última ubicación disponible a tu círculo familiar, incluye acceso rápido al 911 y registro local sin internet que sincroniza al reconectarse. Nota honesta: la recepción y el sonido dependen de la conexión, permisos, batería y fabricante (no se puede garantizar que siempre supere Silencio o No molestar en todos los dispositivos).';
    }

    // 5. Medicamentos, ficha médica, citas y documentos
    if (/(medicina|medicamento|pastilla|dosis|receta|cita|calendario|ficha m[eé]dica|documento|sangre|alergia|medication|pill|dose|appointment|medical)/i.test(lower)) {
      return en
        ? 'The Medication Center lets you log medications with photos, doses, multiple daily schedules, reminders, confirmed/missed doses, low-stock alerts, and family tracking — alongside an optional Emergency Medical Card, Appointment Calendar, and private Medical Documents protected by Firebase rules. Guardian Senior AI is an organizational tool, not a doctor, and never prescribes or changes doses.'
        : 'El Centro de Medicamentos permite registrar medicinas con foto, dosis, varios horarios diarios, recordatorios, confirmación u omisión de tomas, control de pocas existencias y seguimiento familiar, además de Ficha Médica de emergencia, Calendario de citas y Documentos privados en Firebase. Recuerda: la app es apoyo organizativo, no es profesional médico ni recomienda o modifica dosis.';
    }

    // 6. GPS y Zonas Seguras
    if (/(gps|ubicaci[oó]n|zona segura|mapa|calle|radio|metros|geofence|location|safe zone|map)/i.test(lower)) {
      return en
        ? 'Safe Zones can be configured from 50 to 500 meters by address or current GPS with a custom name. To reduce GPS drift false alarms, exit alerts confirm two consecutive readings outside the zone, show street/city when available, and can be paused or disabled anytime.'
        : 'La Zona Segura es configurable entre 50 y 500 metros por dirección o ubicación actual con nombre personalizado. Para reducir falsas alarmas, confirma dos lecturas consecutivas fuera del perímetro, muestra calle y ciudad cuando están disponibles, permite compartir ruta y puede activarse o pausarse en cualquier momento.';
    }

    // 7. Protección antiestafas
    if (/(estafa|fraude|escudo|sms|enlace|link|banco|medicare|spam|scam|fraud|shield|phishing)/i.test(lower)) {
      return en
        ? 'Scam Shield analyzes copied messages, screenshots, and compatible notifications (when permitted) using local rules plus Google Gemini AI to spot fake links, bank/Medicare/government/family impersonation, urgency, secrecy requests, and code theft (redacting 4+ digit codes as [protected]). No system blocks every call or detects 100% of scams, so always verify sensitive requests directly.'
        : 'El Escudo Antiestafas analiza textos pegados, capturas y notificaciones compatibles (con tu permiso) combinando reglas locales e IA (Google Gemini) para advertir sobre enlaces falsos, suplantación de bancos, Medicare, gobierno o familiares, urgencia artificial y robo de códigos (ocultando dígitos como [protegido]). Ninguna herramienta bloquea todas las llamadas ni detecta el 100% de las estafas, pero ofrece advertencias claras y aviso familiar.';
    }

    // 8. Batería y ahorro por fabricante
    if (/(bater[ií]a|samsung|xiaomi|motorola|oneplus|oppo|segundo plano|cierra|duerme|battery|background|sleep)/i.test(lower)) {
      return en
        ? 'To keep SOS, Safe Zone, and reminders reliable in the background, set Guardian Senior AI to "Unrestricted" battery in Android Settings. On Samsung, also check Auto Blocker during Beta install and "Never auto sleeping apps"; on Xiaomi/OnePlus, enable Autostart and lock the app in Recent Apps.'
        : 'Para que el SOS, el GPS y los recordatorios funcionen bien en segundo plano, configura la batería de Guardian Senior AI en «Sin restricciones». En Samsung revisa «Apps que nunca se suspenden» (y Bloqueador automático al instalar el APK Beta); en Xiaomi/OnePlus activa «Inicio automático» y el candado en apps recientes.';
    }

    // 9. Permisos de Android
    if (/(permiso|notificaci[oó]n|micr[oó]fono|c[aá]mara|permission|camera|microphone)/i.test(lower)) {
      return en
        ? 'Each permission has a clear purpose: Location ("Allow all the time") for Safe Zone & SOS, Notifications & Modes for alerts, Notification Access for optional Scam Shield scanning, Microphone only when you tap to talk, and Camera only for QR pairing or medication/document photos you choose.'
        : 'Cada permiso tiene un uso transparente: Ubicación («Permitir todo el tiempo») para Zona Segura y SOS, Notificaciones y Modos para alertas, Acceso a notificaciones para el Escudo Antiestafas opcional, Micrófono solo al presionar para hablar y Cámara solo para escanear el QR familiar o fotografiar medicinas/documentos que tú elijas.';
    }

    // 10. Privacidad y seguridad de datos
    if (/(privacidad|datos|seguridad|firebase|gemini|cifrado|anuncios|vende|privacy|data|encryption|ads)/i.test(lower)) {
      return en
        ? 'Guardian Senior AI has zero ads and never sells your data. Data travels over HTTPS/TLS, family access is restricted by Firebase Auth and per-care-circle Firestore/Storage rules, 4+ digit codes are redacted before Gemini AI scam checks, and Crashlytics is used for technical error diagnostics. Read full details at guardianseniorai.com/privacy.html.'
        : 'Guardian Senior AI no tiene anuncios ni vende tus datos. La información viaja por HTTPS/TLS, está protegida por Firebase Authentication y reglas por círculo familiar en Firestore/Storage, los códigos se redactan antes del análisis con Google Gemini y se usa Crashlytics para diagnóstico técnico de errores. Ver más en guardianseniorai.com/privacy.html.';
    }

    // 11. Panel familiar / Alertas familiares / "¿Cómo está mi familiar hoy?"
    if (/(familiar|cuidador|qr|vincular|c[oó]digo|panel|sin registro|maria|family|caregiver|pair|dashboard)/i.test(lower)) {
      return en
        ? `Up to ${plan1.includedFamilyPerSenior} family members or caregivers link via QR code or a 6-digit invite code. In the "How is my loved one today?" panel, indicators use green, yellow, red, or "No record" — missing data is never shown as a false "all clear".`
        : `Hasta ${plan1.includedFamilyPerSenior} familiares o cuidadores se vinculan por Código QR o código temporal de 6 dígitos. En el panel «¿Cómo está mi familiar hoy?» verán indicadores verdes, amarillos, rojos o «Sin registro» cuando falta información (nunca asumimos que la falta de datos significa que todo está bien).`;
    }

    // 12. Instalación y descarga Beta
    if (/(descarg|instalar|apk|beta|google play|tienda|qr|download|install|store)/i.test(lower)) {
      return en
        ? 'Open guardianseniorai.com/beta.html (or tap Beta Access above) to download the official verified v2.0.0 Android APK (~77.5 MB, SHA-256 verified) with QR code and 4-step safe setup guide while our official Google Play Store listing is finalized.'
        : 'Entra a guardianseniorai.com/beta.html (o toca Acceso Beta arriba) para descargar el APK oficial verificado v2.0.0 para Android (~77.5 MB, con huella SHA-256 comprobable), código QR y guía segura en 4 pasos mientras se activa el botón oficial de Google Play.';
    }

    // 13. Problemas frecuentes y soporte humano
    if (/(problema|error|falla|ayuda|soporte|correo|contacto|empresa|llc|help|support|contact|email|issue)/i.test(lower)) {
      return en
        ? 'For personal assistance or troubleshooting (such as permissions, family QR pairing, or battery settings), email RubioIIA Services LLC (South Carolina, USA) directly at rubioservices88@gmail.com.'
        : 'Si tienes cualquier problema frecuente (permisos, vinculación del código QR/6 dígitos o ahorro de batería) o deseas atención directa, escríbenos a rubioservices88@gmail.com (RubioIIA Services LLC · South Carolina, EE. UU.).';
    }

    // 14. Funciones futuras (Smartwatch, voz clonada, palabra secreta) y bienestar/memoria
    if (/(reloj|smartwatch|watch|clonaci[oó]n|palabra secreta|memoria|sopa|hogar|agua|pasos|memory|future)/i.test(lower)) {
      return en
        ? 'Today the app includes Daily Wellness logs, Memory Games (Pairs & Word Search), and a manual Home Safety checklist. Features like Smartwatch wrist SOS, voice-cloning protection, and a family secret word are currently in development as upcoming releases.'
        : 'Hoy la app incluye Bienestar diario, Juegos de Memoria (Parejas y Sopa de letras) y lista manual de Seguridad en el Hogar. Funciones como Reloj Inteligente (SOS en muñeca), protección ante clonación de voz y palabra secreta familiar están en desarrollo como próximas funciones.';
    }

    // Respuesta general completa
    return en
      ? `Guardian Senior AI brings together 2s SOS, Safe Zone GPS (50–500 m), Scam Shield, Medication Center, Medical Card/Calendar/Documents, Daily Wellness, Voice AI, Memory Games, and Family Peace Center (${plan1.trialDays}-day free trial, then ${plan1.monthlyBaseFormatted}/mo with up to ${plan1.includedFamilyPerSenior} family members). Ask me about SOS, medications, GPS, scams, battery, privacy, or support at rubioservices88@gmail.com!`
      : `Guardian Senior AI reúne botón SOS (2s), Zona Segura GPS (50–500 m), Escudo Antiestafas, Centro de Medicamentos, Ficha/Calendario/Documentos médicos, Bienestar diario, Asistente por voz, Juegos de Memoria y Panel Familiar (${plan1.trialDays} días gratis, luego ${plan1.monthlyBaseFormatted}/mes con hasta ${plan1.includedFamilyPerSenior} familiares). Pregúntame sobre SOS, medicinas, GPS, estafas, batería, privacidad o soporte en rubioservices88@gmail.com.`;
  };

  /* =========================================================================
   * 10. INICIALIZACIÓN Y CAMBIO DE IDIOMA SINCRONIZADO
   * ========================================================================= */
  window.onGsaiSuiteLanguageChange = function (lang) {
    SUITE_STATE.lang = lang === 'en' ? 'en' : 'es';
    window.syncAllPricingFromConfig();
    renderSosOfflineDemo();
    renderSafeZoneExtendedDemo();
    renderMedicationCenter();
    renderPhoneMedicationScreen();
    renderPeaceCenter();
    renderCalendarDemo();
    renderDocumentsDemo();
    renderWellnessDemo();
    renderAiAssistantDemo();
    renderMemoryGameDemo();
    renderWordSearchDemo();
    renderHomeSafetyDemo();
    renderPhoneStatusDemo();
  };

  window.initGsaiSuite = function (initialLang) {
    SUITE_STATE.lang = initialLang === 'en' ? 'en' : 'es';
    window.resetMemoryGameDemo();
    window.onGsaiSuiteLanguageChange(SUITE_STATE.lang);
  };
})();
