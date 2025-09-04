// Stack Icons
import htmlIcon from "@icons/html.svg";
import cssIcon from "@icons/css.svg";
import jsIcon from "@icons/js.svg";
import phpIcon from "@icons/php.svg";
import sassIcon from "@icons/sass.svg";
import bootstrapIcon from "@icons/bootstrap.svg";
import tailwindIcon from "@icons/tailwind.svg";
import reactIcon from "@icons/react.svg";
import nextjsIcon from "@icons/nextjs.svg";
import threejsIcon from "@icons/threejs.svg";
import laravelIcon from "@icons/laravel.svg";
import nodejsIcon from "@icons/nodejs.svg";
import npmIcon from "@icons/npm.svg";
import yarnIcon from "@icons/yarn.svg";
import blenderIcon from "@icons/blender.svg";
import figmaIcon from "@icons/figma.svg";
import gitIcon from "@icons/git.svg";
import githubIcon from "@icons/github.svg";
import mysqlIcon from "@icons/mysql.svg";
import splineIcon from "@icons/spline.svg";
import vscodeIcon from "@icons/vscode.svg";
import vite from "@icons/vite.svg";
import webpackIcon from "@icons/webpack.svg";
import expressIcon from "@icons/express.svg";
import mongodbIcon from "@icons/mongodb.svg";
import typescriptIcon from "@icons/typescript.svg";
import reactQueryIcon from "@icons/react-query.svg";
import formikIcon from "@icons/formik.png";
import vueIcon from "@icons/vue.svg";
import angularIcon from "@icons/angular.svg";
import sketchupIcon from "@icons/sketchup.svg";
import unityIcon from "@icons/unity.svg";
import _3dIcon from "@icons/3d.svg";

// Project Images
import mulih from "@images/mulih.webp";
import travel from "@images/travel.webp";
import bookshelf from "@images/bookshelf.webp";
import notes from "@images/notes.webp";
import treede from "@images/3d.webp";
import abinawa from "@images/abinawa.webp";
import inpoums from "@images/inpoums.webp";
import portfolio_v1 from "@images/portfolio-v1.webp";
import bertumbuh from "@images/bertumbuh.webp";
import coffe_bean from "@images/coffe-bean.webp";
import dapbunda from "@images/dapbunda.webp";
import hpcjapan from "@images/hpc-japan.webp";
import ceritain from "@images/ceritain.webp";

import waterproof from "@images/waterproof.png";
import cupr from "@images/cupr.png";
import ttmtravel from "@images/ttmtravel.png";
import euholidays from "@images/euholidays.png";
import beroc from "@images/beroc.png";
import comp from "@images/comp.png";
import hewn from "@images/hewn.png";
import woodc from "@images/woodc.png";
import suarw from "@images/suarw.png";
import spirew from "@images/spirew.png";
import iress from "@images/iress.png";
import thinkingn from "@images/thinkingn.png";
import bluep from "@images/bluep.png";
import haloc from "@images/haloc.png";

// Gif Images
import dapbundaGif from "@gif/dapbunda.gif";
import coffebeanGif from "@gif/coffe-bean.gif";
import portfolioGif from "@gif/portfolio.gif";
import notesGif from "@gif/notes.gif";
import abinawaGif from "@gif/abinawa.gif";
import bookshelfGif from "@gif/bookshelf.gif";
import sakurajapanGif from "@gif/sakura-japan.gif";
import ceritainGif from "@gif/ceritain.gif";
import pinarakrestoGif from "@gif/pinarak-resto.gif";

const tools = {
  Git: { name: "Git", src: gitIcon, level: "Version control" },
  Github: { name: "Github", src: githubIcon, level: "Git hosting" },
  NPM: { name: "NPM", src: npmIcon, level: "Package manager" },
  Yarn: { name: "Yarn", src: yarnIcon, level: "Package manager" },
  Vite: { name: "Vite", src: vite, level: "Build tool" },
  VSCode: { name: "VSCode", src: vscodeIcon, level: "Code editor" },
  Figma: { name: "Figma", src: figmaIcon, level: "UIUX Design tool" },
  Blender: { name: "Blender", src: blenderIcon, level: "3D software" },
  Spline: { name: "Spline", src: splineIcon, level: "Web 3D design" },
  _3d: { name: "_3d", src: _3dIcon, level: "3D design application" },
  Sketchup: { name: "Sketchup", src: sketchupIcon, level: "3D design application" },
  Unity: { name: "Unity", src: unityIcon, level: "3D software" },
};

const stacks = {
  HTML: { name: "HTML", src: htmlIcon, level: "Advanced" },
  CSS: { name: "CSS", src: cssIcon, level: "Advanced" },
  SASS: { name: "SASS", src: sassIcon, level: "Good" },
  PHP: { name: "PHP", src: phpIcon, level: "Advanced" },
  JS: { name: "Javascript", src: jsIcon, level: "Advanced" },
  Typescript: { name: "Typescript", src: typescriptIcon, level: "Advanced" },
  Webpack: { name: "Webpack", src: webpackIcon, level: "Advanced" },
  Vue: { name: "VueJS", src: vueIcon, level: "Advanced" },
  React: { name: "ReactJS", src: reactIcon, level: "Advanced" },
  NextJS: { name: "NextJS", src: nextjsIcon, level: "Advanced" },
  ReactQuery: {
    name: "React Query",
    src: reactQueryIcon,
    level: "Advanced",
  },
  Angular: { name: "AngularJS", src: angularIcon, level: "Advanced" },
  Formik: { name: "Formik", src: formikIcon, level: "Advanced" },
  ThreeJS: {
    name: "ThreeJS",
    src: threejsIcon,
    level: "Good",
  },
  Laravel: { name: "Laravel", src: laravelIcon, level: "Advanced" },
  Express: { name: "ExpressJS", src: expressIcon, level: "Advanced" },
  Bootstrap: { name: "Bootstrap", src: bootstrapIcon, level: "Advanced" },
  Tailwind: { name: "TailwindCSS", src: tailwindIcon, level: "Advanced" },
  MySQL: { name: "MySQL", src: mysqlIcon, level: "Advanced" },
  MongoDB: { name: "MongoDB", src: mongodbIcon, level: "Advanced" },
};

const projects = [
  {
    id: 1,
    name: "EU Holidays",
    desc: "EU Holidays - Leading Travel Agency in Singapore.",
    image: euholidays,
    web: "https://euholidays.com.sg/",
    stack: "Webpack, Axios, TailwindCSS, DaisyUI, AOS",
    gif: dapbundaGif,
  },
  {
    id: 2,
    name: "Blueprint Marketing",
    desc: "Blueprint Marketing — Internet Marketing SEO Consulting.",
    image: bluep,
    web: "https://blueprintmarketing.com",
    stack: "HTML, Javascript, PHP, MySQL, TailwindCSS, DaisyUI, AOS, SwiperJS",
    gif: "",
  },
  {
    id: 3,
    name: "Thinking Notes",
    desc: "Thinking Notes - SEO, WordPress, Website Setup and Tutorials.",
    image: thinkingn,
    web: "https://thinkingnotes.com",
    stack: "HTML, Javascript, Bootstrap, SASS, ToastifyJS",
    gif: "",
  },
  {
    id: 4,
    name: "Iress",
    desc: "Market-leading financial services software - Iress",
    image: iress,
    web: "iress.com.sg",
    stack: "React, React-spline, React-router, SwiperJS, TailwindCSS, DaisyUI",
    gif: "",
  },
  {
    id: 5,
    name: "Spireworks",
    desc: "Your One-Stop-Shop for Event Services | Spireworks.",
    image: spirew,
    web: "http://spireworks.com.sg",
    stack: "Vite, React, React-spline, React-router, TailwindCSS",
    gif: "",
  },
  {
    id: 6,
    name: "Suar Wood",
    desc: "Suar Wood Singapore | Live Edge Suar Wood Table Specialist Since 2017.",
    image: suarw,
    web: "http://suarwood.sg/",
    stack: "Laravel, Laravel Breeze, React, React-icons, TailwindCSS, DaisyUI",
    gif: "",
  },
  {
    id: 7,
    name: "Solid Wood Tables",
    desc: "Solid Wood Tables In Singapore | Best Wood Slab Tables By Wood Capitol.",
    image: woodc,
    web: "http://woodcapitol.com/",
    stack: "React, React-Icons, React-Router, Rest API, TailwindCSS, DaisyUI",
    gif: "",
  },
  {
    id: 8,
    name: "Hewn",
    desc: "Hewn | Rustic Solid Wood Furniture | Marble & Wood | Singapore.",
    image: hewn,
    web: "http://hewn.sg/",
    stack: "NextJS, TailwindCSS, ThreeJS, React-spline",
    gif: "",
  },
  {
    id: 9,
    name: "Compound Coffee",
    desc: "Compound Coffee Co. | Specialty Coffee Roasting Singapore | Build Your Own Coffee Brand and Cafe.",
    image: comp,
    web: "https://compoundcoffee.com/",
    stack: "React, React-Icons, React-Router, TailwindCSS",
    gif: "",
  },
  {
    id: 10,
    name: "Bero Coffee",
    desc: "Landing Page - Bero Coffee Singapore.",
    image: beroc,
    web: "https://berocoffee.com.sg/",
    stack: "Vite, React, React-Icons, TailwindCSS, Spline, Framer Motion",
    gif: "",
  },
  {
    id: 11,
    name: "Halo Creatives Group",
    desc: "Sarasota Website & Graphic Design | Halo Creatives Group.",
    image: haloc,
    web: "http://halocreatives.com/",
    stack: "Calendly, Cloudinary, Drift, HTML, CSS, JavaScript, Responsive Web Design",
    gif: "",
  },
  {
    id: 12,
    name: "TTM Travel",
    desc: "TTM Travel Agency - Travel Management Agency, Corporate Travel Management.🚀",
    image: ttmtravel,
    web: "http://ttmtravel.com.sg/",
    stack: "HTML, Javascript, TailwindCSS, Custom Element Javascript",
    gif: "",
  },
  {
    id: 13,
    name: "Cupraofficial",
    desc: "Born to Stand Out, Built to Perform | CUPRA Singapore.",
    image: cupr,
    web: "http://cupraofficial.sg/",
    stack: "Javascript, Webpack, Axios, LitElement, Saas, Bootstrap, Firebase",
    gif: "",
  },
  {
    id: 14,
    name: "Waterproof",
    desc: "Certified Waterproofing Specialist in Singapore.",
    image: waterproof,
    web: "http://waterproofingspecialist.com.sg/",
    stack: "Javascript, Webpack, Laravel",
    gif: "",
  },
];

export { tools, stacks, projects };
