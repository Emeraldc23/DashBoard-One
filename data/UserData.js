import image1 from "./userImage/image_1.jpg";
import image2 from "./userImage/image_2.jpg";
import image3 from "./userImage/image_3.jpg";
import image4 from "./userImage/image_4.jpg";
import image5 from "./userImage/image_5.jpg";
import image6 from "./userImage/image_6.jpg";
import image7 from "./userImage/image_7.jpg";
import image8 from "./userImage/image_8.jpg";
import image9 from "./userImage/image_9.jpg";
import image10 from "./userImage/image_10.jpg";
import image11 from "./userImage/image_11.jpg";
import image12 from "./userImage/image_12.jpg";
import image13 from "./userImage/image_13.jpg";
import image14 from "./userImage/image_14.jpg";
import image15 from "./userImage/image_15.jpg";
import image16 from "./userImage/image_16.jpg";
import image17 from "./userImage/image_17.jpg";
import image18 from "./userImage/image_18.jpg";
import image19 from "./userImage/image_19.jpg";
import image20 from "./userImage/image_20.jpg";

const userData = [
  {
    id: 1,
    userName: "Matthew",
    img: image1,
    email: "maduagwuchukwudi16@gmail.com",
    age: 35,
    status: "active",
  },
  {
    id: 2,
    email: "LannisterCersei@gmail.com",
    age: 42,
    userName: "John",
    img: image2,
    status: "passive",
  },
  {
    id: 3,
    userName: "Uche",
    img: image18,
    email: "LannisterJaime@gmail.com",
    age: 45,
    status: "pending",
  },
  {
    id: 4,
    userName: "kosi",
    img: image20,
    email: "StarkArya@gmail.com",
    age: 16,
    status: "active",
  },
  {
    id: 5,
    userName: "Ikedi",
    img: image17,
    email: "TargaryenDaenerys@gmail.com",
    age: null,
    status: "pending",
  },
  {
    id: 6,
    userName: "Nne",
    img: image19,
    email: "Melisandre@gmail.com",
    age: 150,
    status: "active",
  },
  {
    id: 7,
    userName: "Obum",
    img: image16,
    email: "CliffordFerrara9@gmail.com",
    age: 44,
    status: "passive",
  },
  {
    id: 8,
    userName: "Kanu",
    img: image13,
    email: "FrancesRossini@gmail.comi",
    age: 36,
    status: "active",
  },
  {
    id: 9,
    userName: "Osita",
    img: image15,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "pending",
  },
  {
    id: 10,
    userName: "Kalu",
    img: image14,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "active",
  },
  {
    id: 11,
    userName: "Okwudili",
    img: image12,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "passive",
  },
  {
    id: 12,
    userName: "Ify",
    img: image11,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "passive",
  },
  {
    id: 13,
    userName: "Chidi",
    img: image10,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "active",
  },
  {
    id: 14,
    userName: "Uju",
    img: image9,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "pending",
  },
  {
    id: 15,
    userName: "Goodness",
    img: image8,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "active",
  },
  {
    id: 16,
    userName: "Mary",
    img: image7,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "active",
  },
  {
    id: 17,
    userName: "Philip",
    img: image6,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "passive",
  },
  {
    id: 18,
    userName: "Andrew",
    img: image5,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "pending",
  },
  {
    id: 19,
    userName: "Peter",
    img: image4,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "active",
  },
  {
    id: 20,
    email: "RoxieHavery@gmail.com",
    age: 65,
    status: "active",
    userName: "James",
    img: image3,
  },
];
console.log(
  userData.map((item) => {
    return item.img;
  })
);

export default userData;
