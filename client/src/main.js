import { New } from "./classes/new";

const select = document.querySelector(".styled-select");

fetch("http://localhost:3001/sources")
  .then(response => response.json())
  .then(data => Promise(data))
  .then(data => {
    data.forEach(element => {
      
    });
  })

function Promise(data){
  return new Promise((resolve, reject) => {
    if (data === 0 || data === undefined || data === null){
      let error = new Error();
      error.name = "Error en la Promesa";
      reject(error);
    } else{
      const news = data.map(e => {
      return new New(e.name, e.value);
      })
      resolve(news);
    }
  })
}