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
import gitIcon from "@icons/git.svg";
import githubIcon from "@icons/github.svg";
import mysqlIcon from "@icons/mysql.svg";
import viteIcon from "@icons/vite.svg";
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
import Image from "next/image";
import { icons } from "react-icons";

export const ContentWorkExperience = () => {
  const datas = [
    {
      title: "React Web Developer",
      url: "https://www.freelancer.com/",
      company: "Freelancer on Upwork",
      date: "Dec 2014 - Aug 2018",
      description: (
        <p>
          Designed a sales analytics dashboard, enabling 20% faster month-over-month
          performance tracking for 5 years of sales data.
          <br />
          Implemented subscription and account preference pages, reducing user
          management time by 30% for 2K+ active subscribers.
        </p>
      ),
      techs: [
        {
          name: "HTML",
          icon: htmlIcon,
        },
        {
          name: "CSS",
          icon: cssIcon,
        },
        {
          name: "SASS",
          icon: sassIcon,
        },
        {
          name: "Bootsrap",
          icon: bootstrapIcon,
        },
        {
          name: "JavaScript",
          icon: jsIcon,
        },
        {
          name: "Typescript",
          icon: typescriptIcon,
        },
        {
          name: "ReactJS",
          icon: reactIcon,
        },
        {
          name: "ReactQuery",
          icon: reactQueryIcon,
        },
        {
          name: "NextJS",
          icon: nextjsIcon,
        },
        {
          name: "NodeJS",
          icon: nodejsIcon,
        },
        {
          name: "NPM",
          icon: npmIcon,
        },
        {
          name: "YARN",
          icon: yarnIcon,
        },
      ],
    },
    {
      title: "Expert Web Front-End Engineer",
      url: "https://www.sea.com",
      company: "SEA",
      date: "Sep 2018 - Sep 2021",
      description: (
        <p>
          Developed SeaTalk, a company-wide messaging app serving over 60,000 active users
          globally.
          <br />
          Engineered real-time messaging, file sharing, device sync, full-text search, and
          WebRTC calls, supporting 60K+ users across 5 regions.
          <br />
          Directed frontend team of 8 developers, collaborating with backend, PM, and design
          teams to accelerate project delivery by 30%
        </p>
      ),
      techs: [
        {
          name: "VueJS",
          icon: vueIcon,
        },
        {
          name: "AngularJS",
          icon: angularIcon,
        },
        {
          name: "TailwindCSS",
          icon: tailwindIcon,
        },
        {
          name: "ThreeJs",
          icon: threejsIcon,
        },
        {
          name: "Vite",
          icon: viteIcon,
        },
      ],
    },
    {
      title: "Web Architect",
      url: "https://www.mg.com/",
      company: "MG (Non-Profit Organization)",
      date: "Oct 2021 - Sep 2022",
      description: (
        <p>
          Constructed responsive e-learning platform in Angular and migrated to React with
          microservices SPA, improving load speed by 35%.
          <br />
          Upgraded search capabilities with Elasticsearch and Redis, improving query
          response speed by 55% for 200K+ records.
          <br />
          Delivered cross-platform mobile app with Flutter (iOS/Android) and desktop
          Electron replica, gaining 15K+ active users in 6 months
        </p>
      ),
      techs: [
        {
          name: "PHP",
          icon: phpIcon,
        },
        {
          name: "Laravel",
          icon: laravelIcon,
        },
        {
          name: "3D",
          icon: _3dIcon,
        },
        {
          name: "Sketchup",
          icon: sketchupIcon,
        },
        {
          name: "Formik",
          icon: formikIcon,
        },
      ],
    },
    {
      title: "Fullstack Web Developer Intern",
      url: "https://www.socmediaagency.com/",
      company: "Standard Creative, Inc",
      date: "Oct 2022 - Apr 2024",
      description: (
        <p>
          Built a real-time Web 3.0 auction platform enabling artists to securely sell artwork.
          <br />
          Designed and implemented API and UI for a media hosting platform to manage
          digital collections.
          <br />
          Authored and optimized smart contracts, enabling 500+ secure blockchain
          transactions with 99.9% execution accuracy.
        </p>
      ),
      techs: [
        {
          name: "Express",
          icon: expressIcon,
        },   
        {
          name: "MongoDB",
          icon: mongodbIcon,
        },
        {
          name: "MySQL",
          icon: mysqlIcon,
        },
        {
          name: "Github",
          icon: githubIcon,
        },
      ],
    },
    {
      title: "Senior Fullstack Web Developer Intern",
      url: "https://standardci.com/",
      company: "Standard Creative, Inc",
      date: "May 2024 - Jun 2025",
      description: (
        <p>
          Led a team of 7 developers, managing daily standups, task assignments, code
          reviews, and mentoring.
          <br />
          Designed and developed a centralized web portal (React frontend, Node.js backend)
          to consolidate critical data from multiple systems.
          <br />
          Engineered automated network device upgrade process, cutting upgrade time and
          supporting 1,200+ devices via REST API and React dashboards
        </p>
      ),
      techs: [
        {
          name: "Unity",
          icon: unityIcon,
        },
        {
          name: "Blender",
          icon: blenderIcon,
        },
        {
          name: "Git",
          icon: gitIcon,
        },
        {
          name: "Webpack",
          icon: webpackIcon,
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-8 text-primary">
      {datas.map((data, index) => (
        <div key={index}>
          <h3 className="text-lg font-medium leading-loose text-secondary md:text-xl">
            {data.title}
            <span className="text-base text-accent">
              {" "}
              @
              <a
                href={data.url}
                target="_blank"
                rel="noreferrer"
                className="text-underline"
              >
                {data.company}
              </a>
            </span>
          </h3>
          <p className="pb-5 font-mono text-sm lg:text-base">{data.date}</p>
          <div className="flex list-inside list-disc flex-col gap-4 text-sm leading-relaxed lg:text-base">
            {data.description}
          </div>
          <div className="mt-2">
            <h4 className="mb-1 font-medium">Technologies used</h4>
            <div className="flex flex-wrap gap-2">
              {data.techs.map((tech, index) => (
                <div
                  key={index}
                  className="rounded-md bg-accent/10 p-1"
                  title={tech.name}
                >
                  <Image
                    src={tech.icon}
                    alt={tech.icon}
                    width={28}
                    height={28}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
