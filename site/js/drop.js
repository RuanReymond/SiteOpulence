// Contagem regressiva do próximo drop.
/* ---- contagem: próximo sábado às 11h de Manaus (15h UTC) ---- */
function proximoDrop() { const d = new Date(); d.setUTCHours(15, 0, 0, 0); d.setUTCDate(d.getUTCDate() + (6 - d.getUTCDay() + 7) % 7); if (d <= new Date()) d.setUTCDate(d.getUTCDate() + 7); return d }
function tique() { const s = Math.max(0, (proximoDrop() - Date.now()) / 1e3 | 0); $("relogio").innerHTML = [[s / 86400 | 0, "dias"], [s % 86400 / 3600 | 0, "horas"], [s % 3600 / 60 | 0, "min"], [s % 60, "seg"]].map(([v, l]) => `<div>${String(v).padStart(2, 0)}<small>${l}</small></div>`).join("") }
tique(); setInterval(tique, 1000);
