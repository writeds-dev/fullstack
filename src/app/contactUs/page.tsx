"use client";

import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { BsTwitterX } from "react-icons/bs"; 

import {
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from "@mui/material";
import SnackbarAlert from "@/shared/alert";
import Image from "next/image";

import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { Phone, Mail, MapPin } from "lucide-react";
import Head from "next/head";

export default function ContactForm() {
  const router = useRouter();
  const pathname = usePathname();

  const [searchParamsString, setSearchParamsString] = useState("");

  useEffect(() => {
    setSearchParamsString(window.location.search || "");
  }, []);

  const currentUrl = `${pathname}${searchParamsString}`;

  const [showSnackbar, setShowSnackbar] = useState(false);
  const [isSubmitForm, setSubmitForm] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      franchiseType: "",
      message: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string().required("Phone number is required"),
      franchiseType: Yup.string().required("Please select a type"),
      message: Yup.string().required("Message is required"),
    }),
    onSubmit: async (values) => {
      try {
        setSubmitForm(true);

        const data = {
          name: {
            firstName: values.firstName,
            lastName: values.lastName,
          },
          contact: {
            email: values.email,
            phone: {
              dialCode: 0,
              iso2: "US",
              country: "USA",
              number: values.phone,
            },
          },
          subFields: {
            type: values.franchiseType,
            message: values.message,
            url: currentUrl,
          },
        };

        await fetch("https://api.tablacuisine.com/api/website/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, type: "CONTACT-US" }),
        });

        const goatTokenRes = await fetch(
          "https://api.goatcampaign.com/v1/access-token",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              tenantId: "63cd8baecbab01ef459c147c",
              secretKey: "89e25562-49ff-43e6-960e-e41fab71b8ba",
            }),
          }
        );

        const tokenData = await goatTokenRes.json();
        const token = tokenData?.data?.tenantToken;

        const emailHtml = ` 
          <p>First Name: ${values.firstName}</p>
          <p>Last Name: ${values.lastName}</p>
          <p>Email: ${values.email}</p>
          <p>Phone: ${values.phone}</p>
          <p>Franchise Type: ${values.franchiseType}</p>
          <p>Message: ${values.message}</p>
          <p>URL: ${currentUrl}</p>
        `;

        const headers = {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        };

        await Promise.all([
          fetch("https://api.goatcampaign.com/v1/mail/send", {
            method: "POST",
            headers,
            body: JSON.stringify({
              from: "info@tablacuisine.com",
              to: "info@tablacuisine.com",
              subject: "Tabla Cuisine - Contact Form Submission",
              html: emailHtml,
            }),
          }),
          fetch("https://api.goatcampaign.com/v1/mail/send", {
            method: "POST",
            headers,
            body: JSON.stringify({
              from: "info@tablacuisine.com",
              to: "sales@tablafranchise.com",
              subject: "Tabla Cuisine - Contact Form Submission",
              html: emailHtml,
            }),
          }),
        ]);

        setShowSnackbar(true);
        formik.resetForm();
        router.push("/thankyou");
      } catch (error) {
        console.error("Form submission failed:", error);
      } finally {
        setSubmitForm(false);
      }
    },
  });

  return (
    <>
      <Head>
        <title>Contact Tabla Franchise | Start Your Journey</title>
        <link rel="canonical" href="https://www.tablafranchise.com/contactUs" />
        <meta
          name="description"
          content="Ready to own your restaurant? Contact Tabla Franchise for expert guidance on starting your franchise journey today!"
        />
        <meta
          name="keywords"
          content="Contact Tabla restaurant franchise, How to contact Tabla franchise team, Tabla franchise contact details, Get in touch with Tabla franchise"
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Contact Tabla Franchise | Start Your Journey",
              "alternateName": "Tabla Franchise",
              "url": "https://www.tablafranchise.com/contactUs",
              "logo": "https://www.tablafranchise.com/shared/logo-new.svg",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1 (689) 698-9212",
                "contactType": "customer service",
                "areaServed": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://x.com/tablacuisine",
                "https://www.instagram.com/tablacuisine/",
                "https://www.youtube.com/@Tablacuisine",
              ],
            }),
          }}
        />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Contact Tabla Franchise | Start Your Journey",
              "image": "",
              "@id": "https://www.tablafranchise.com/contactUs/#localbusiness",
              "url": "https://www.tablafranchise.com/contactUs/",
              "telephone": "+1 (689) 698-9212",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "5829 Grand National Drive",
                "addressLocality": "Orlando",
                "addressRegion": "FL",
                "postalCode": "32819",
                "addressCountry": "US",
              },
              "sameAs": [
                "https://www.facebook.com/Tablacuisine",
                "https://www.instagram.com/tablacuisine/#",
                "https://www.youtube.com/@Tablacuisine",
                "https://x.com/tablacuisine",
              ],
            }),
          }}
        />
      </Head>

      <div className="bg-gray-50 min-h-screen py-16 px-6 sm:px-12 md:px-20">
        {/* Header Section */}
        <section className="max-w-4xl mt-10 mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 relative inline-block">
            Ready to Connect?
            <span className="absolute left-0 -bottom-2 w-24 h-1 bg-red-600 rounded-full"></span>
          </h1>

          <p className="text-2xl italic font-bold text-gray-800 mb-6 drop-shadow-md">
            Send us an email today
          </p>

          <p className="max-w-xl mx-auto text-lg text-gray-600"></p>
        </section>

        {/* Contact Container */}
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* Left Info Panel */}
          <div className="bg-gradient-to-b from-red-900 to-red-700 p-10 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-semibold mb-4">Contact Information</h2>
              <p className="mb-8 text-gray-200">
                Fill up the form and our team will get back to you within 24 hours.
              </p>
              <ul className="space-y-5 text-lg">
                <li className="flex items-center gap-4">
                  <Phone size={20} />
                  <a href="tel:+16896989212" className="hover:underline">
                    +1 (689) 698-9212
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={20} />
                  <a href="mailto:info@tablafranchise.com" className="hover:underline">
                    info@tablafranchise.com
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <MapPin size={20} />
                  <address className="not-italic">
                    5829 Grand National Drive, Orlando, FL 32819
                  </address>
                </li>
              </ul>
            </div>

            {/* Map Image */}
            <div className="mt-10 mx-auto">
              <Image
                src="/About/map.png"
                alt="Map"
                width={280}
                height={186}
                className="rounded-lg shadow-md"
                priority
              />
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-6 text-white text-2xl">
                <Link
                  href="https://www.instagram.com/tablacuisine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-pink-400"
                >
                  <FaInstagram />
                </Link>
                <Link
                  href="https://www.facebook.com/Tablacuisine"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-blue-500"
                >
                  <FaFacebook />
                </Link>
                <Link
                  href="https://x.com/tablacuisine"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="hover:text-black"
                >
                  <BsTwitterX size={24} />
                </Link>
                <Link
                  href="https://www.youtube.com/@Tablacuisine"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-red-600"
                >
                  <FaYoutube />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <form
            onSubmit={formik.handleSubmit}
            className="p-10 sm:p-12 flex flex-col gap-7"
            noValidate
          >
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Get in Touch
              </h2>
              <p className="text-gray-600">
                Questions? Proposals? We’d love to hear from you. Send us a message.
              </p>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <TextField
                label="First Name"
                fullWidth
                size="small"
                {...formik.getFieldProps("firstName")}
                error={formik.touched.firstName && Boolean(formik.errors.firstName)}
                helperText={formik.touched.firstName && formik.errors.firstName}
              />
              <TextField
                label="Last Name"
                fullWidth
                size="small"
                {...formik.getFieldProps("lastName")}
                error={formik.touched.lastName && Boolean(formik.errors.lastName)}
                helperText={formik.touched.lastName && formik.errors.lastName}
              />
              <TextField
                label="Email"
                fullWidth
                size="small"
                {...formik.getFieldProps("email")}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
              <TextField
                label="Phone"
                fullWidth
                size="small"
                {...formik.getFieldProps("phone")}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
              />
            </div>

            {/* Franchise Type Radio */}
            <FormControl component="fieldset" className="mt-2">
              <FormLabel component="legend" className="text-gray-900 font-medium">
                What type of franchise?
              </FormLabel>
              <RadioGroup
                row
                {...formik.getFieldProps("franchiseType")}
                onChange={formik.handleChange}
                value={formik.values.franchiseType}
              >
                <FormControlLabel className="text-black"
                  value="Franchise"
                  control={<Radio />}
                  label="FastCasual"
                />
                <FormControlLabel className="text-black"
                  value="Partnership"
                  control={<Radio />}
                  label="FineDining"
                />
              </RadioGroup>
              {formik.touched.franchiseType && formik.errors.franchiseType && (
                <p className="text-sm text-red-600 mt-1">
                  {formik.errors.franchiseType}
                </p>
              )}
            </FormControl>

            {/* Message Field */}
            <TextField
              label="Message"
              fullWidth
              multiline
              rows={5}
              size="small"
              {...formik.getFieldProps("message")}
              error={formik.touched.message && Boolean(formik.errors.message)}
              helperText={formik.touched.message && formik.errors.message}
            />

            {/* Submit Button */}
            <Button
              disabled={isSubmitForm}
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#7D0C0C",
                px: 5,
                py: 1.8,
                borderRadius: 12,
                fontWeight: "bold",
                color: "#fff",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#580808",
                },
              }}
              aria-label="Send contact message"
            >
              Send Message
            </Button>
          </form>
        </div>

        {showSnackbar && <SnackbarAlert message="Message sent successfully!" />}
      </div>
    </>
  );
}
