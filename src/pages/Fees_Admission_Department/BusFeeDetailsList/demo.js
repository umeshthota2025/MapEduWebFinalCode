import React, { useState } from "react";
import { TextField, Button, Container, Typography, Grid } from "@mui/material";

const BusFeeRegistrationForm = ({ baseUrl, orgId }) => {
  const [formData, setFormData] = useState({
    admissionNo: "",
    studentFirstName: "",
    studentLastName: "",
    fatherName: "",
    fatherPhone: "",
    address: "",
    gender: "",
    distance: "",
    feePayment: "",
    feeDue: "",
    busNumber: "",
    route: "",
    pickupAndDrop: "",
    phone: "",
    email: "",
  });
  const [searchError, setSearchError] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchStudentDetails = async () => {
    if (!formData.admissionNo) return;

    try {
      setSearchError("");
      setIsSearching(true);

      const response = await fetch(
        `${baseUrl}/api/admission/getAllStudentsDetails/${formData.admissionNo}/${orgId}`
      );

      const data = await response.json();

      if (response.ok && data) {
        setFormData((prevFormData) => ({
          ...prevFormData,
          studentFirstName: data.firstName || "",
          studentLastName: data.lastName || "",
          fatherName:
            data.fathersFirstName + " " + (data.fathersLastName || ""),
          fatherPhone: data.fathersPhone || "",
          address: data.address || "",
          gender: data.gender || "",
          distance: data.distance || "",
          feePayment: data.feePayment || "",
          feeDue: data.feeDue || "",
          busNumber: data.busNumber || "",
          route: data.route || "",
          pickupAndDrop: data.pickupAndDrop || "",
          phone: data.phone || "",
          email: data.email || "",
        }));
      } else {
        setSearchError("No record found for this Admission No.");
      }
    } catch (error) {
      setSearchError("Error fetching student details.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <Container>
      <Typography variant="h5" gutterBottom>
        Bus Fee Registration Form
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Enter Admission No"
            name="admissionNo"
            value={formData.admissionNo}
            onChange={handleInputChange}
            onBlur={fetchStudentDetails}
            error={!!searchError}
            helperText={searchError}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="First Name"
            value={formData.studentFirstName}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Last Name"
            value={formData.studentLastName}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Father's Name"
            value={formData.fatherName}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Father's Phone"
            value={formData.fatherPhone}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Address"
            value={formData.address}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Gender"
            value={formData.gender}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Distance"
            value={formData.distance}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Fee Payment"
            value={formData.feePayment}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Fee Due"
            value={formData.feeDue}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Bus Number"
            value={formData.busNumber}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Route" value={formData.route} disabled />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Pickup & Drop"
            value={formData.pickupAndDrop}
            disabled
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Phone" value={formData.phone} disabled />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Email" value={formData.email} disabled />
        </Grid>
      </Grid>
      <Button variant="contained" color="primary" sx={{ mt: 2 }}>
        Submit
      </Button>
    </Container>
  );
};

export default BusFeeRegistrationForm;
