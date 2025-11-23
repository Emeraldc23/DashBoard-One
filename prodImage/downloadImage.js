import fs from "fs";
import https from "https";

const downloadImage = (url, filepath) => {
  const file = fs.createWriteStream(filepath);
  https.get(url, (response) => {
    response.pipe(file);
  });
};

const downloadAll = async () => {
  const res = await fetch("https://randomuser.me/api/?results=20");
  const data = await res.json();

  data.results.forEach((p, index) => {
    const imageUrl = p.picture.medium;
    const filename = `image_${index + 1}.jpg`;

    downloadImage(imageUrl, `./userImage/${filename}`);
  });

  console.log("All images downloaded!");
};

downloadAll();
/* https://randomuser.me/api/?results=10
https://fakestoreapi.com/products
*/
