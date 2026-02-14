import React from 'react';

const Contact = () => {
  return (
    <div className="mt-24 p-6 max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold text-purple-600">Contact Us</h1>
      <p className="text-gray-700 mt-2">
        Have questions? We are here to help you.
      </p>

      {/* Contact Info */}
      <div className="mt-6 bg-white shadow-lg p-6 rounded-xl">
        <h2 className="text-2xl font-semibold text-pink-600">Get in Touch</h2>

        <p className="mt-4"><span className="font-semibold">📞 Phone:</span> +91 8853514214</p>
        <p className="mt-2"><span className="font-semibold">📧 Email:</span> divas@gmail.com</p>
        <p className="mt-2"><span className="font-semibold">📍 Address:</span> Lucknow, Uttar Pradesh, India</p>
        {/* <p className="mt-2"><span className="font-semibold">⏰ Working Hours:</span> Mon – Sat (9:00 AM – 7:00 PM)</p> */}
      </div>

      {/* Contact Form */}
      <div className="mt-8 bg-white shadow-lg p-6 rounded-xl">
        <h2 className="text-2xl font-semibold text-purple-600">Send a Message</h2>

        <form className="mt-4 grid gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border p-3 rounded-lg w-full"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="border p-3 rounded-lg w-full"
          />

          <textarea
            placeholder="Message"
            className="border p-3 rounded-lg w-full h-32"
          ></textarea>

          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-3 rounded-lg font-semibold hover:opacity-90"
          >
            Send Message
          </button>
        </form>
      </div>

    </div>
  );
};

export default Contact;
