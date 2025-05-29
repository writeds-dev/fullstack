'use client';

import React from 'react';
import Image from 'next/image';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Facebook,
  Twitter,
  Instagram,
} from 'lucide-react';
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
    <section className="relative bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] py-20 px-6 sm:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Contact Info + Map */}
        <div className="md:col-span-5 bg-[#7D0C0C] text-white p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-48 h-48 bg-purple-900 rounded-full opacity-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-700 rounded-full opacity-25 pointer-events-none" />

          <div>
            <h2 className="text-3xl font-extrabold mb-6">Contact Information</h2>
            <p className="text-purple-200 mb-10 bg-black/20 p-4 rounded-lg">
              Fill up the form and our Team will get back to you within 24 hours.
            </p>
            <ul className="space-y-6 text-lg font-medium">
              <li className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-pink-300 flex-shrink-0" />
                <span>+1 (689) 698-9212</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-pink-300 flex-shrink-0" />
                <span>info@tablafranchise.com</span>
              </li>
              <li className="flex items-center gap-4">
                <MapPin className="w-6 h-6 text-pink-300 flex-shrink-0" />
                <span>5829 Grand National Drive, Orlando, FL 32819</span>
              </li>
            </ul>
          </div>

          {/* Socials (optional) */}
          <div className="mt-12 w-full max-w-md sm:max-w-lg md:max-w-full rounded-2xl overflow-hidden shadow-2xl mx-auto relative h-[300px]">
            <Image
              src="/About/map.webp"
              alt="Location map of Tabla"
              fill
              className="object-cover transition-transform duration-300 hover:scale-105 rounded-2xl"
              priority={false}
            />
            <div className="flex gap-6 mt-12 text-pink-300 absolute bottom-6 left-6">
              <Facebook className="w-6 h-6 cursor-pointer hover:text-pink-100" />
              <Twitter className="w-6 h-6 cursor-pointer hover:text-pink-100" />
              <Instagram className="w-6 h-6 cursor-pointer hover:text-pink-100" />
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-7 p-12 bg-white rounded-tr-3xl rounded-br-3xl shadow-inner">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Get in Touch</h2>
          <p className="text-gray-600 mb-10">
            Questions? Proposals? We&apos;d love to hear from you. Send us a message.
          </p>

          <form onSubmit={formik.handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['firstName', 'lastName'].map((field) => (
                <div key={field}>
                  <label
                    htmlFor={field}
                    className="block text-gray-700 mb-1 font-semibold capitalize"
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
                    className={`w-full border-b-2 pb-2 placeholder-gray-400 focus:outline-none transition-colors ${
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? 'border-red-600'
                        : 'border-gray-300 focus:border-pink-600'
                    }`}
                    placeholder={field === 'firstName' ? 'John' : 'Doe'}
                  />
                  {formik.touched[field as keyof FormValues] &&
                    formik.errors[field as keyof FormValues] && (
                      <p className="text-red-600 text-sm mt-1">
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
                    className="block text-gray-700 mb-1 font-semibold capitalize"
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
                    className={`w-full border-b-2 pb-2 placeholder-gray-400 focus:outline-none transition-colors ${
                      formik.touched[field as keyof FormValues] &&
                      formik.errors[field as keyof FormValues]
                        ? 'border-red-600'
                        : 'border-gray-300 focus:border-pink-600'
                    }`}
                    placeholder={field === 'email' ? 'john@example.com' : '+1 234 567 890'}
                  />
                  {formik.touched[field as keyof FormValues] &&
                    formik.errors[field as keyof FormValues] && (
                      <p className="text-red-600 text-sm mt-1">
                        {formik.errors[field as keyof FormValues]}
                      </p>
                    )}
                </div>
              ))}
            </div>

            <fieldset>
              <legend className="block text-gray-700 mb-2 font-semibold">
                What type of franchise?
              </legend>
              <div className="flex flex-wrap gap-6">
                {subjectOptions.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="subject"
                      value={opt}
                      checked={formik.values.subject === opt}
                      onChange={formik.handleChange}
                      className="accent-pink-600 w-5 h-5"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="message"
                className="block text-gray-700 mb-1 font-semibold"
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
                className={`w-full border-b-2 pb-2 placeholder-gray-400 focus:outline-none transition-colors ${
                  formik.touched.message && formik.errors.message
                    ? 'border-red-600'
                    : 'border-gray-300 focus:border-pink-600'
                }`}
                placeholder="Write your message here..."
              />
              {formik.touched.message && formik.errors.message && (
                <p className="text-red-600 text-sm mt-1">{formik.errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="mt-6 bg-[#7D0C0C] text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 justify-center shadow-lg transition-colors duration-300"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
