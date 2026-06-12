import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/svaarilogo.png"

export default function App() {

    const navigate = useNavigate();
    const [photoPreview, setPhotoPreview] = useState(null);

  const validate = (values) => {
    const errors = {};
    

    if (!values.name) errors.name = "Name is required";
    if (!values.fatherName) errors.fatherName = "Father name is required";

    if (!values.phone) {
      errors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(values.phone)) {
      errors.phone = "Enter valid 10 digit number";
    }

    if (!values.address) errors.address = "Address is required";

    if (!values.aadhar) {
      errors.aadhar = "Aadhar is required";
    } else if (!/^\d{12}$/.test(values.aadhar)) {
      errors.aadhar = "Enter valid 12 digit Aadhar";
    }

    // if (!values.photo) {
    //     errors.photo = "Passport photo is required";
    //   }
    if (values.courses.length === 0)
      errors.courses = "Select at least one course";

    if (!values.mode) errors.mode = "Select mode";
    if (!values.batch) errors.batch = "Select batch";
    if (!values.timeSlot) errors.timeSlot = "Select time slot";
    if (!values.payment) errors.payment = "Select Payment Method";
    if (!values.paymentType) errors.paymentType = "Select Payment Type";
    

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      fatherName: "",
      phone: "",
      address: "",
      aadhar: "",
      courses: [],
      mode: "",
      batch: "",
      timeSlot: "",
      payment: "",
      paymentType: "",
      photo: null,
  

    },
    validate,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values, { setFieldError }) => {
        try {
          const response = await fetch("https://script.google.com/macros/s/AKfycbyZsViAyY7tBk3K5rjM-CCRTCqb-3JR0p0TItxGKIcaYmLw-QmTnfF3FFUlqaluX5LI/exec", {
            method: "POST",
            body: JSON.stringify(values),
          });
          const result = await response.json();

          if (result.status === "duplicate") {
            setFieldError("phone", "This phone number is already registered");
            return;
          }

          navigate("/success", { replace: true, state: { regNo: result.regNo } });
        } catch (error) {
          console.error(error);
          navigate("/success", { replace: true });
        }
      }
  });

  return (

    <div className="min-h-screen flex items-center justify-center bg-transparent md:bg-blue-500">
  <div
  className="
    max-w-2xl
    w-full
    bg-white
    shadow-none md:shadow
    rounded-xl
    h-[100vh]
    md:h-[90vh]
    flex
    flex-col
    overflow-hidden
  "
>
<div
  className="
    sticky
    top-0
    bg-white
    z-10
    border-b
    p-4
    md:border-b
  "
>

  <div className="flex justify-center">

    <img
      src={logo}
      alt="Logo"
      className="w-64 object-contain"
    />

  </div>

  <h1
    className="
      text-3xl
      font-bold
      text-center
      mt-2
    "
  >
    Course Registration
  </h1>

</div>

<div
  className="
    overflow-y-auto
    p-6
    flex-1
    
  "
>
        <form onSubmit={formik.handleSubmit} className="space-y-4">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
  
  {/* Name */}
  <div className="w-full">
    <input
      type="text"
      name="name"
      placeholder="Name"
      className="w-full border p-2 rounded"
      onChange={formik.handleChange}
      value={formik.values.name}
    />
    {formik.submitCount > 0 && formik.errors.name && (
      <p className="text-red-500 text-sm">{formik.errors.name}</p>
    )}
  </div>

  {/* Father Name */}
  <div className="w-full">
    <input
      type="text"
      name="fatherName"
      placeholder="Father / Husband Name"
      className="w-full border p-2 rounded"
      onChange={formik.handleChange}
      value={formik.values.fatherName}
    />
    {formik.submitCount > 0 && formik.errors.fatherName && (
      <p className="text-red-500 text-sm">{formik.errors.fatherName}</p>
    )}
  </div>

</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
      {/* Phone */}
      <div className="w-full">
          <input
  type="text"
  name="phone"
  placeholder="Phone Number"
  className="w-full border p-2 rounded"
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, ""); // remove non-digits
    formik.setFieldValue("phone", value);
  }}
  value={formik.values.phone}
  maxLength={10}
/>
{formik.submitCount > 0 && formik.errors.phone && (
    <p className="text-red-500 text-sm">{formik.errors.phone}</p>
  )}
          </div>

     

          {/* Aadhar */}
          <div className="w-full">
          <input
  type="text"
  name="aadhar"
  placeholder="Aadhar Number"
  className="w-full border p-2 rounded"
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, "");
    formik.setFieldValue("aadhar", value);
  }}
  value={formik.values.aadhar}
  maxLength={12}
/>
{formik.submitCount > 0 && formik.errors.aadhar && (
    <p className="text-red-500 text-sm">{formik.errors.aadhar}</p>
  )}
          </div>
    </div>




               {/* Address */}
               <div>
            <textarea
              name="address"
              placeholder="Address"
              className="w-full border p-2 rounded resize-none"
              onChange={formik.handleChange}
              value={formik.values.address}
            />
            {formik.submitCount > 0 && formik.errors.address && (
              <p className="text-red-500 text-sm">{formik.errors.address}</p>
            )}
          </div>

          {/* Passport Size Photo */}

 {/* <div className="col-span-2">

<label className="block mb-2 font-semibold text-gray-700">
  Passport Size Photo
</label>

<div className="flex items-center gap-4">



  <div
    className="
      w-28
      h-32
      border-2
      border-dashed
      border-gray-300
      rounded-lg
      overflow-hidden
      flex
      items-center
      justify-center
      bg-gray-50
    "
  >

    {photoPreview ? (

      <img
        src={photoPreview}
        alt="Preview"
        className="w-full h-full object-cover"
      />

    ) : (

      <span className="text-xs text-gray-400 text-center px-2">
        Photo Preview
      </span>

    )}

  </div>





  <div>

    <input
      type="file"
      accept="image/*"

      onChange={(e) => {

        const file = e.target.files[0];

        if (file) {

          setPhotoPreview(
            URL.createObjectURL(file)
          );

          formik.setFieldValue(
            "photo",
            file
          );

        }

      }}

      className="
        block
        w-full
        text-sm
        text-gray-500
        file:mr-4
        file:py-2
        file:px-4
        file:rounded-lg
        file:border-0
        file:text-sm
        file:font-semibold
        file:bg-blue-50
        file:text-blue-700
        hover:file:bg-blue-100
      "
    />

    <p className="text-xs text-gray-400 mt-2">
      Upload passport size image
    </p>





    <p className="text-red-500 text-sm mt-1">
      {formik.submitCount > 0 &&
        formik.errors.photo}
    </p>

  </div>

</div>

</div>  */}
       

      


          {/* Courses */}
          <div>
            <label className="font-semibold">Courses:</label>
            <div className="flex flex-col md:flex-row gap-3">
              <label>
                <input
                  type="checkbox"
                  name="courses"
                  value="Aari"
                  onChange={formik.handleChange}
                />{" "}
                Aari
              </label>
              <label>
                <input
                  type="checkbox"
                  name="courses"
                  value="Tailoring"
                  onChange={formik.handleChange}
                />{" "}
                Tailoring
              </label>
              <label>
                <input
                  type="checkbox"
                  name="courses"
                  value="Fabric Painting"
                  onChange={formik.handleChange}
                />{" "}
                Fabric Painting
              </label>
              <label>
                <input
                  type="checkbox"
                  name="courses"
                  value="Brooches"
                  onChange={formik.handleChange}
                />{" "}
                Brooches
              </label>
              <label>
                <input
                  type="checkbox"
                  name="courses"
                  value="Embroidery Hoop Art"
                  onChange={formik.handleChange}
                />{" "}
                Embroidery Hoop Art
              </label>
            </div>
            {formik.submitCount > 0 && formik.errors.courses && (
              <p className="text-red-500 text-sm">{formik.errors.courses}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {/* Mode */}
          <div className="w-full">
            <label className="font-semibold">Mode:</label>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  name="mode"
                  value="Online"
                  onChange={formik.handleChange}
                />{" "}
                Online
              </label>
              <label>
                <input
                  type="radio"
                  name="mode"
                  value="Offline"
                  onChange={formik.handleChange}
                />{" "}
                Offline
              </label>
            </div>
            {formik.submitCount > 0 && formik.errors.mode && (
              <p className="text-red-500 text-sm">{formik.errors.mode}</p>
            )}
          </div>

          {/* Batch */}
          <div className="w-full">
            <label className="font-semibold">Batch:</label>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  name="batch"
                  value="Weekdays"
                  onChange={formik.handleChange}
                />{" "}
                Weekdays
              </label>
              <label>
                <input
                  type="radio"
                  name="batch"
                  value="Weekend"
                  onChange={formik.handleChange}
                />{" "}
                Weekend
              </label>
            </div>
            {formik.submitCount > 0 && formik.errors.batch && (
              <p className="text-red-500 text-sm">{formik.errors.batch}</p>
            )}
          </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {/* Time Slot */}
          <div className="w-full">
            <label className="font-semibold">Time Slot:</label>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  name="timeSlot"
                  value="Morning"
                  onChange={formik.handleChange}
                />{" "}
                Morning
              </label>
              <label>
                <input
                  type="radio"
                  name="timeSlot"
                  value="Afternoon"
                  onChange={formik.handleChange}
                />{" "}
                Afternoon
              </label>
            </div>
            {formik.submitCount > 0 && formik.errors.timeSlot && (
              <p className="text-red-500 text-sm">
                {formik.errors.timeSlot}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="font-semibold">Payment:</label>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Cash"
                  onChange={formik.handleChange}
                />{" "}
                Cash
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Gpay"
                  onChange={formik.handleChange}
                />{" "}
                Gpay
              </label>
            </div>
            {formik.submitCount > 0 && formik.errors.payment && (
              <p className="text-red-500 text-sm">
                {formik.errors.payment}
              </p>
            )}
          </div>
          </div>

          {/* Payment Type */}
          <div className="w-full">
            <label className="font-semibold">Payment Type:</label>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  name="paymentType"
                  value="Single"
                  onChange={formik.handleChange}
                />{" "}
                Single
              </label>
              <label>
                <input
                  type="radio"
                  name="paymentType"
                  value="Installment"
                  onChange={formik.handleChange}
                />{" "}
                Installment
              </label>
            </div>
            {formik.submitCount > 0 && formik.errors.paymentType && (
              <p className="text-red-500 text-sm">{formik.errors.paymentType}</p>
            )}
          </div>

          {/* Submit */}

 

         
        </form>
      
        </div>
        <div
  className="
    sticky
    bottom-0
    bg-white
    border-t
    p-4
    z-20
    rounded-b-xl
  "
>

  <button
    type="submit"
    onClick={formik.handleSubmit}
    disabled={formik.isSubmitting}
    className={`w-full text-white p-3 rounded-lg font-semibold text-lg ${
      formik.isSubmitting
        ? "bg-blue-400 cursor-not-allowed"
        : "bg-blue-500 hover:bg-blue-600"
    }`}
  >
    {formik.isSubmitting ? "Submitting..." : "Submit"}
  </button>

</div>
      </div>
    </div>



  );
}