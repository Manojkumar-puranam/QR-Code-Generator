// const fs = require("fs");
// fs.writeFile("message.txt", "Hi welcome to Node" , (err)=>{
//  if(err) throw err;
//  console.log("File is generated");
// })

// fs.readFile("message.txt" , "utf-8", (err, data)=>{
//     if (err) throw err;
//     console.log(data);
// });

// import generateSillyName from "sillyname";
// var randomSillyName = generateSillyName();
// console.log(randomSillyName);

// import {randomSuperhero} from "superheroes";
// var superHeroName = randomSuperhero();
// console.log("I am "+ superHeroName);

// import {randomSuperhero as hero} from "superheroes";
// var superHeroName = hero();
// console.log("I am "+ superHeroName);



import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from "fs";

inquirer
    .prompt([{ message: "Enter your URL:", name: "URL" }])
    .then((answers) => {
        var url = answers.URL;
        var qr_png = qr.image(url);
        qr_png.pipe(fs.createWriteStream('url.png'));

        fs.writeFile("URL.txt", url, (err) =>{
            if(err) throw err;
            console.log("File is Generated");
        })

    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // Something else went wrong
        }
    });