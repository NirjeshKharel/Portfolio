import { motion } from "framer-motion";
import {
  BiLogoGithub,
  BiLogoGmail,
  BiLogoLinkedin,
  BiLogoWhatsapp,
} from "react-icons/bi";
import image from "../../public/Nirjesh.jpg";

const About = () => {
  return (
    <div
      className="mx-auto max-w-7xl min-h-screen p-4 md:p-8 lg:p-28 flex justify-center items-center"
      id="about"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col-reverse mt-24 items-center justify-center md:flex-row md:mt-10 gap-8 md:gap-16 lg:gap-24"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center md:items-start justify-center gap-3 w-full md:max-w-[500px] lg:max-w-[600px]"
        >
          <span className="px-2 py-1 text-white bg-zinc-800 rounded-full text-xs md:text-sm">
            Open For Work
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font font-semibold text-center md:text-left bg-gradient-to-r from-purple-600 via-purple-500 to-purple-400 text-transparent bg-clip-text">
            Nirjesh Kharel
          </h1>

          <h3 className="text-xl md:text-2xl lg:text-3xl font font-light text-center md:text-left bg-gradient-to-r from-purple-400 via-purple-300 to-purple-200 text-transparent bg-clip-text">
            Web Developer
          </h3>

          <p className="text-sm text-slate-400 text-center md:text-left text-pretty">
            Hey there! I’m a web developer who loves turning ideas into
            functional and secure web applications using the <span className="font-bold">MERN</span> stack. I enjoy
            coding — whether it’s building front-end interfaces with React or
            handling back-end logic with Node.js.
            <div className="mt-4">
              Besides development, I’m also a cybersecurity enthusiast. I spend
              time learning about ethical hacking and how to protect systems
              from vulnerabilities. I believe good code should be not only
              efficient but secure too. Always learning, always building!
            </div>
          </p>

          <div className="flex gap-5 mt-3">
            <a href="https://github.com/NirjeshKharel" target="_blank">
              <BiLogoGithub className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-blue-500 hover:rotate-12 transition-all duration-300"></BiLogoGithub>
            </a>

            <a
              href="https://www.linkedin.com/in/nirjesh-kharel-629932215?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B5KRNwV%2FISGmteWiWyj%2Balw%3D%3D"
              target="_blank"
            >
              <BiLogoLinkedin className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-indigo-500 hover:rotate-12 transition-all duration-300 ease-in-out" />

              <a href=""></a>
            </a>

            <a href="https://wa.me/9779741870994" target="_blank">
              <BiLogoWhatsapp className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-yellow-500 hover:-rotate-12 transition-all duration-300 ease-in-out" />
            </a>

            <a >
              <BiLogoGmail className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-red-500 hover:-rotate-12 transition-all duration-300 ease-in-out" />
            </a>
          </div>
        </motion.div>

        <div className="relative group w-[250px] md:w-[350px] rounded-full">
          <img
            src={image}
            alt=""
            className="rounded-full w-full transition-all duration-500 scale-100 group-hover:scale-105 group-hover:rotate-2 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          />
          <div className="absolute inset-0 rounded-full z-[-1] blur-2xl opacity-70 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 group-hover:opacity-100 group-hover:blur-3xl"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
