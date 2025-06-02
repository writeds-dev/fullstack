"use client";

import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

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

import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const router = useRouter();
  const pathname = usePathname();

  // Store the search params string safely in client only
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
    <div className="bg-[#f2f5fc] py-5 md:py-20 px-6 sm:px-10">
      <div className="max-w-6xl mt-10  mx-auto grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-lg">
        {/* Left Panel */}
        <div className="bg-[#7D0C0C] text-white p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-3">Contact Information</h3>
            <p className="text-sm mb-6">
              Fill up the form and our Team will get back to you within 24 hours.
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={18} /> +1 (689) 698-9212
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} /> info@tablafranchise.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={18} /> 5829 Grand National Drive, Orlando, FL 32819
              </li>
            </ul>
          </div>
          <div className="mt-8">
            <Image
              src="/About/map.webp"
              alt="Map"
              className="w-full object-contain"
              width={600}
              height={400}
              priority
            />
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
              <div className="flex space-x-4">
                <Link
                  href="https://www.instagram.com/tablacuisine/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:text-pink-600"
                >
                  <FaInstagram size={24} />
                </Link>
                <Link
                  href="https://www.facebook.com/Tablacuisine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-300 hover:text-blue-500"
                >
                  <FaFacebook size={24} />
                </Link>
                <Link
                  href="https://x.com/tablacuisine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-600"
                >
                  <FaTwitter size={24} />
                </Link>
                <Link
                  href="https://www.youtube.com/@Tablacuisine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-700"
                >
                  <FaYoutube size={24} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Form */}
        <form
          onSubmit={formik.handleSubmit}
          className="p-8 sm:p-10 bg-white flex flex-col gap-6"
          noValidate
        >
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Get in Touch</h2>
            <p className="text-sm text-gray-500 mt-1">
              Questions? Proposals? We&apos;d love to hear from you. Send us a message.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

          <FormControl component="fieldset" className="mt-4">
            <FormLabel component="legend" className="text-sm text-gray-900">
              What type of franchise?
            </FormLabel>
            <RadioGroup
              row
              {...formik.getFieldProps("franchiseType")}
              onChange={formik.handleChange}
              value={formik.values.franchiseType}
            >
              <FormControlLabel
                className="text-black"
                value="Franchise"
                control={<Radio />}
                label="Franchise"
              />
              <FormControlLabel
                className="text-black"
                value="Partnership"
                control={<Radio />}
                label="Partnership"
              />
            </RadioGroup>
            {formik.touched.franchiseType && formik.errors.franchiseType && (
              <p className="text-sm text-red-600 mt-1">{formik.errors.franchiseType}</p>
            )}
          </FormControl>

          <TextField
            label="Message"
            fullWidth
            multiline
            rows={4}
            size="small"
            {...formik.getFieldProps("message")}
            error={formik.touched.message && Boolean(formik.errors.message)}
            helperText={formik.touched.message && formik.errors.message}
          />

          <Button
            disabled={isSubmitForm}
            type="submit"
            className="w-fit"
            sx={{
              backgroundColor: "#7D0C0C",
              px: 4,
              py: 1.5,
              borderRadius: 10,
              fontWeight: "bold",
              color: "#fff",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#580808",
              },
            }}
            endIcon={<span>➤</span>}
            aria-label="Send contact message"
          >
            Send Message
          </Button>
        </form>
      </div>

      {showSnackbar && <SnackbarAlert message="Message sent successfully!" />}
    </div>
  );
}
