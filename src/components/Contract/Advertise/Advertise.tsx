'use client';

import { useState } from 'react';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa'; // React Icons for Phone and Email
import Form from '@/shared/form';

const ContactExpert: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility

  // Function to open the modal
  const openModal = () => setIsModalOpen(true);

  // Function to close the modal
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="bg-white text-white p-8 w-full max-w-sm mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center text-red-800">Have Questions About Tabla Franchise Opportunities?</h2>
      <p className="text-base mb-6 border p-2 text-center text-black">
        Our Franchise Consultants are Here to Discuss How You Can Become a Part of the Tabla Family.
      </p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-center">
          <FaPhoneAlt className="text-xl text-red-800" />
          <span className="ml-3 text-lg text-black">+1 (689) 698-9212</span>
        </div>
        <div className="flex items-center justify-center">
          <FaEnvelope className="text-xl text-red-800" />
          <span className="ml-3 text-lg text-black">info@tablafranchise.com</span>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={openModal}
          className="bg-red-800 text-white py-3 px-8 rounded-full hover:bg-red-700 cursor-pointer transition duration-300 transform hover:scale-105"
        >
          Talk to Our Franchise Expert
        </button>
      </div>

      {/* Modal Component */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md relative shadow-xl">
            <button
              onClick={closeModal}
              className="absolute bg-red-800 rounded-full h-10 w-10 top-2 right-2 text-white text-2xl font-semibold hover:bg-red-700"
            >
              ✖ 
            </button>
            <Form />
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactExpert;
