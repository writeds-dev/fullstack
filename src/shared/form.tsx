"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PhoneNumberUtil, PhoneNumberFormat } from "google-libphonenumber"; // Added PhoneNumberFormat
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  FormHelperText,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import SnackbarAlert from "./alert"; // Assuming this path is correct

const phoneUtil = PhoneNumberUtil.getInstance();
const DEFAULT_REGION = "US"; // Assuming US numbers are expected. Change if targeting a different country/region.

// Phone number validation schema with better error handling
const phoneValidationSchema = Yup.string()
  .required("Phone number is required")
  .test("is-valid-phone", "Invalid phone number or format", (value) => {
    if (!value) return false;
    try {
      // Trying to parse assuming the default region (e.g., US)
      const parsedNumber = phoneUtil.parseAndKeepRawInput(value, DEFAULT_REGION);
      
      // Check if it's a valid number for any country, or specifically for the default region
      return phoneUtil.isValidNumber(parsedNumber) || phoneUtil.isPossibleNumber(parsedNumber);
    } catch (error) {
      // console.error("Phone number parsing error:", error); // Keep this for debugging if needed
      return false; // Invalid format
    }
  });

export default function Form() {
  const router = useRouter();

  const [showSnackbar, setShowSnackbar] = useState(false);
  const [isSubmitForm, setSubmitForm] = useState(false);

  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  useEffect(() => {
    // Session storage logic for initial URL tracking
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
      existingRestaurant: "",
      spaceAvailable: "",
      lookingForFinancing: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: phoneValidationSchema, // Using the refined validation schema
      location: Yup.string().required("Location is required"),
      restaurantManagementExperience: Yup.string().required(
        "Restaurant Experience field is required"
      ),
      fundsAvailable: Yup.string().required("Funds field is required"),
      existingRestaurant: Yup.string().required(
        "Existing Restaurant field is required"
      ),
      spaceAvailable: Yup.string().required(
        "Space Availability field is required"
      ),
      lookingForFinancing: Yup.string().required(
        "Financing field is required"
      ),
    }),
    onSubmit: async (values, form) => {
      setSubmitForm(true); 
      let parsedNumberDetails: { dialCode: number, iso2: string, country: string } | null = null;

      try {
        const parsed = phoneUtil.parseAndKeepRawInput(values.phone, DEFAULT_REGION);
        if (phoneUtil.isValidNumber(parsed)) {
            parsedNumberDetails = {
                dialCode: parsed.getCountryCode() || 0,
                iso2: phoneUtil.getRegionCodeForNumber(parsed) || DEFAULT_REGION,
                country: phoneUtil.getRegionCodeForNumber(parsed) || DEFAULT_REGION, 
            };
        }

        const apiData = {
          name: { firstName: values.name },
          contact: {
            email: values.email,
            phone: {
              dialCode: parsedNumberDetails?.dialCode || 1, 
              iso2: parsedNumberDetails?.iso2 || DEFAULT_REGION,
              country: parsedNumberDetails?.country || DEFAULT_REGION,
              number: values.phone,
            },
          },
          subFields: {
            address: values.location, 
            restaurantExperience: values.restaurantManagementExperience,
            fundsAvailable: values.fundsAvailable,
            existingRestaurant: values.existingRestaurant,
            spaceAvailable: values.spaceAvailable,
            lookingforFinancing: values.lookingForFinancing,
            url: currentUrl,
          },
        }
        const queryResponse = await axios.post("https://api.tablacuisine.com/api/website/query", {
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
          <p><strong>Existing Restaurant Ready for Conversion:</strong> ${values?.existingRestaurant}</p>
          <p><strong>Space Available & Plan to Open within 90 Days:</strong> ${values?.spaceAvailable}</p>
          <p><strong>Looking for Financing:</strong> ${values?.lookingForFinancing}</p>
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
              subject: emailSubject,
            },
          };
          return axios.post(newEmailApiUrl, payload, {
            headers: { "Content-Type": "application/json" },
          });
        };
        const emailPromises = [
          sendEmail("sales@tablafranchise.com"),
          sendEmail("info@tablacuisine.com")
        ];

        const [salesEmailResponse, infoEmailResponse] = await Promise.all(emailPromises);
        if (
          queryResponse.status >= 200 && queryResponse.status < 300 &&
          salesEmailResponse.status >= 200 && salesEmailResponse.status < 300 &&
          infoEmailResponse.status >= 200 && infoEmailResponse.status < 300
        ) {
          setShowSnackbar(true);
          form.resetForm();
          router.push("/thankyou");
        } else {
          console.error(
            "API or Email calls returned non-success status. Query status:",
            queryResponse.status,
            "Sales status:",
            salesEmailResponse.status,
            "Info status:",
            infoEmailResponse.status
          );
        }
      } catch (error) {
        console.error("Form submission error:", error);
      } finally {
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

          <div className="grid grid-cols-1 gap-4 mt-3">
            <FormControl
              fullWidth
              size="small"
              error={
                formik.touched.restaurantManagementExperience &&
                Boolean(formik.errors.restaurantManagementExperience)
              }
            >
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
              {formik.touched.restaurantManagementExperience &&
                formik.errors.restaurantManagementExperience && (
                  <FormHelperText>
                    {formik.errors.restaurantManagementExperience}
                  </FormHelperText>
                )}
            </FormControl>

            <FormControl
              fullWidth
              size="small"
              error={
                formik.touched.fundsAvailable &&
                Boolean(formik.errors.fundsAvailable)
              }
            >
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
              {formik.touched.fundsAvailable &&
                formik.errors.fundsAvailable && (
                  <FormHelperText>
                    {formik.errors.fundsAvailable}
                  </FormHelperText>
                )}
            </FormControl>
          </div>
        
          <div className="grid grid-cols-1 gap-4 mt-3">
            <FormControl
              fullWidth
              size="small"
              error={
                formik.touched.existingRestaurant &&
                Boolean(formik.errors.existingRestaurant)
              }
            >
              <InputLabel
                id="existing-restaurant-label"
                style={{ color: "rgb(64, 64, 64)" }}
              >
                Do you have an existing restaurant ready for conversion?
              </InputLabel>
              <Select
                labelId="existing-restaurant-label"
                id="existing-restaurant-select"
                label="Do you have an existing restaurant ready for conversion?"
                {...formik.getFieldProps("existingRestaurant")}
                onChange={formik.handleChange}
              >
                <MenuItem value="Yes">Yes</MenuItem>
                <MenuItem value="No">No</MenuItem>
              </Select>
              {formik.touched.existingRestaurant &&
                formik.errors.existingRestaurant && (
                  <FormHelperText>
                    {formik.errors.existingRestaurant}
                  </FormHelperText>
                )}
            </FormControl>

            <FormControl
              fullWidth
              size="small"
              error={
                formik.touched.spaceAvailable &&
                Boolean(formik.errors.spaceAvailable)
              }
            >
              <InputLabel
                id="space-available-label"
                style={{ color: "rgb(64, 64, 64)" }}
              >
                Space available and operational in the next 90 days?
              </InputLabel>
              <Select
                labelId="space-available-label"
                id="space-available-select"
                label="Do you have a space available and plan to open within the next 90 days?"
                {...formik.getFieldProps("spaceAvailable")}
                onChange={formik.handleChange}
              >
                <MenuItem value="Yes">Yes</MenuItem>
                <MenuItem value="No">No</MenuItem>
              </Select>
              {formik.touched.spaceAvailable &&
                formik.errors.spaceAvailable && (
                  <FormHelperText>
                    {formik.errors.spaceAvailable}
                  </FormHelperText>
                )}
            </FormControl>

            <FormControl
              fullWidth
              size="small"
              error={
                formik.touched.lookingForFinancing &&
                Boolean(formik.errors.lookingForFinancing)
              }
            >
              <InputLabel
                id="financing-label"
                style={{ color: "rgb(64, 64, 64)" }}
              >
                Are you looking for financing?
              </InputLabel>
              <Select
                labelId="financing-label"
                id="financing-select"
                label="Are you looking for financing?"
                {...formik.getFieldProps("lookingForFinancing")}
                onChange={formik.handleChange}
              >
                <MenuItem value="Yes">Yes</MenuItem>
                <MenuItem value="No">No</MenuItem>
              </Select>
              {formik.touched.lookingForFinancing &&
                formik.errors.lookingForFinancing && (
                  <FormHelperText>
                    {formik.errors.lookingForFinancing}
                  </FormHelperText>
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

      {/* SnackbarAlert will only show if submission was successful and before redirection */}
      {showSnackbar && <SnackbarAlert message="Query Sent Successfully!" />}
    </div>
  );
}