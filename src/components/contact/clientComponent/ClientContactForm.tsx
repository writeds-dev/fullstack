"use client";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import SnackbarAlert from "@/shared/alert";
import {
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from "@mui/material";

const Email_api = "https://api.gourmetchefsglobal.com/api/email/send";
const Email_From = "events@tablacuisine.com";

const FormClient = () => {
  const router = useRouter();
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [isSubmitForm, setSubmitForm] = useState(false);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);

  useEffect(() => {
    const url = localStorage.getItem("initial_url");
    setCurrentUrl(url);
  }, []);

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
            url: currentUrl || "https://www.tablafranchise.com",
          },
        };
        await fetch("https://api.tablacuisine.com/api/website/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, type: "CONTACT-US" }),
        });
        const emailSubject = "Tabla Cuisine - Contact Form Submission";
        const emailHtml = `
          <p><strong>First Name:</strong> ${values.firstName}</p>
          <p><strong>Last Name:</strong> ${values.lastName}</p>
          <p><strong>Email:</strong> ${values.email}</p>
          <p><strong>Phone:</strong> ${values.phone}</p>
          <p><strong>Franchise Type:</strong> ${values.franchiseType}</p>
          <p><strong>Message:</strong> ${values.message}</p>
          <p><strong>URL:</strong> ${currentUrl || "https://www.tablafranchise.com"}</p>
        `;
        const baseEmailBody = {
          emailFrom: Email_From,
          object: {
            subject: emailSubject,
            html: emailHtml,
          },
        };
        const emailPromises = [
          fetch(Email_api, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...baseEmailBody,
              emailTo: "info@tablacuisine.com",
            }),
          }),
          
          fetch(Email_api, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...baseEmailBody,
              emailTo: "sales@tablafranchise.com",
            }),
          }),
        ];

        // Execute both email sending promises
        const emailResponses = await Promise.all(emailPromises);
        const allEmailsSuccessful = emailResponses.every(
          (res) => res.ok
        );

        if (allEmailsSuccessful) {
          setShowSnackbar(true);
          formik.resetForm();

          setTimeout(() => {
            setShowSnackbar(false);
            router.push("/thankyou");
          }, 2500);
        } else {
            emailResponses.forEach((res, index) => {
                if (!res.ok) {
                    console.error(`Email API call ${index + 1} failed with status: ${res.status}`);
                }
            });
             // Optionally throw an error or handle failure
             throw new Error("One or more emails failed to send.");
        }
      } catch (error) {
        console.error("Form submission failed:", error);
      } finally {
        setSubmitForm(false);
      }
    },
  });

  return (
    <>
      <form
        onSubmit={formik.handleSubmit}
        className="p-10 sm:p-12 flex flex-col gap-7"
        noValidate
        aria-label="Franchise Contact Form"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Get in Touch
          </h2>
          <p className="text-gray-600">
            Questions? Proposals? We’d love to hear from you. Send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <TextField
            id="firstName"
            label="First Name"
            fullWidth
            size="small"
            aria-required="true"
            {...formik.getFieldProps("firstName")}
            error={formik.touched.firstName && Boolean(formik.errors.firstName)}
            helperText={formik.touched.firstName && formik.errors.firstName}
          />
          <TextField
            id="lastName"
            label="Last Name"
            fullWidth
            size="small"
            aria-required="true"
            {...formik.getFieldProps("lastName")}
            error={formik.touched.lastName && Boolean(formik.errors.lastName)}
            helperText={formik.touched.lastName && formik.errors.lastName}
          />
          <TextField
            id="email"
            label="Email"
            type="email"
            fullWidth
            size="small"
            aria-required="true"
            {...formik.getFieldProps("email")}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField
            id="phone"
            label="Phone"
            type="tel"
            fullWidth
            size="small"
            aria-required="true"
            {...formik.getFieldProps("phone")}
            error={formik.touched.phone && Boolean(formik.errors.phone)}
            helperText={formik.touched.phone && formik.errors.phone}
          />
        </div>

        <FormControl component="fieldset" className="mt-2">
          <FormLabel
            component="legend"
            className="text-gray-900 font-medium"
            id="franchiseTypeLabel"
          >
            What type of franchise?
          </FormLabel>
          <RadioGroup
            aria-labelledby="franchiseTypeLabel"
            row
            {...formik.getFieldProps("franchiseType")}
            onChange={formik.handleChange}
            value={formik.values.franchiseType}
            name="franchiseType"
          >
            <FormControlLabel
              className="text-black"
              value="Franchise"
              control={<Radio />}
              label="FastCasual"
            />
            <FormControlLabel
              className="text-black"
              value="Partnership"
              control={<Radio />}
              label="FineDining"
            />
          </RadioGroup>
          {formik.touched.franchiseType && formik.errors.franchiseType && (
            <p className="text-sm text-red-600 mt-1" role="alert">
              {formik.errors.franchiseType}
            </p>
          )}
        </FormControl>

        <TextField
          id="message"
          label="Message"
          fullWidth
          multiline
          rows={5}
          size="small"
          aria-required="true"
          {...formik.getFieldProps("message")}
          error={formik.touched.message && Boolean(formik.errors.message)}
          helperText={formik.touched.message && formik.errors.message}
        />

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
          {isSubmitForm ? "Submitting..." : "Send Message"}
        </Button>
      </form>

      {showSnackbar && <SnackbarAlert message="Message sent successfully!" />}
    </>
  );
};

export default FormClient;

//adding this for the testing purpose only