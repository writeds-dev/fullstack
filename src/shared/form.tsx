"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PhoneNumberUtil } from "google-libphonenumber";
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import SnackbarAlert from "./alert";
const phoneUtil = PhoneNumberUtil.getInstance();
export default function Form() {
  const router = useRouter();

  const [showSnackbar, setShowSnackbar] = useState(false);
  const [isSubmitForm, setSubmitForm] = useState(false);

  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!sessionStorage.getItem("initial_url")) {
      sessionStorage.setItem("initial_url", window.location.href);
    }
    const url = sessionStorage.getItem("initial_url");
    setCurrentUrl(url || "https://www.tablafranchise.com");
  }, []);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      location: "",
      restaurantManagementExperience: "",
      fundsAvailable: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .required("Phone number is required")
        .test("is-valid-phone", "Invalid phone number", (value) => {
          if (!value) return false;
          try {
            const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US");
            return phoneUtil.isValidNumber(parsedNumber);
          } catch (error) {
            console.error("Phone number parsing error:", error);
            return false;
          }
        }),
      location: Yup.string().required("Location is required"),
      restaurantManagementExperience: Yup.string().required(
        "Restaurant field Experience is required"
      ),
      fundsAvailable: Yup.string().required("Funds field is required"),
    }),
    onSubmit: async (values, form) => {
      try {
        setSubmitForm(true);

        const apiData = {
          name: { firstName: values.name },
          contact: {
            email: values.email,
            phone: {
              dialCode: 0, 
              iso2: "string", 
              country: "string",
              number: values.phone,
            },
          },
          subFields: {
            address: values.location,
            restaurantManagementExperience:
              values.restaurantManagementExperience,
            fundsAvailable: values.fundsAvailable,
            url: currentUrl,
          },
        };
        await axios.post("https://api.tablacuisine.com/api/website/query", {
          ...apiData,
          type: "FRANCHISE-SIGNUP",
        });
        const emailSubject = "Tabla Cuisine - Franchise Form Submission";
        const emailHtml = `
          <p><strong>Name:</strong> ${values?.name}</p>
          <p><strong>Email ID:</strong> ${values?.email}</p>
          <p><strong>Phone Number:</strong> ${values?.phone}</p>
          <p><strong>Location:</strong> ${values?.location}</p>
          <p><strong>Restaurant Management Experience:</strong> ${values?.restaurantManagementExperience}</p>
          <p><strong>Funds Available:</strong> ${values?.fundsAvailable}</p>
          <p><strong>URL:</strong> ${currentUrl}</p>
        `;

        const newEmailApiUrl = "https://api.gourmetchefsglobal.com/api/email/send";
        const emailFrom = "events@tablacuisine.com";

        const sendEmail = async (emailTo: string) => {
            const payload = {
                emailTo: emailTo,
                emailFrom: emailFrom,
                object: {
                    html: emailHtml,
                    subject: emailSubject
                }
            };
            return axios.post(newEmailApiUrl, payload, {
                headers: { 'Content-Type': 'application/json' }
            });
        };
        const salesEmailResponse = await sendEmail("sales@tablafranchise.com")
        const infoEmailResponse = await sendEmail("info@tablacuisine.com");

        setSubmitForm(false);
        if (
            salesEmailResponse.status >= 200 && salesEmailResponse.status < 300 &&
            infoEmailResponse.status >= 200 && infoEmailResponse.status < 300
        ) {
          setShowSnackbar(true);
          form.resetForm();
          router.push("/thankyou");
        } else {
          console.error("Email API calls returned non-success status. Sales status:", salesEmailResponse.status, "Info status:", infoEmailResponse.status);
        }
      } catch (error) {
        console.error("Form submission error:", error);
        setSubmitForm(false);
      }
    },
  });

  return (
    <div
      className="form-area min text-black h-full"
      id="home-form"
      style={{ maxWidth: "100%", overflowX: "hidden" }}
    >
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box
          component="form"
          onSubmit={formik.handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "100%",
            height: "100%",
            mx: "auto",
            p: 3,
            borderRadius: 3,
            backgroundColor: "#fff",
            boxShadow: 3,
            color: "black",
          }}
        >
          <div>
            <h2
              style={{
                color: "#9B1B1B",
                fontWeight: "700",
                fontSize: "25px",
                textTransform: "uppercase",
                textAlign: "center",
                letterSpacing: "0.08em",
                marginBottom: 12,
              }}
            >
              Take the first step
            </h2>
            <div
              style={{
                width: 60,
                height: 3,
                backgroundColor: "#9B1B1B",
                margin: "0 auto 20px auto",
                borderRadius: 1,
              }}
            ></div>
          </div>

          {/* Responsive two-column grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label="Name"
              variant="outlined"
              fullWidth
              {...formik.getFieldProps("name")}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              size="small"
            />
            <TextField
              label="Email"
              variant="outlined"
              fullWidth
              {...formik.getFieldProps("email")}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              size="small"
            />
            <TextField
              label="Phone Number"
              variant="outlined"
              fullWidth
              {...formik.getFieldProps("phone")}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
              size="small"
            />
            <TextField
              label="Location"
              variant="outlined"
              fullWidth
              {...formik.getFieldProps("location")}
              error={formik.touched.location && Boolean(formik.errors.location)}
              helperText={formik.touched.location && formik.errors.location}
              size="small"
            />
          </div>

          {/* Full width selects with smaller spacing */}
          <div className="grid grid-cols-1 gap-4 mt-3">
            <FormControl fullWidth size="small" error={formik.touched.restaurantManagementExperience && Boolean(formik.errors.restaurantManagementExperience)}>
              <InputLabel
                id="restaurant-exp-label"
                style={{ color: "rgb(64, 64, 64)" }}
              >
                Do You have Restaurant Management Experience?
              </InputLabel>
              <Select
                labelId="restaurant-exp-label"
                id="restaurant-exp-select"
                label="Do You have Restaurant Management Experience?"
                {...formik.getFieldProps("restaurantManagementExperience")}
                onChange={formik.handleChange}
              >
                <MenuItem value="Yes">Yes</MenuItem>
                <MenuItem value="No">No</MenuItem>
              </Select>
               {formik.touched.restaurantManagementExperience && formik.errors.restaurantManagementExperience && (
                  <p style={{ color: '#d32f2f', fontSize: '0.75rem', marginLeft: '14px', marginTop: '3px' }}>
                    {formik.errors.restaurantManagementExperience}
                  </p>
              )}
            </FormControl>

            <FormControl fullWidth size="small" error={formik.touched.fundsAvailable && Boolean(formik.errors.fundsAvailable)}>
              <InputLabel
                id="funds-label"
                style={{ color: "rgb(64, 64, 64)" }}
              >
                Funds available for investment
              </InputLabel>
              <Select
                labelId="funds-label"
                id="funds-select"
                label="Funds available for investment"
                {...formik.getFieldProps("fundsAvailable")}
                onChange={formik.handleChange}
              >
                <MenuItem value="$25,000">Liquidity: $25,000</MenuItem>
                <MenuItem value="$50,000">Liquidity: $50,000</MenuItem>
                <MenuItem value="$100,000+">Liquidity: $100,000+</MenuItem>
              </Select>
              {formik.touched.fundsAvailable && formik.errors.fundsAvailable && (
                  <p style={{ color: '#d32f2f', fontSize: '0.75rem', marginLeft: '14px', marginTop: '3px' }}>
                    {formik.errors.fundsAvailable}
                  </p>
              )}
            </FormControl>
          </div>

          <Button
            disabled={isSubmitForm}
            type="submit"
            variant="contained"
            sx={{
              mt: 3,
              backgroundColor: "#9B1B1B",
              borderRadius: 4,
              height: 48,
              fontWeight: "bold",
              fontSize: "16px",
              "&:hover": {
                backgroundColor: "#7a1515",
              },
            }}
          >
            {isSubmitForm ? "Submitting..." : "Submit"}
          </Button>
        </Box>
      </LocalizationProvider>

      {showSnackbar && <SnackbarAlert message="Query Sent Successfully!" />}
    </div>
  );
}