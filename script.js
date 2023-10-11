/*
  This is your site JavaScript code - you can add interactivity!
*/

// Print a message in the browser's dev tools console each time the page loads
// Use your menus or right-click / control-click and choose "Inspect" > "Console"
console.log("Hello 🌎");

/* 
Make the "Click me!" button move when the visitor clicks it:
- First add the button to the page by following the steps in the TODO 🚧
*/



function showDataInConsole(data){
  // console.clear();
  console.log(data);
  console.table(data);  
}


function showBubbleChart(originalData){
  
//   const data = [
//     { x: "A", y: 5, r: 10 }, // x: Label for the X-axis, y: Value for the Y-axis, r: Radius of the bubble
//     { x: "B", y: 7, r: 15 },
//     { x: "C", y: 3, r: 8 },
//     { x: "D", y: 10, r: 20 },
//     { x: "E", y: 6, r: 12 },
// ];
  const data = originalData.map(function(element){
    return {x: element.name, y: element.maxDiameter, r:element.maxDiameter*100};
  });
                                
console.log(data);

  const labels = data.map(item => item.x);
  const values = data.map(item => item.y);
  const radii = data.map(item => item.r);
  const Chart = window.Chart;

  
  // const labels=data.map(function(element){
  //   return element.name;
  // });
  // console.log("Bubble Labels:"+labels);
  // const brightnessData=data.map(function(element){
  //   return element.brightness_magnitude;
  // });
    const context = document.querySelector('#asteroidSize');
    const bubbleChart = new Chart(context, {
        type: 'bubble',
        data: {
            labels: labels,
            datasets: [{
                label: 'Bubble Chart',
                data: data,
                backgroundColor: '#F8F87C', // Bubble color
            }]
        },
        options: {
           
            scales: {
                x: {
                   
                  offset: true,
                  
                    type: 'category', // Use categories for X-axis
                    title: {
                        display: true,
                        text: 'Asteroid Name',
                    }
                },
                y: {
                                    offset: true,

                  max:1,
                  
                    title: {
                        display: true,
                        text: 'Max Diameter (miles)',
                    },
                  
                  
                }
            }
        }
  });
  

}



async function mainEvent(){

   
  
  const API_KEY='q2xUGLYmDe9zrDTru4ZEbOng9keQpnoTqCG97WKk';
  const START_DATE='2023-10-10';
  const END_DATE='2023-10-10';
  const apiUrl=`https://api.nasa.gov/neo/rest/v1/feed?start_date=${START_DATE}&end_date=${END_DATE}&api_key=${API_KEY}`;
  const results=await fetch(apiUrl);
  const arrayFromJson=await results.json();
  let nearEarthObjects=arrayFromJson.near_earth_objects[START_DATE];
  let filteredData=[]; 

  
  //object.name, object.absolute_magnitude_h, 
  //object.close_approach_data[0].relative_velocity.miles_per_hour
  //object.close_approach_data[0].close_approach_date_full
  //object.is_potentially_hazardous_asteroid
  //object.is_sentry_object
  //object.estimated_diameter.miles.estimated_diameter_min
  //object.estimated_diameter.miles.estimated_diameter_max
  console.log(nearEarthObjects);

  for(let object of nearEarthObjects){
    filteredData.push(
    {
      name:object.name,
      brightness_magnitude:object.absolute_magnitude_h,
      minDiamater:object.estimated_diameter.miles.estimated_diameter_min,
      maxDiameter:object.estimated_diameter.miles.estimated_diameter_max,
      relativeVelocity: object.close_approach_data[0].relative_velocity.miles_per_hour,
      approachTime: object.close_approach_data[0].close_approach_date_full.split(" ").pop()
      
      
    }
    
    );
  }
  showDataInConsole(filteredData);
  showBubbleChart(filteredData);
  
  
    
}

mainEvent();





// ----- GLITCH STARTER PROJECT HELPER CODE -----

// Open file when the link in the preview is clicked
let goto = (file, line) => {
  window.parent.postMessage(
    { type: "glitch/go-to-line", payload: { filePath: file, line: line } }, "*"
  );
};
// Get the file opening button from its class name
const filer = document.querySelectorAll(".fileopener");
filer.forEach((f) => {
  f.onclick = () => { goto(f.dataset.file, f.dataset.line); };
});
