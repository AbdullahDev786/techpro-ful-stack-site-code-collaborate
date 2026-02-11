import React from 'react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <p className="text-gray-600 mb-6">Get in touch with us via the contact form or the details below.</p>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
        <input className="p-3 border rounded" placeholder="Name" />
        <input className="p-3 border rounded" placeholder="Email" />
        <input className="p-3 border rounded" placeholder="Phone" />
        <textarea className="p-3 border rounded md:col-span-2" placeholder="Message" rows={6} />
        <button className="bg-blue-600 text-white px-6 py-3 rounded md:col-span-2">Send Message</button>
      </form>
    </div>
  );
}
