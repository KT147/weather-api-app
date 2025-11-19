// Algne asukoht
const map = L.map("map").setView([58.24, 22.48], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
}).addTo(map);

let marker; // marker muutuja

// Kaardil klikk
map.on("click", function (e) {
  const lat = e.latlng.lat.toFixed(2);
  const lon = e.latlng.lng.toFixed(2);

  document.getElementById(
    "coords"
  ).innerText = `Koordinaadid: ${lat}, ${lon}`;
  //Muudab teksti vastavalt klikitule

  if (!marker) {
    marker = L.marker([lat, lon], { draggable: true }).addTo(map);

    // Kui marker dragitud, uuendame koordinaate ja teksti
    marker.on("dragend", function () {
      const pos = marker.getLatLng();
      document.getElementById(
        "coords"
      ).innerText = `Koordinaadid:: ${pos.lat.toFixed(
        2
      )}, ${pos.lng.toFixed(2)}`;
      sendCoords(pos);
    });
  } else {
    marker.setLatLng([lat, lon]);
  }

  // saadab POST requesti
  sendCoords(e.latlng);
});

function sendCoords(latlng) {
  fetch("/api/send-coords", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ latitude: latlng.lat, longitude: latlng.lng }),
  }) // Saadab lat ja long'i.
    .then((res) => res.json())
    .then((data) => {
      console.log("API vastus frontendis:", data);
      if (data.weather) {
        document.getElementById(
          "current-temp"
        ).innerText = `Temperatuur hetkel: ${data.weather.temperature}°C`;
      }
    })
    .catch((err) => console.error("POST error:", err));
}