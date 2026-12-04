await window.AnnadanReady;
import L from 'https://esm.sh/leaflet@1.9.4';

const locationButton = document.querySelector('#location-button');
const locationStatus = document.querySelector('#location-status');
const mapElement = document.querySelector('#nearby-map');
const mapNote = document.querySelector('#map-attribution-note');
let nearbyMap = null;
let userMarker = null;
let accuracyCircle = null;

function locate(options) {
  return new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject, options));
}

function explainLocationError(error) {
  if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    return 'Phone GPS requires HTTPS. Open https://annadan-sepia.vercel.app on your phone, allow Location permission, and tap again.';
  }
  if (error?.code === 1) return 'Location permission was denied. In your phone browser settings, allow Location for Annadan, then reload and try again.';
  if (error?.code === 2) return 'Your phone could not determine its location. Turn on Location/GPS and Wi-Fi, then try again.';
  if (error?.code === 3) return 'Getting your location took too long. Keep GPS enabled and tap Use my current location again.';
  return 'Location could not be detected. Check your browser permission and phone Location settings, then retry.';
}

function showLocationOnMap(position) {
  const { latitude, longitude, accuracy } = position.coords;
  const point = [latitude, longitude];
  mapElement.hidden = false;
  mapNote.hidden = false;

  if (!nearbyMap) {
    nearbyMap = L.map(mapElement, { scrollWheelZoom: false }).setView(point, 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(nearbyMap);
  } else {
    nearbyMap.setView(point, 15);
  }

  if (userMarker) userMarker.remove();
  if (accuracyCircle) accuracyCircle.remove();
  userMarker = L.marker(point).addTo(nearbyMap).bindPopup('<strong>Your current location</strong><br>Only visible in this browser session.').openPopup();
  accuracyCircle = L.circle(point, {
    radius: Math.max(accuracy || 50, 25),
    color: '#176b45',
    fillColor: '#55a875',
    fillOpacity: 0.12,
    weight: 2
  }).addTo(nearbyMap);

  // Leaflet needs a size refresh after a hidden map becomes visible.
  window.setTimeout(() => nearbyMap?.invalidateSize(), 180);
  locationStatus.textContent = `Map centered on your phone (${latitude.toFixed(5)}, ${longitude.toFixed(5)}). Location accuracy: about ${Math.round(accuracy || 0)} m.`;
}

locationButton?.addEventListener('click', async () => {
  if (!navigator.geolocation) {
    locationStatus.textContent = 'This browser does not support GPS location. Try a current version of Chrome or Safari.';
    return;
  }
  if (!window.isSecureContext && !['localhost', '127.0.0.1'].includes(location.hostname)) {
    locationStatus.textContent = explainLocationError();
    return;
  }

  locationButton.disabled = true;
  locationButton.textContent = 'Finding your location…';
  locationStatus.textContent = 'Requesting location permission. Keep your phone GPS enabled…';
  try {
    let position;
    try {
      position = await locate({ enableHighAccuracy: true, timeout: 18000, maximumAge: 30000 });
    } catch (firstError) {
      if (firstError?.code === 1) throw firstError;
      // Some phones take too long to acquire a GPS fix. Retry with network positioning.
      locationStatus.textContent = 'GPS is taking longer than usual. Trying your phone’s network location…';
      position = await locate({ enableHighAccuracy: false, timeout: 25000, maximumAge: 120000 });
    }
    showLocationOnMap(position);
  } catch (error) {
    console.warn('Annadan location lookup failed:', error);
    locationStatus.textContent = explainLocationError(error);
  } finally {
    locationButton.disabled = false;
    locationButton.textContent = 'Use my current location';
  }
});

document.querySelector('#tracking-button')?.addEventListener('click', () => {
  const requestId = document.querySelector('#tracking-id').value.trim();
  const status = document.querySelector('#tracking-status');
  const preview = document.querySelector('#tracking-preview');
  if (!requestId) { preview.hidden = true; status.textContent = 'Enter a request ID.'; return; }
  document.querySelector('#tracking-request-label').textContent = requestId;
  preview.hidden = false;
  status.textContent = 'This is a sample journey only; live volunteer GPS tracking is not connected.';
});
document.querySelector('#tracking-id')?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') { event.preventDefault(); document.querySelector('#tracking-button').click(); }
});
