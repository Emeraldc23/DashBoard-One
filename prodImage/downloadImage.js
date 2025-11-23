import fs from "fs";
import https from "https";

// Create folder once
const folder = "./allProductImages";
fs.mkdirSync(folder, { recursive: true });

const downloadImage = (url, filepath) => {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      const file = fs.createWriteStream(filepath);
      res.pipe(file);
      file.on("finish", () => file.close(resolve));
    });
  });
};

const downloadAllImages = async () => {
  const res = await fetch("https://dummyjson.com/products?limit=100");
  const data = await res.json();

  let count = 1;

  for (const product of data.products) {
    for (const img of product.images) {
      const ext = img.endsWith(".png") ? "png" : "jpg";
      const filePath = `${folder}/image_${count}.${ext}`;

      console.log(`Downloading ${filePath} ...`);
      await downloadImage(img, filePath);

      count++;
    }
  }

  console.log("All images downloaded into ./allProductImages/");
};

downloadAllImages();

/* https://randomuser.me/api/?results=10
https://fakestoreapi.com/products
*/
