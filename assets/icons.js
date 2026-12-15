/* Icone dei prodotti del menu, viewBox 0 0 48 48. Colori dalla palette Radar (variabili CSS); contorno dal contenitore. */
(function () {
  var F = function (c) { return 'style="fill:var(--' + c + ')"'; };
  var N = 'fill="none"';
  var S = function (c, w) { return 'fill="none" style="stroke:var(--' + c + ');' + (w ? 'stroke-width:' + w + ';' : '') + '"'; };
  window.RADAR_ICONS = {
    "Prosciutto crudo":
      '<path d="M8 24c0-9 8-15 19-15 9 0 14 6 13 13-1 6-5 9-9 12l-1 3h-8l-1-3c-5-3-13-4-13-10z" ' + F("red-4") + '/>' +
      '<path d="M11 19c5-5 17-7 25-1" ' + S("red-5", 2.4) + '/>' +
      '<path d="M22 37l-1 5m9-5l1 5" ' + N + '/>' +
      '<circle cx="20" cy="43.5" r="2.5" ' + F("grey-5") + '/><circle cx="32" cy="43.5" r="2.5" ' + F("grey-5") + '/>',
    "Prosciutto cotto":
      '<rect x="5" y="11" width="38" height="26" rx="12" ' + F("grey-5") + '/>' +
      '<rect x="10" y="16" width="28" height="16" rx="8" ' + F("red-4") + '/>' +
      '<path d="M16 22c3 2 6 0 9 2m-3-5c3 1 6 0 9 2" ' + S("red-5", 1.6) + '/>',
    "Stracchino o crescenza":
      '<path d="M6 21l8-7h28l-8 7z" ' + F("grey-5") + '/>' +
      '<path d="M6 21h28v18H6z" ' + F("blue-5") + '/>' +
      '<path d="M34 21l8-7v18l-8 7z" ' + F("blue-4") + '/>' +
      '<circle cx="14" cy="30" r="1.6" ' + F("blue-3") + '/><circle cx="25" cy="27" r="1.3" ' + F("blue-3") + '/><circle cx="22" cy="34" r="1.1" ' + F("blue-3") + '/>',
    "Parmigiano Reggiano":
      '<path d="M5 36V28l38-10v18z" ' + F("grey-5") + '/>' +
      '<path d="M5 28l38-10v5L5 33z" ' + F("grey-3") + '/>' +
      '<circle cx="15" cy="34" r="1.6" ' + F("grey-3") + '/><circle cx="26" cy="31" r="1.9" ' + F("grey-3") + '/><circle cx="36" cy="30" r="1.5" ' + F("grey-3") + '/>',
    "Carote":
      '<path d="M15 16c0-2 1.5-3 3-3h12c1.500 0 3 1 3 3L26 43c-.8 2-3.200 2-4 0z" ' + F("red-4") + '/>' +
      '<path d="M18 22h5m-3 7h6m-4 7h3" ' + S("red-2", 1.8) + '/>' +
      '<path d="M24 13c-1-4-3-7-6-9m6 9c0-4 0-8 1-10m-1 10c2-3 5-6 9-7" ' + S("grey-2", 2.4) + '/>',
    "Cipolle":
      '<path d="M24 7c-3 6-14 10-14 22 0 8 6 13 14 13s14-5 14-13C38 17 27 13 24 7z" ' + F("red-5") + '/>' +
      '<path d="M24 11c-4 8-6 14-6 31m6-31c0 11 0 21 0 31m0-31c4 8 6 14 6 31" ' + S("red-4", 1.8) + '/>' +
      '<path d="M24 7c0-3 1-5 3-6m-3 6c-1-2-3-3-5-3" ' + S("grey-3", 2.4) + '/>' +
      '<path d="M20 42l-1 4m5-4v4m4-4l1 4" ' + S("grey-3", 1.8) + '/>',
    "Pollo (petto)":
      '<path d="M10 25c-5-3-6-9-3-14 4 1 8 4 9 9z" ' + F("grey-3") + '/>' +
      '<path d="M9 27c0-8 7-13 15-13 8 0 12 4 12 10 0 8-7 14-15 14-8 0-12-4-12-11z" ' + F("red-5") + '/>' +
      '<path d="M16 28c3 4 9 4 12 0" ' + N + '/>' +
      '<circle cx="35" cy="15" r="5.5" ' + F("red-5") + '/>' +
      '<path d="M31 11c0-4 3-5 4-3 1-2 4-1 3 3z" ' + F("red-3") + '/>' +
      '<path d="M40 14l5 2-5 2z" ' + F("blue-3") + '/>' +
      '<circle cx="36" cy="14" r="1" style="fill:var(--ink)"/>' +
      '<path d="M20 39v6m7-6v6m-9 0h4m3 0h4" ' + N + '/>',
    "Pasta di semola":
      '<path d="M5 27h38c0 10-8 17-19 17S5 37 5 27z" ' + F("blue-5") + '/>' +
      '<path d="M9 27c1-10 7-15 15-15s14 5 15 15z" ' + F("red-5") + '/>' +
      '<path d="M14 25c2-5 6-8 10-8m-8 8c1-3 4-6 8-6m6 6c0-4-3-7-7-8m7 8c0-3-2-5-4-6" ' + N + '/>',
    "Carne bovina, primo taglio":
      '<path d="M8 25c0-9 8-14 17-13 10 1 15 8 13 16-2 8-11 11-19 9-7-2-11-5-11-12z" ' + F("red-4") + '/>' +
      '<path d="M13 25c0-6 6-9 12-8 7 1 10 5 9 11" ' + S("red-5", 2.4) + '/>' +
      '<circle cx="26" cy="27" r="4.5" ' + F("grey-5") + '/>' +
      '<path d="M16 31c2 1 4 1 6 0" ' + S("red-5", 1.6) + '/>',
    "Carne suina con osso":
      '<path d="M9 22c0-7 6-11 14-10 9 1 15 6 14 14-1 8-9 12-17 10-7-2-11-6-11-14z" ' + F("red-5") + '/>' +
      '<path d="M14 22c0-4 4-6 9-5" ' + S("grey-5", 2.4) + '/>' +
      '<path d="M31 31l8 8" ' + S("grey-5", 3.2) + '/>' +
      '<circle cx="40.5" cy="39.5" r="3" ' + F("grey-5") + '/><circle cx="43" cy="36" r="2.5" ' + F("grey-5") + '/>',
    "Passata di pomodoro":
      '<rect x="14" y="5" width="20" height="6" rx="2" ' + F("grey-4") + '/>' +
      '<path d="M12 11h24v28c0 3-2 5-5 5H17c-3 0-5-2-5-5z" ' + F("red-3") + '/>' +
      '<rect x="12" y="21" width="24" height="14" ' + F("tip-bg") + '/>' +
      '<circle cx="24" cy="28" r="4" ' + F("red-3") + '/>' +
      '<path d="M22 24l2-2 2 2" ' + S("grey-3", 1.4) + '/>',
    "Patate":
      '<path d="M5 30c-1-9 6-14 14-13 9-1 15 5 13 13-2 8-10 12-17 10-6-2-9-5-10-10z" ' + F("grey-4") + '/>' +
      '<path d="M25 20c3-5 10-6 14-2 4 4 3 11-2 14-4 2-9 1-12-3z" ' + F("grey-5") + '/>' +
      '<circle cx="13" cy="27" r="1.2" style="fill:var(--ink)"/><circle cx="20" cy="33" r="1.2" style="fill:var(--ink)"/><circle cx="33" cy="25" r="1.2" style="fill:var(--ink)"/>',
    "Mele Golden":
      '<path d="M24 15c-7-5-17-1-16 11 1 10 8 18 16 15 8 3 15-5 16-15 1-12-9-16-16-11z" ' + F("red-3") + '/>' +
      '<path d="M24 15c0-4 1-7 4-9" ' + N + '/>' +
      '<path d="M27 10c3-4 8-4 10-2-2 4-7 5-10 2z" ' + F("grey-3") + '/>' +
      '<path d="M14 24c1-3 3-4 5-4" ' + S("red-5", 2) + '/>',
    "Pane fresco":
      '<path d="M4 31c0-10 9-17 20-17s20 7 20 17c0 5-3 7-7 7H11c-4 0-7-2-7-7z" ' + F("grey-4") + '/>' +
      '<path d="M14 23l5 9m4-12l5 10m4-8l4 7" ' + S("grey-5", 3) + '/>',
    "Panettone industriale":
      '<path d="M10 24c0-9 5-16 14-16s14 7 14 16z" ' + F("grey-5") + '/>' +
      '<path d="M9 24h30l-2 17H11z" ' + F("red-3") + '/>' +
      '<path d="M9 30h30" ' + S("tip-bg", 2) + '/>' +
      '<path d="M18 9l6 7 6-7z" ' + F("blue-3") + '/><circle cx="24" cy="16" r="2.4" ' + F("blue-3") + '/>' +
      '<path d="M14 15c2-3 4-5 6-6" ' + S("tip-bg", 1.8) + '/>',
    "Panettone artigianale":
      '<path d="M10 22c0-9 5-16 14-16s14 7 14 16z" ' + F("red-5") + '/>' +
      '<circle cx="18" cy="15" r="1.6" ' + F("red-3") + '/><circle cx="27" cy="12" r="1.6" ' + F("blue-3") + '/><circle cx="31" cy="18" r="1.6" ' + F("red-3") + '/><circle cx="22" cy="19" r="1.4" ' + F("blue-3") + '/>' +
      '<path d="M9 22h30l-2 19H11z" ' + F("blue-3") + '/>' +
      '<path d="M17 23l-1 17m8-17v17m8-17l1 17" ' + S("blue-5", 2) + '/>',
    "Spumante":
      '<rect x="21" y="2.5" width="6" height="4" rx="1" ' + F("grey-4") + '/>' +
      '<path d="M21 6.5h6v9l4 8v21H17V23.5l4-8z" ' + F("blue-2") + '/>' +
      '<path d="M21 6.5h6v9h-6z" ' + F("grey-3") + '/>' +
      '<rect x="17" y="30" width="14" height="10" ' + F("blue-5") + '/>' +
      '<path d="M22 35h4" ' + S("blue-3", 1.6) + '/>',
    "Vino da tavola":
      '<path d="M12 6h24c0 11-4 19-12 19S12 17 12 6z" ' + F("grey-5") + '/>' +
      '<path d="M13 14h22c-1 7-4 11-11 11s-10-4-11-11z" ' + F("red-3") + '/>' +
      '<path d="M24 25v15m-9 0h18" ' + N + '/>' +
      '<path d="M16 9v3" ' + S("tip-bg", 1.8) + '/>',
    "Acqua minerale":
      '<rect x="20" y="3" width="8" height="5" rx="1.5" ' + F("blue-3") + '/>' +
      '<path d="M19 8h10l5 9v24c0 2-2 4-4 4H18c-2 0-4-2-4-4V17z" ' + F("blue-5") + '/>' +
      '<path d="M14 28c3-3 6 3 10 0s7 3 10 0" ' + S("blue-3", 2) + '/>',
    "Gas per cucinare":
      '<path d="M24 4c6 7 10 12 7 19-1 3-4 5-7 5s-6-2-7-5c-2-5 0-8 3-11 0 3 2 4 4 3-1-4-1-7 0-11z" ' + F("red-3") + '/>' +
      '<path d="M24 16c3 4 5 6 3 9-1 1-2 2-3 2s-2-1-3-2c-1-3 1-5 3-9z" ' + F("red-5") + '/>' +
      '<rect x="8" y="32" width="32" height="9" rx="2" ' + F("grey-5") + '/>' +
      '<path d="M14 36.5h4m5 0h4m5 0h4" ' + N + '/>'
  };
})();
