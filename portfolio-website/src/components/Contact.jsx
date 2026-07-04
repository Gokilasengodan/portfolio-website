import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">

      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-gray-100 p-8 rounded-xl shadow-lg">

            <h3 className="text-2xl font-bold mb-6">
              Contact Information
            </h3>

            <p className="flex items-center gap-3 mb-4">
              <FaEnvelope className="text-blue-600"/>
              gokila@example.com
            </p>

            <p className="flex items-center gap-3 mb-4">
              <FaPhone className="text-green-600"/>
              +91 XXXXX XXXXX
            </p>

            <p className="flex items-center gap-3 mb-4">
              <FaMapMarkerAlt className="text-red-600"/>
              Tamil Nadu, India
            </p>

            <div className="flex gap-5 mt-6 text-3xl">

              <FaGithub className="hover:text-blue-600 cursor-pointer"/>

              <FaLinkedin className="hover:text-blue-600 cursor-pointer"/>

            </div>

          </div>

          <form className="bg-gray-100 p-8 rounded-xl shadow-lg">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg mb-4"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg mb-4"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border p-3 rounded-lg mb-4"
            ></textarea>

            <button
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;