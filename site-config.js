/**
 * Guardian Senior AI — Configuración Centralizada del Sitio Oficial
 * RubioIIA Services LLC (South Carolina, Estados Unidos)
 *
 * IMPORTANTE (Sección 17):
 * Todos los precios, límites familiares, enlaces de tienda y metadatos del APK
 * se controlan desde este único archivo para mantener sincronizados:
 * index.html, beta.html, privacy.html, delete-account.html, calculadora,
 * tarjetas, preguntas frecuentes, asistente Elena y mensajes de WhatsApp.
 *
 * No activar 'proposed_2027' ($4.99/mes) en producción hasta confirmar
 * los productos, ofertas y condiciones definitivas en Google Play Console.
 */
(function () {
  const GSAI_CONFIG = {
    company: {
      legalName: 'RubioIIA Services LLC',
      publicBrand: 'IIA Services',
      jurisdictionEs: 'South Carolina, Estados Unidos',
      jurisdictionEn: 'South Carolina, United States',
      supportEmail: 'rubioservices88@gmail.com',
      corporateUrl: 'https://rubioiia-services.netlify.app',
      websiteUrl: 'https://guardianseniorai.com',
      lastUpdatedEs: '30 de diciembre de 2026',
      lastUpdatedEn: 'December 30, 2026',
    },

    pricing: {
      // Perfil comercial activo publicado actualmente ('current_v2').
      // Cambiar a 'proposed_2027' únicamente cuando los IDs y ofertas estén aprobados en Google Play Console.
      activeProfileKey: 'current_v2',

      profiles: {
        current_v2: {
          id: 'current_v2',
          currency: 'USD',
          symbol: '$',
          trialDays: 7,
          hasFreeBasicTier: true,
          monthlyBase: 2.99,
          extraSeniorMonthly: 2.99,
          extraSeniorConfirmed: true,
          // Suscripción anual real referenciada en el código actual de la app (distinta del equivalente anual 12x mensual)
          realAnnualSubscription: 19.99,
          realAnnualAvailableInStore: false, // Sujeto a publicación oficial en Google Play
          includedFamilyPerSenior: 5,
        },
        proposed_2027: {
          id: 'proposed_2027',
          currency: 'USD',
          symbol: '$',
          trialDays: 7,
          hasFreeBasicTier: true,
          monthlyBase: 4.99,
          extraSeniorMonthly: null, // Pendiente de confirmación comercial en Google Play
          extraSeniorConfirmed: false,
          realAnnualSubscription: null,
          realAnnualAvailableInStore: false,
          includedFamilyPerSenior: 5,
        },
      },
    },

    release: {
      appName: 'Guardian Senior AI',
      packageId: 'com.guardian.seniorai',
      versionName: '2.0.0',
      versionCode: 2,
      channelLabelEs: 'v2.0.0-beta · Acceso Anticipado Android',
      channelLabelEn: 'v2.0.0-beta · Android Early Access',
      buildCommit: '2b0ad26',
      buildSummaryEs: 'Compilación v2.0.0 (2b0ad26) · Android 8.0+ (API 26+)',
      buildSummaryEn: 'Build v2.0.0 (2b0ad26) · Android 8.0+ (API 26+)',
      minAndroidEs: 'Android 8.0 o superior',
      minAndroidEn: 'Android 8.0 or higher',
      targetSdkNote: 'compileSdk 36 / targetSdk 35 (APK actual)',
      releasedAt: '2026-12-26',
      sizeBytes: 81268051,
      sizeLabel: '77.5 MB (81,268,051 bytes)',
      sizeShort: '77.5 MB',
      sha256: '8cc380100027514e2fdafc3ecbb82ed5aaa68cb17f3d49081da4995af42e44f9',
      certSha1: '87:C7:39:5D:63:29:29:71:7D:B0:45:13:2D:AE:76:84:F4:D9:BA:CF',
      certSha256: 'b504834c306a8b81e2b47832be15ff6dc1d1478fef0f4accae5a3dc37aa25e6c',
      signerNoteEs: 'APK de Acceso Anticipado firmado con certificado Beta consistente (SHA-1: 87:C7:39:5D...BA:CF) para permitir actualizaciones directas entre pruebas familiares. La edición de Google Play utiliza la llave de subida oficial de RubioIIA Services LLC.',
      signerNoteEn: 'Early Access APK signed with a consistent Beta certificate (SHA-1: 87:C7:39:5D...BA:CF) to support seamless in-place updates during family testing. The Google Play edition uses RubioIIA Services LLC’s official production upload key.',
      apkRelativeUrl: 'downloads/GuardianSeniorAI-v2.0-Beta.apk',
      apkAbsoluteUrl: 'https://guardianseniorai.com/downloads/GuardianSeniorAI-v2.0-Beta.apk',
      betaPortalUrl: 'https://guardianseniorai.com/beta.html',
      // Cambiar googlePlayPublished a true cuando la ficha esté activa en Google Play Store
      googlePlayPublished: false,
      googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.guardian.seniorai',
    },
  };

  function getActivePricing() {
    const key = GSAI_CONFIG.pricing.activeProfileKey;
    return GSAI_CONFIG.pricing.profiles[key] || GSAI_CONFIG.pricing.profiles.current_v2;
  }

  function formatMoney(amount) {
    const p = getActivePricing();
    if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';
    return p.symbol + amount.toFixed(2);
  }

  function calculatePlan(seniorCount) {
    const p = getActivePricing();
    const count = Math.max(1, Math.min(5, Number(seniorCount) || 1));
    const extraCount = Math.max(0, count - 1);
    const extraUnit = p.extraSeniorConfirmed && typeof p.extraSeniorMonthly === 'number'
      ? p.extraSeniorMonthly
      : p.monthlyBase;
    const monthlyTotal = p.monthlyBase + extraCount * extraUnit;
    const calculatedAnnualEquivalent = monthlyTotal * 12;
    const realAnnualTotal = typeof p.realAnnualSubscription === 'number'
      ? p.realAnnualSubscription * count
      : null;
    const includedFamilyTotal = count * p.includedFamilyPerSenior;

    return {
      count,
      trialDays: p.trialDays,
      monthlyBaseFormatted: formatMoney(p.monthlyBase),
      extraUnitFormatted: p.extraSeniorConfirmed ? formatMoney(extraUnit) : null,
      extraSeniorConfirmed: p.extraSeniorConfirmed,
      monthlyTotal,
      monthlyTotalFormatted: formatMoney(monthlyTotal),
      calculatedAnnualEquivalent,
      calculatedAnnualFormatted: formatMoney(calculatedAnnualEquivalent),
      realAnnualSubscriptionFormatted: typeof p.realAnnualSubscription === 'number'
        ? formatMoney(p.realAnnualSubscription)
        : null,
      realAnnualTotalFormatted: realAnnualTotal !== null ? formatMoney(realAnnualTotal) : null,
      realAnnualAvailableInStore: Boolean(p.realAnnualAvailableInStore),
      includedFamilyPerSenior: p.includedFamilyPerSenior,
      includedFamilyTotal,
    };
  }

  window.GSAI_CONFIG = GSAI_CONFIG;
  window.GSAI_PRICING = {
    getActivePricing,
    formatMoney,
    calculatePlan,
  };
})();
