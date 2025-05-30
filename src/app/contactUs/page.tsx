'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';
import { useFormik, FormikHelpers } from 'formik';
import * as Yup from 'yup';

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const subjectOptions = ['Franchise', 'Partnership'];

  const validationSchema = Yup.object({
    firstName: Yup.string().required('First name is required.'),
    lastName: Yup.string().required('Last name is required.'),
    email: Yup.string()
      .email('Invalid email address.')
      .required('Email is required.'),
    phone: Yup.string().required('Phone number is required.'),
    subject: Yup.string()
      .oneOf(subjectOptions, 'Invalid subject selected.')
      .required('Subject is required.'),
    message: Yup.string().required('Message is required.'),
  });

  const initialValues: FormValues = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'Franchise',
    message: '',
  };

  const onSubmit = (
    values: FormValues,
    { resetForm }: FormikHelpers<FormValues>
  ) => {
    console.log('Form submitted', values);
    alert('Message sent successfully!');
    resetForm();
  };

  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <section
      className="relative bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] py-12 sm:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32"
      aria-labelledby="contact-page-heading"
    >
      <h1 id="contact-page-heading" className="sr-only">
        Contact Tabla Franchise
      </h1>

      <div className="max-w-7xl mx-auto md:mt-10 grid grid-cols-1 md:grid-cols-12 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Contact Info + Map */}
        <aside
          className="md:col-span-5 bg-[#7D0C0C] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden"
          aria-label="Contact information and social media links"
        >
          {/* Decorative circles */}
          <div
            className="absolute -top-16 -right-16 w-44 h-44 bg-purple-900 rounded-full opacity-20 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-0 w-60 h-60 bg-pink-700 rounded-full opacity-25 pointer-events-none"
            aria-hidden="true"
          />

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-5 sm:mb-8 leading-tight">
              Contact Information
            </h2>
            <p className="text-purple-200 mb-8 bg-black/20 p-4 rounded-lg text-sm sm:text-base leading-relaxed">
              Fill up the form and our Team will get back to you within 24 hours.
            </p>
            <ul className="space-y-5 text-base sm:text-lg font-medium">
              <li className="flex items-center gap-4">
                <Phone
                  className="w-5 h-5 text-pink-300 flex-shrink-0"
                  aria-hidden="true"
                />
                <a href="tel:+16896989212" className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300">
                  +1 (689) 698-9212
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail
                  className="w-5 h-5 text-pink-300 flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@tablafranchise.com"
                  className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-300"
                >
                  info@tablafranchise.com
                </a>
              </li>
              <li className="flex items-center gap-4">
                <MapPin
                  className="w-5 h-5 text-pink-300 flex-shrink-0"
                  aria-hidden="true"
                />
                <address className="not-italic">
                  5829 Grand National Drive, Orlando, FL 32819
                </address>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <nav
            aria-label="Social media links"
            className="mt-10 sm:mt-12 w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl relative h-[250px] sm:h-[300px]"
          >
            <Image
              src="/About/map.webp"
              alt="Location map of Tabla"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105 rounded-2xl"
              priority={false}
            />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Follow Us</h3>
              <ul className="flex space-x-4">
                <li>
                  <Link
                    href="https://www.instagram.com/tablacuisine/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-500 hover:text-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-600 rounded"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={24} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.facebook.com/Tablacuisine"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700 rounded"
                    aria-label="Facebook"
                  >
                    <FaFacebook size={24} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://x.com/tablacuisine"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                    aria-label="Twitter"
                  >
                    <FaTwitter size={24} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.youtube.com/@Tablacuisine"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-700 rounded"
                    aria-label="YouTube"
                  >
                    <FaYoutube size={24} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </aside>

        {/* Contact Form */}
        <main
          className="md:col-span-7 p-8 sm:p-12 bg-white rounded-tr-3xl rounded-br-3xl shadow-inner"
          aria-label="Contact form"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 sm:mb-6">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base">
            Questions? Proposals? We&apos;d love to hear from you. Send us a message.
          </p>

          <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="space-y-6"
            aria-describedby="form-instructions"
          >
            <p id="form-instructions" className="sr-only">
              All fields are required.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['firstName', 'lastName'].map((field) => (
                <div key={field}>
                  <label
                    htmlFor={field}
                    className="block text-gray-700 mb-1 font-semibold capitalize text-sm sm:text-base"
                  >
                    {field === 'firstName' ? 'First Name' : 'Last Name'}
                  </label>
                  <input
                    id={field}
                    name={field}
                    type="text"
                    value={formik.values[field as keyof FormValues]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    aria-required="true"
                    aria-invalid={
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? 'true'
                        : 'false'
                    }
                    aria-describedby={
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? `${field}-error`
                        : undefined
                    }
                    className={`w-full border-b-2 pb-2 placeholder-gray-400 focus:outline-none transition-colors text-sm sm:text-base ${
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? 'border-red-600'
                        : 'border-gray-300 focus:border-pink-600'
                    }`}
                    placeholder={field === 'firstName' ? 'John' : 'Doe'}
                  />
                  {formik.touched[field as keyof FormValues] &&
                    formik.errors[field as keyof FormValues] && (
                      <p
                        id={`${field}-error`}
                        className="text-red-600 text-xs sm:text-sm mt-1"
                        role="alert"
                      >
                        {formik.errors[field as keyof FormValues]}
                      </p>
                    )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['email', 'phone'].map((field) => (
                <div key={field}>
                  <label
                    htmlFor={field}
                    className="block text-gray-700 mb-1 font-semibold capitalize text-sm sm:text-base"
                  >
                    {field === 'email' ? 'Email' : 'Phone'}
                  </label>
                  <input
                    id={field}
                    name={field}
                    type={field === 'email' ? 'email' : 'tel'}
                    value={formik.values[field as keyof FormValues]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    aria-required="true"
                    aria-invalid={
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? 'true'
                        : 'false'
                    }
                    aria-describedby={
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? `${field}-error`
                        : undefined
                    }
                    className={`w-full border-b-2 pb-2 placeholder-gray-400 focus:outline-none transition-colors text-sm sm:text-base ${
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? 'border-red-600'
                        : 'border-gray-300 focus:border-pink-600'
                    }`}
                    placeholder={field === 'email' ? 'john@example.com' : '+1 234 567 890'}
                  />
                  {formik.touched[field as keyof FormValues] &&
                    formik.errors[field as keyof FormValues] && (
                      <p
                        id={`${field}-error`}
                        className="text-red-600 text-xs sm:text-sm mt-1"
                        role="alert"
                      >
                        {formik.errors[field as keyof FormValues]}
                      </p>
                    )}
                </div>
              ))}
            </div>

            <fieldset className="space-y-2">
              <legend className="block text-gray-700 font-semibold text-sm sm:text-base">
                What type of franchise?
              </legend>
              <div className="flex flex-wrap gap-6" role="radiogroup" aria-required="true">
                {subjectOptions.map((opt) => {
                  const isChecked = formik.values.subject === opt;
                  return (
                    <label
                      key={opt}
                      className="flex items-center gap-2 cursor-pointer text-sm sm:text-base"
                    >
                      <input
                        type="radio"
                        name="subject"
                        value={opt}
                        checked={isChecked}
                        onChange={formik.handleChange}
                        aria-checked={isChecked}
                        className="accent-pink-600 w-4 h-4 sm:w-5 sm:h-5"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
              {formik.touched.subject && formik.errors.subject && (
                <p className="text-red-600 text-xs sm:text-sm mt-1" role="alert" id="subject-error">
                  {formik.errors.subject}
                </p>
              )}
            </fieldset>

            <div>
              <label
                htmlFor="message"
                className="block text-gray-700 mb-1 font-semibold text-sm sm:text-base"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formik.values.message}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-required="true"
                aria-invalid={
                  formik.touched.message && formik.errors.message ? 'true' : 'false'
                }
                aria-describedby={
                  formik.touched.message && formik.errors.message ? 'message-error' : undefined
                }
                className={`w-full border-b-2 pb-2 placeholder-gray-400 focus:outline-none transition-colors text-sm sm:text-base ${
                  formik.touched.message && formik.errors.message
                    ? 'border-red-600'
                    : 'border-gray-300 focus:border-pink-600'
                }`}
                placeholder="Write your message here..."
              />
              {formik.touched.message && formik.errors.message && (
                <p
                  id="message-error"
                  className="text-red-600 text-xs sm:text-sm mt-1"
                  role="alert"
                >
                  {formik.errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-6 bg-[#7D0C0C] text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 justify-center shadow-lg transition-colors duration-300 hover:bg-[#a51111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              aria-label="Send message to Tabla"
            >
              <Send className="w-5 h-5" aria-hidden="true" />
              Send Message
            </button>
          </form>
        </main>
      </div>
    </section>
  );
}
