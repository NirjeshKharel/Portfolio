import { motion } from "framer-motion";
import {
  BiLogoGithub,
  BiLogoGmail,
  BiLogoInstagram,
  BiLogoLinkedin,
  BiLogoWhatsapp,
} from "react-icons/bi";
const Contacts = () => {
  return (
    <div
      className="text-white mx-auto max-w-6xl p-4 sm:p-10 flex flex-col gap-10 sm:gap-16 items-center justify-center"
      id="contacts"
    >
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl   sm:text-6xl bg-gradient-to-r from-gray-600 via-gray-500 to-gray-400 text-transparent bg-clip-text"
      >
        Contact Me
      </motion.h1>

      {/* <div className=" mt-8 v p-6 md:w-2/5  rounded-lg shadow-lg border border-gray-700">
        <form className="flex flex-col space-y-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="user_email"
            required
            className=" px-2 py-1 rounded-md border border-gray-500  focus:outline-none text-white"
          ></input>

          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            type="text"
            name="user_name"
            required
            className=" px-2 py-1 rounded-md border border-gray-500  focus:outline-none text-white"
          ></input>

          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Subject
          </label>
          <input
            type="text"
            name="subject"
            required
            className=" px-2 py-1 rounded-md border border-gray-500  focus:outline-none text-white"
          ></input>

          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Message
          </label>
          <textarea
            name="message"
            rows={4}
            className="px-2 py-1 resize-none rounded-md border border-gray-500  focus:outline-none text-white"
          ></textarea>
        </form>
      </div> */}
      {/* 
      <form action="">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-2 b text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-1">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <div></div>
      </form> */}

      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="flex flex-col items-center md:items-start justify-center gap-3 w-full md:max-w-[500px] lg:max-w-[600px]"
      >
        <div className="flex flex-col gap-5 mt-3 mx-auto">
          <p className="mx-auto text-md md:text-xl text-center text-gray-600">
            "Let’s build something great together — reach out for
            collaborations, ideas, or just to connect."
          </p>
          <div className="flex mt-10 gap-5 justify-center">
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

            <a
              href="https://instagram.com/kharelnirjesh"
              target="_blank"
              rel="noopener noreferrer"
              class="text-pink-500 hover:underline"
            >
              <BiLogoInstagram className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-gray-500 hover:-rotate-12 transition-all duration-300 ease-in-out" />
            </a>

            <a href="mailto:kharelnirjesh8@gmail.com">
              <BiLogoGmail className="text-2xl md:text-3xl text-white cursor-pointer hover:scale-110 hover:text-red-500 hover:-rotate-12 transition-all duration-300 ease-in-out" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contacts;
