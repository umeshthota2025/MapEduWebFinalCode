import * as yup from 'yup';

const validationSchema = yup.object().shape({
  prefix: yup.string()
      .required("Prefix is required"),
    firstName: yup.string()
      .required("First Name is required")
      .min(2, "First Name must be at least 2 characters")
      .max(50, "First Name can't exceed 50 characters"),
    lastName: yup.string()
      .required("Last Name is required")
      .min(2, "Last Name must be at least 2 characters")
      .max(50, "Last Name can't exceed 50 characters"),
    emailId: yup.string()
      .email("Invalid Email format")
      .required("Email is required"),
    contactNumber1: yup.string()
      .matches(/^[0-9]{10}$/, "Contact Number must be 10 digits")
      .required("Contact Number is required"),
    dateofBirth: yup.date()
      .required("Date of Birth is required")
      .nullable()
      .typeError("Invalid Date"),
    workEmail: yup.string()
      .email("Invalid Email format")
      .required("Work Email is required"),
    joiningDate: yup.date()
      .required("Joining Date is required")
      .nullable()
      .typeError("Invalid Date"),
    hno: yup.string()
      .required("House Number is required"),
    city: yup.string()
      .required("City is required"),
    state: yup.string()
      .required("State is required"),
    bloodGroup: yup.string()
      .required("Blood Group is required"),
    nationality: yup.string()
      .required("Nationality is required"),
    gender: yup.string()
      .required("Gender is required"),
  
});

export default validationSchema;
