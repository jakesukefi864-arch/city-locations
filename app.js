let map = L.map('map').setView([51.505, -0.09], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let marker;


    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(success)
    }else{
        document.getElementById("output").innerHTML = "Browser doesn't support geolocation"
    }


function success(pos){
    let lat = pos.coords.latitude
    let lng = pos.coords.longitude
    displayMap(lat, lng)
}

function displayMap(lat, lng){
   map.setView([lat, lng], 12)

   if (marker) map.removeLayer(marker);

 marker = L.marker([lat, lng], 12).addTo(map);

 document.querySelector("#output").innerHTML = `Location: (lat, long): (${lat}, ${lng})`
}

function searchCity(){
    let city = document.getElementById("city").value;

    if (city === "") {
        alert(" enter a city name")
        return;
    }


    
      // Use OpenStreetMap Nominatim API
      let url = "https://nominatim.openstreetmap.org/search?format=json&q=" + city;

        fetch(url)
            .then(res=> res.json())
            .then(data => {
              if (data.length > 0) {
                alert("City not found")
              }else{
                let lat = data[0].lat
                let lng = data[0].lon
                console.log("Lat: " + lat + ", Long: " + lng)
              }
            })
            .catch(err => {
                console.log("Error: ", err)
            })
        }

