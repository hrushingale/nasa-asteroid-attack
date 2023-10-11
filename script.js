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
  console.log("Weapons array list:");
  console.log(data);
  console.log("Weapons table:");
  console.table(data);  
}


function showChart(labels,data){
  const Chart = window.Chart;

    const context = document.querySelector('#data');
    new Chart(context, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
         backgroundColor: [
          "#f38b4a",
          // "#56d798",
          // "#ff8397",
          // "#6970d5" 
        ],
        label: 'Fire Rate',
        data: data,
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max:20,
        }
      }
    }
  });
  

}



async function mainEvent(){

   
  let filterData=[];
  const API_KEY='q2xUGLYmDe9zrDTru4ZEbOng9keQpnoTqCG97WKk';
  const START_DATE='2023-10-10';
  const END_DATE='2023-10-10';
  const apiUrl=`https://api.nasa.gov/neo/rest/v1/feed?start_date=${START_DATE}&end_date=${END_DATE}&api_key=${API_KEY}`;
  const results=await fetch(apiUrl);
  const arrayFromJson=await results.json();
  
  console.log();
  
  // for(let object of nearEarthObjects){
  //   console.log(object);
  // }
  
  
    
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
