<!-- Write a 200-300 word reflection discussing your development process, challenges faced, solutions implemented, and potential improvements.
Include this reflection in your GitHub repository. -->

# Reflection
 
## Development process
I built the IP Address Tracker with HTML, CSS and JavaScript. I started with semantic HTML, styled the mobile layout first, then added a desktop layout with a media query. Next I connected two APIs: the ipify Geolocation API for location data and LeafletJS to display it on a map. I added ARIA labels, a live region for results and visible focus styles so the app works with a keyboard and screen reader.
 
## Challenges and solutions
The hardest part was matching the design exactly while keeping it responsive. The results card overlaps the header and the map, and its four sections change from a stacked list on mobile to a row with dividers on desktop. I solved this with absolute positioning, flexbox and media queries, and by comparing my page with the design at different widths.
 
Integrating Leaflet was the second challenge. I had to link its CSS and JavaScript, give the map container a height, and call the library from my script. Errors such as "L is not defined" taught me that script order matters and that variables must be declared before use. I also fixed a 404 by changing an absolute script path to a relative one.
 
## What went well
I felt comfortable using fetch with async/await to request data from ipify and show the IP address, city, region, timezone and ISP, with error handling for invalid input. Deploying to GitHub Pages also went smoothly.
 
