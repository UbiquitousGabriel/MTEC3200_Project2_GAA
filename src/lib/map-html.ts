import { Colors } from '@/constants/theme';

/**
 * The live map, as a small web page that runs inside the app
 * (a WebView on phones, an iframe on the web).
 *
 * It uses free, open-source pieces only:
 *   - Leaflet (leafletjs.com) draws the map and pins
 *   - OpenStreetMap (openstreetmap.org) provides the streets
 * No API key or account is needed.
 *
 * The app talks to the page with messages:
 *   app → map:  { type: 'pins', pins: MapPin[], you: {lat, lng} | null, center: {lat, lng} }
 *   map → app:  { type: 'select', id }   when a pin is tapped
 *               { type: 'ready' }        when the map has loaded
 */

export type MapPin = { id: string; lat: number; lng: number; mine: boolean; selected: boolean; label: string };
export type MapUpdate = { type: 'pins'; pins: MapPin[]; you: { lat: number; lng: number } | null; center: { lat: number; lng: number } };

export const mapHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<style>
  html, body, #map { margin: 0; height: 100%; background: ${Colors.map}; }
  .leaflet-control-attribution { font: 10px sans-serif; }
  .leaflet-top { top: 86px; }
  /* Heart pin in the HereToHelp sticker style: a teardrop with a navy outline. */
  .pin { position: relative; border: 3px solid ${Colors.navy}; border-radius: 50% 50% 50% 4px;
         transform: rotate(-45deg); display: flex; align-items: center; justify-content: center;
         box-shadow: 0 3px 0 ${Colors.navy}; box-sizing: border-box; }
  .pin span { transform: rotate(45deg); color: #fff; line-height: 1; }
  .you { width: 18px; height: 18px; border-radius: 50%; background: ${Colors.teal}; border: 3px solid #fff;
         box-shadow: 0 0 0 10px rgba(11,143,131,0.22); box-sizing: border-box; }
</style>
</head>
<body>
<div id="map"></div>
<script>
  // Send a message back to the app (phone or web).
  function tell(msg) {
    var text = JSON.stringify(msg);
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(text);
    else if (window.parent !== window) window.parent.postMessage(text, '*');
  }

  var map = L.map('map', { zoomControl: false, attributionControl: false }).setView([40.6872, -73.9418], 14);
  // Credit OpenStreetMap where it stays visible: top right, just under the app's header.
  L.control.attribution({ position: 'topright', prefix: '<a href="https://leafletjs.com">Leaflet</a>' }).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  var layer = L.layerGroup().addTo(map);
  var centered = false;

  function pinIcon(p) {
    var size = p.selected ? 48 : 36;
    var color = p.mine ? '${Colors.teal}' : '${Colors.ember}';
    return L.divIcon({
      className: '',
      html: '<div class="pin" style="width:' + size + 'px;height:' + size + 'px;background:' + color + '"><span style="font-size:' + Math.round(size * 0.45) + 'px">&#9829;</span></div>',
      iconSize: [size, size],
      iconAnchor: [size / 2, size * 1.15]  // the tip of the teardrop sits on the spot
    });
  }

  // Redraw every pin each time the app sends new data.
  function show(update) {
    layer.clearLayers();
    update.pins.forEach(function (p) {
      L.marker([p.lat, p.lng], { icon: pinIcon(p), title: p.label, alt: p.label, zIndexOffset: p.selected ? 1000 : 0 })
        .on('click', function () { tell({ type: 'select', id: p.id }); })
        .addTo(layer);
    });
    if (update.you) {
      L.marker([update.you.lat, update.you.lng], { icon: L.divIcon({ className: '', html: '<div class="you"></div>', iconSize: [18, 18] }), interactive: false, title: 'You are here' }).addTo(layer);
    }
    // The first time, frame the neighborhood: you plus the nearby pins.
    if (!centered) {
      var points = update.pins.map(function (p) { return [p.lat, p.lng]; });
      // Include you only if you're close by (about 5 km), so the map doesn't zoom out to the whole city.
      var near = update.you && (points.length === 0 || points.some(function (pt) { return Math.abs(pt[0] - update.you.lat) < 0.05 && Math.abs(pt[1] - update.you.lng) < 0.06; }));
      if (near) points.push([update.you.lat, update.you.lng]);
      // Extra room at the top and bottom keeps pins clear of the header and the request card.
      if (points.length > 1) map.fitBounds(points, { paddingTopLeft: [40, 120], paddingBottomRight: [40, 380], maxZoom: 16 });
      else map.setView([update.center.lat, update.center.lng], 15);
      centered = true;
    }
  }

  function onMessage(e) {
    try { var msg = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; if (msg && msg.type === 'pins') show(msg); } catch (err) {}
  }
  window.addEventListener('message', onMessage);
  document.addEventListener('message', onMessage); // Android WebView
  window.showPins = show;                          // phones call this directly
  tell({ type: 'ready' });
</script>
</body>
</html>`;
