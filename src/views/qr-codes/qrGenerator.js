// import axios from "axios";
// function getQueryParams() {
//   function parse_query_string(query) {
//     var vars = query.split("&");
//     var query_string = {};
//     for (var i = 0; i < vars.length; i++) {
//       var pair = vars[i].split("=");
//       var key = decodeURIComponent(pair[0]);
//       var value = decodeURIComponent(pair[1]);
//       // If first entry with this name
//       if (typeof query_string[key] === "undefined") {
//         query_string[key] = decodeURIComponent(value);
//         // If second entry with this name
//       } else if (typeof query_string[key] === "string") {
//         var arr = [query_string[key], decodeURIComponent(value)];
//         query_string[key] = arr;
//         // If third or later entry with this name
//       } else {
//         query_string[key].push(decodeURIComponent(value));
//       }
//     }
//     return query_string;
//   }

//   return parse_query_string(location.search.replace("?", ""));
// }

// function toDataURL(url, callback) {
//   var xhr = new XMLHttpRequest();
//   xhr.onload = function() {
//     var reader = new FileReader();
//     reader.onloadend = function() {
//       callback(reader.result);
//     };
//     reader.readAsDataURL(xhr.response);
//   };
//   xhr.open("GET", url);
//   xhr.responseType = "blob";
//   xhr.send();
// }

// async function getBase64(imageURL) {
//   try {
//     const json = await (
//       await fetch(
//         `${window.environment.apiUrl}/get-image?image_url=http:${imageURL}`
//       )
//     ).json();

//     return "data:image/png;base64," + json["base64"];
//   } catch (err) {
//     return "";
//   }
// }

// function getPageContainer() {
//   let container = document.createElement("div");

//   container.classList.add("x-page");

//   container.style.display = "flex";
//   container.style.overflow = "hidden";
//   container.style.height = "786.5px";
//   container.style.flexWrap = "wrap";

//   return container;
// }

// async function generate(
//   restaurant_name,
//   restaurant_slug,
//   table_count,
//   table,
//   div_content
// ) {
//   document.getElementById("download-pdf").setAttribute("disabled", true);
//   document.getElementById("Print").setAttribute("disabled", true);
//   const perpage = Number(location.search.split("perpage=")[1]);
//   if (table_count) {
//     let container = getPageContainer();
//     for (let i = 1; i <= table_count; i++) {
//       let new_div = div_content.cloneNode(true);

//       const options = {
//         method: "POST",
//         url: "https://qrcode-monkey.p.rapidapi.com/qr/custom",
//         headers: {
//           "x-rapidapi-key":
//             "4efcedaf3emsh04496ecd3a7e43fp1f07b1jsn465e38af5412",
//           "x-rapidapi-host": "qrcode-monkey.p.rapidapi.com"
//         },
//         data: {
//           data:
//             process.env.VUE_APP_API_URL + "/" + restaurant_slug + "?table=" + i,
//           config: {
//             body: "square",
//             eye: "frame3",
//             eyeBall: "ball3",
//             erf1: ["fv"],
//             erf2: ["fv", "fh"],
//             erf3: [],
//             brf1: ["fv"],
//             brf2: ["fv", "fh"],
//             brf3: [],
//             bodyColor: "#000000",
//             bgColor: "#F9FAFC",
//             eye1Color: "#E45FOC",
//             eye2Color: "#E45FOC",
//             eye3Color: "#E45FOC",
//             eyeBall1Color: "#E45FOC",
//             eyeBall2Color: "#E45FOC",
//             eyeBall3Color: "#E45FOC",
//             gradientColor1: "#000000",
//             gradientOnEyes: false,
//             logo: process.env.VUE_APP_API_URL + "/public/branding/icon.svg"
//           },
//           size: 1000,
//           download: true,
//           file: "png"
//         }
//       };
//       try {
//         const response = await axios.request(options);

//         let img = document.createElement("IMG");

//         const dataURL = await getBase64(response.data.imageUrl);

//         img.setAttribute("src", dataURL);
//         img.setAttribute("width", "80%");
//         new_div.style.display = "block";
//         new_div.querySelector(
//           ".qr-restaurant-name"
//         ).innerHTML = restaurant_name;
//         new_div.querySelector(".table-number").innerHTML = i;
//         new_div.querySelector(".qr-img").appendChild(img);

//         container.appendChild(new_div);
//         if (i % perpage == 0 || i == table_count) {
//           console.log(perpage, i, table_count);
//           document.getElementById("generated-qrs").appendChild(container);

//           // const breakDiv = document.createElement('div');
//           // breakDiv.classList.add('html2pdf__page-break')

//           // document.getElementById('generated-qrs').appendChild(breakDiv)

//           container = getPageContainer();
//         }
//       } catch (error) {
//         console.error(error);
//       }
//     }
//   } else if (table) {
//     let new_div = div_content.cloneNode(true);
//     const options = {
//       method: "POST",
//       url: "https://qrcode-monkey.p.rapidapi.com/qr/custom",
//       headers: {
//         "x-rapidapi-key": "4efcedaf3emsh04496ecd3a7e43fp1f07b1jsn465e38af5412",
//         "x-rapidapi-host": "qrcode-monkey.p.rapidapi.com"
//       },
//       data: {
//         data:
//           process.env.VUE_APP_API_URL +
//           "/" +
//           restaurant_slug +
//           "?table=" +
//           table,
//         config: {
//           body: "square",
//           eye: "frame3",
//           eyeBall: "ball3",
//           erf1: ["fv"],
//           erf2: ["fv", "fh"],
//           erf3: [],
//           brf1: ["fv"],
//           brf2: ["fv", "fh"],
//           brf3: [],
//           bodyColor: "#000000",
//           bgColor: "#F9FAFC",
//           eye1Color: "#E45FOC",
//           eye2Color: "#E45FOC",
//           eye3Color: "#E45FOC",
//           eyeBall1Color: "#E45FOC",
//           eyeBall2Color: "#E45FOC",
//           eyeBall3Color: "#E45FOC",
//           gradientColor1: "#000000",
//           gradientOnEyes: false,
//           logo: process.env.VUE_APP_API_URL + "/public/branding/icon.svg"
//         },
//         size: 1000,
//         download: true,
//         file: "png"
//       }
//     };

//     try {
//       const response = await axios.request(options);

//       let img = document.createElement("IMG");

//       const dataURL = await getBase64(response.data.imageUrl);

//       img.setAttribute("src", dataURL);
//       img.setAttribute("width", "100%");
//       new_div.style.display = "block";
//       new_div.querySelector(".qr-restaurant-name").innerHTML = restaurant_name;
//       new_div.querySelector(".table-number").innerHTML = table;
//       new_div.querySelector(".qr-img").appendChild(img);
//       document.getElementById("generated-qrs").appendChild(new_div);
//     } catch (error) {
//       console.error(error);
//     }
//   } else {
//     let new_div = div_content.cloneNode(true);
//     const options = {
//       method: "POST",
//       url: "https://qrcode-monkey.p.rapidapi.com/qr/custom",
//       headers: {
//         "x-rapidapi-key": "4efcedaf3emsh04496ecd3a7e43fp1f07b1jsn465e38af5412",
//         "x-rapidapi-host": "qrcode-monkey.p.rapidapi.com"
//       },
//       data: {
//         data:
//           process.env.VUE_APP_API_URL + "/" + restaurant_slug + "?type=pickup",
//         config: {
//           body: "square",
//           eye: "frame3",
//           eyeBall: "ball3",
//           erf1: ["fv"],
//           erf2: ["fv", "fh"],
//           erf3: [],
//           brf1: ["fv"],
//           brf2: ["fv", "fh"],
//           brf3: [],
//           bodyColor: "#000000",
//           bgColor: "#F9FAFC",
//           eye1Color: "#E45FOC",
//           eye2Color: "#E45FOC",
//           eye3Color: "#E45FOC",
//           eyeBall1Color: "#E45FOC",
//           eyeBall2Color: "#E45FOC",
//           eyeBall3Color: "#E45FOC",
//           gradientColor1: "#000000",
//           gradientOnEyes: false,
//           logo: process.env.VUE_APP_API_URL + "/public/branding/icon.svg"
//         },
//         size: 1000,
//         download: true,
//         file: "png"
//       }
//     };

//     try {
//       const response = await axios.request(options);

//       let img = document.createElement("IMG");

//       const dataURL = await getBase64(response.data.imageUrl);

//       img.setAttribute("src", dataURL);
//       img.setAttribute("width", "100%");
//       new_div.style.display = "block";
//       new_div.querySelector(".qr-restaurant-name").innerHTML = restaurant_name;
//       new_div.querySelector(".qr-table-number").style.display = "none";
//       new_div.querySelector(".qr-img").appendChild(img);
//       document.getElementById("generated-qrs").appendChild(new_div);
//     } catch (error) {
//       console.error(error);
//     }
//   }
//   document.getElementById("download-pdf").removeAttribute("disabled");
//   document.getElementById("Print").removeAttribute("disabled");
// }

window.addEventListener("load", async () => {
  // document.querySelector("#generated-qrs").innerHTML = "";
  // const params = getQueryParams();
  // let div_content = document.getElementsByClassName("menu")[0];
  // if (params.name < 0 || params.count == 0 || params.table == 0) return;
  // document.querySelector(".download-or-print").style.display = "block";
  // generate(params.name, params.slug, params.count, params.table, div_content);
});

function generatePDF(print = false, callback) {
  console.log("jsbjhbh", print, callback);
  //   const element = document.getElementById("generated-qrs");
  //   var opt = {
  //     margin: 1,
  //     filename: "qr_code.pdf",
  //     jsPDF: { unit: "mm", format: "A4", orientation: "L" }
  //   };
  //   print
  //     ? html2pdf()
  //         .set(opt)
  //         .from(element)
  //         .outputPdf()
  //         .then(function(pdf) {
  //           callback(btoa(pdf));
  //         })
  //     : html2pdf()
  //         .set(opt)
  //         .from(element)
  //         .toPdf()
  //         .get("pdf")
  //         .then(function(pdf) {})
  //         .save();
}

function printHtml() {
  generatePDF("without-save", pdf => {
    console.log(pdf);
    // printJS({ printable: pdf, type: "pdf", base64: true });
  });
}
export { printHtml, generatePDF };
