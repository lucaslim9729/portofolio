import type { FC } from "react";
import Image from "next/image";
import ulin from "@images/lucas.png";

const HeaderSection: FC = () => {
  return (
    <section className="mt-32 flex h-auto flex-col items-center justify-between lg:mt-6 lg:h-screen lg:flex-row xl:mt-0">
      <div className="flex flex-col justify-center text-primary">
        <div className="flex items-center gap-5 pb-10">
          <h1
            className="text-xl font-semibold text-secondary lg:text-2xl"
            data-aos="fade-left"
            data-aos-duration="300"
          >
            About Me
          </h1>
          <div
            className="h-[1px] w-32 bg-primary md:w-96"
            data-aos="zoom-in-left"
            data-aos-duration="600"
          ></div>
        </div>
        <div className="flex flex-col gap-5 pr-0 text-sm md:text-base lg:pr-10 xl:pr-0">
          <p data-aos="zoom-in-right">
            Hello! My name is <span className="text-accent">Lucas Lim </span>
             accomplished Project Manager and Senior Full-Stack Developer with 10+ years of experience 
            leading the delivery of complex, enterprise-scale IT and software solutions.
            </p>
          <p data-aos="zoom-in-right">
            Skilled at managing multi-million-dollar project portfolios, aligning business goals 
            with technology strategies, and orchestrating cross-functional teams to <span className="text-accent">deliver on time </span> 
            and within budget. 
          </p>
          <p data-aos="zoom-in-right">  
            Proficient in modern web and cloud development, backend architecture, 
            API integration, and agile delivery methodologies, with a <span className="text-accent"> strong focus </span>on scalability, 
            performance, and security. 
          </p>
          <p data-aos="zoom-in-right">  
            Recognized for solving critical technical challenges, 
            <span className="text-accent"> optimizing development</span> workflows, and mentoring teams to achieve peak performance. 
          </p>
          <p data-aos="zoom-in-right">
            Committed to delivering innovative,<span className="text-accent"> high-quality solutions</span> that drive measurable 
            business impact.
          </p>
          <p data-aos="zoom-in-right" data-aos-delay="300">
            And oh, there's a little twist &#x2013; I'm also into the world of
            <span className="text-accent"> 3D modeling</span>, though I confess I might not be diving into its depths
            just yet. It's like my side quest that adds a dash of excitement.
          </p>
          <p data-aos="zoom-in-right" data-aos-delay="200">
            I am constantly striving to <span className="text-accent"> improve my skills and knowledge</span>. I
            believe that ongoing training and personal projects are key to
            success. I am committed to staying up-to-date with the latest
            developments in my field and continuously expanding my knowledge and
            skills.
          </p>
        </div>
      </div>
      <div
        className="-my-20 pl-0 md:-my-40 lg:-my-0 xl:pl-24"
        data-aos="zoom-in"
        data-aos-duration="300"
      >
        <div className="grayscale transition-all duration-500 hover:grayscale-0">
          <Image
            src={ulin}
            alt="ulin"
            height={1000}
            className="scale-50 lg:scale-100 2xl:scale-75"
          />
        </div>
      </div>
    </section>
  );
};

export default HeaderSection;
