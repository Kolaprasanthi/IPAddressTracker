import {LeafletMap, TileLayer} from 'leaflet';

const map = L.map("map").setView([20, 0], 2);  
new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const apiKey = "at_Yvnyheg9ERkXyXDBUzqO5xR3AAlUk"; // your ipify key goes here


// const map = new LeafletMap('map').setView([51.505, -0.09], 13);
//const map = L.map("map").setView([20, 0], 2);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap"
}).addTo(map)

let marker = null; 


const form = document.getElementById("form");
const input = document.getElementById("search");
const errorText = document.getElementById("error");


async function getLocation(search) {
  let url = "https://geo.ipify.org/api/v2/country,city?apiKey=" + apiKey;

  if (search !== "") {
    
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(search) || search.includes(":")) {
      url = url + "&ipAddress=" + search; 
    } else {
      url = url + "&domain=" + search;     
    }
  }


  try {
    errorText.textContent = "";                 
    const response = await fetch(url);         
    if (!response.ok) {                          
      throw new Error("Could not find that IP address or domain.");
    }
    const data = await response.json();         

    // Put the data on the page (textContent is safe: it never runs HTML)
    document.getElementById("ip").textContent = data.ip;
    document.getElementById("location").textContent = data.location.country + ", " + data.location.region;
    document.getElementById("timezone").textContent = "UTC " + data.location.timezone;
    document.getElementById("isp").textContent = data.isp;

   
    const position = [data.location.lat, data.location.lng];
    map.setView(position, 13);

   
    if (marker === null) {
      marker = L.marker(position).addTo(map);
    } else {
      marker.setLatLng(position);
    }
  } catch (error) {
    errorText.textContent = error.message; 
  }
}


form.addEventListener("submit", function (event) {
  event.preventDefault();              
  getLocation(input.value.trim());     
});


getLocation("");