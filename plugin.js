// Pantalla «Aplicar tema» de Susejing NTE Clean Part 3 — con portadas
const THEMES = [
  { id: "nte-c017-final-azure", nombre: "NTE • Final Azure", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/017.webp" },
  { id: "nte-c018-soft-lilac", nombre: "NTE • Soft Lilac", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/018.webp" },
  { id: "nte-c019-lavender-night", nombre: "NTE • Lavender Night", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/019.webp" },
  { id: "nte-c020-rose-ember", nombre: "NTE • Rose Ember", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/020.webp" },
  { id: "nte-c021-final-crimson", nombre: "NTE • Final Crimson", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/021.webp" },
  { id: "nte-c022-soft-peach", nombre: "NTE • Soft Peach", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/022.webp" },
  { id: "nte-c023-crimson-pulse", nombre: "NTE • Crimson Pulse", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/023.webp" },
  { id: "nte-c024-golden-veil", nombre: "NTE • Golden Veil", cover: "https://raw.githubusercontent.com/Susejing-Themes-NTE-Part3/main/024.webp" },
];
const PACK_TITLE = "NTE Parte 3";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    var kids = [];
    if (t.cover) {
      kids.push({ type: "Image", url: t.cover, aspect: "16:9", fit: "cover", key: "cover_" + t.id });
    }
    kids.push({ type: "Row", mainAxisAlignment: "spaceBetween", crossAxisAlignment: "center", children: [
      { type: "Text", text: t.nombre, style: "h3" },
      { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
    ] });
    kids.push({
      type: "ElevatedButton",
      labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
      labelTextEn: on ? "Back to Kino theme" : "Apply theme",
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
    });
    return { type: "Card", key: "t_" + t.id, children: [{ type: "Column", padding: 14, gap: 8, children: kids }] };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    { type: "Text", text: es ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia." : "Tap Apply to use the theme across the app. Also in Settings > Appearance.", style: "body", color: "muted" }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton", icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: PACK_TITLE,
      leading: { type: "IconButton", icon: "close", labelText: es ? "Cerrar" : "Close", onPressed: { close: true } } },
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: children }] }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
