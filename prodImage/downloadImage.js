import fs from "fs";
import https from "https";

const downloadImage = (url, filepath) => {
  const file = fs.createWriteStream(filepath);
  https.get(url, (response) => {
    response.pipe(file);
  });
};

const downloadAll = async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  products.forEach((p) => {
    const imageUrl = p.image;
    const filename = `image_${p.id}.jpg`;

    downloadImage(imageUrl, `./images/${filename}`);
  });

  console.log("All images downloaded!");
};

downloadAll();
