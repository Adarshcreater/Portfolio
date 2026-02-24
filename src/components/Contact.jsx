import { FaPhoneAlt, FaLinkedin, FaGithub, FaInstagram, FaWhatsapp, FaTwitter } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="px-10 md:px-24 py-32 bg-black">
      <h2 className="text-3xl md:text-4xl font-semibold mb-6">
        Let’s connect.
      </h2>

      <p className="text-gray-400 mb-10 max-w-xl">
        If you need to build something that needs strong backend foundations,
        AI-integrated systems a overall best looking website in the market reach out directly.
      </p>

      <div className="flex gap-6 text-2xl text-gray-400">
        <a href="tel:+919356157721" className="hover:text-white transition">
          <FaPhoneAlt />
        </a>
        <a href="https://www.linkedin.com/in/adarsh-prabhalkar" target="_blank" className="hover:text-white transition">
          <FaLinkedin />
        </a>
        <a href="https://github.com/Adarshcreater" target="_blank" className="hover:text-white transition">
          <FaGithub />
        </a>
        <a href="https://www.instagram.com/adarsh.prabhalkar/" target="_blank" className="hover:text-white transition">
          <FaInstagram />
        </a>
        <a href="https://wa.me/+91 9356157721" target="_blank" className="hover:text-white transition">
          <FaWhatsapp />
        </a>
      </div>
    </section>
  );
}
