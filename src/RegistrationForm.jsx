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
    if (!values.relationType) errors.relationType = "Select Father or Husband";
    if (!values.fatherName) errors.fatherName = "Name is required";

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
      relationType: "",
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
      <div className="max-w-2xl w-full bg-white shadow-none md:shadow rounded-xl h-[100vh] md:h-[90vh] flex flex-col overflow-hidden">

        {/* ── Header ── */}
        <div className="sticky top-0 bg-white z-10 border-b p-4">
          <div className="flex justify-center">
            <img src={logo} alt="Logo" className="w-64 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-center mt-2">Course Registration</h1>
        </div>

        {/* ── Scrollable Body ── */}
        <div className="overflow-y-auto p-6 flex-1">
          <form onSubmit={formik.handleSubmit} className="space-y-5">

            {/* Row 1 — Name */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                className="w-full border p-2 rounded"
                onChange={formik.handleChange}
                value={formik.values.name}
              />
              {formik.submitCount > 0 && formik.errors.name && (
                <p className="text-red-500 text-base mt-1">{formik.errors.name}</p>
              )}
            </div>

            {/* Row 2 — Relationship Type + Father/Husband Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Relationship Type */}
              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">
                  Relationship Type
                </label>
                <div className="flex gap-6 mt-1">
                  <label className="flex items-center gap-2 text-base text-gray-700">
                    <input
                      type="radio"
                      name="relationType"
                      value="Father"
                      onChange={formik.handleChange}
                      checked={formik.values.relationType === "Father"}
                    />
                    Father
                  </label>
                  <label className="flex items-center gap-2 text-base text-gray-700">
                    <input
                      type="radio"
                      name="relationType"
                      value="Husband"
                      onChange={formik.handleChange}
                      checked={formik.values.relationType === "Husband"}
                    />
                    Husband
                  </label>
                </div>
                {formik.submitCount > 0 && formik.errors.relationType && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.relationType}</p>
                )}
              </div>

              {/* Father / Husband Name */}
              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">
                  {formik.values.relationType
                    ? `${formik.values.relationType} Name`
                    : "Father / Husband Name"}
                </label>
                <input
                  type="text"
                  name="fatherName"
                  placeholder={
                    formik.values.relationType
                      ? `Enter ${formik.values.relationType.toLowerCase()} name`
                      : "Enter name"
                  }
                  className="w-full border p-2 rounded"
                  onChange={formik.handleChange}
                  value={formik.values.fatherName}
                />
                {formik.submitCount > 0 && formik.errors.fatherName && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.fatherName}</p>
                )}
              </div>

            </div>

            {/* Row 3 — Phone + Aadhar */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="10-digit mobile number"
                  className="w-full border p-2 rounded"
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    formik.setFieldValue("phone", value);
                  }}
                  value={formik.values.phone}
                  maxLength={10}
                />
                {formik.submitCount > 0 && formik.errors.phone && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">Aadhar Number</label>
                <input
                  type="text"
                  name="aadhar"
                  placeholder="12-digit Aadhar number"
                  className="w-full border p-2 rounded"
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    formik.setFieldValue("aadhar", value);
                  }}
                  value={formik.values.aadhar}
                  maxLength={12}
                />
                {formik.submitCount > 0 && formik.errors.aadhar && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.aadhar}</p>
                )}
              </div>

            </div>

            {/* Row 4 — Address */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-1">Address</label>
              <textarea
                name="address"
                placeholder="Enter full address"
                className="w-full border p-2 rounded resize-none"
                rows={3}
                onChange={formik.handleChange}
                value={formik.values.address}
              />
              {formik.submitCount > 0 && formik.errors.address && (
                <p className="text-red-500 text-base mt-1">{formik.errors.address}</p>
              )}
            </div>

            {/* Row 5 — Courses */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">Courses</label>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {["Aari", "Tailoring", "Fabric Painting", "Brooches", "Embroidery Hoop Art"].map((course) => (
                  <label key={course} className="flex items-center gap-2 text-base text-gray-700">
                    <input
                      type="checkbox"
                      name="courses"
                      value={course}
                      onChange={formik.handleChange}
                    />
                    {course}
                  </label>
                ))}
              </div>
              {formik.submitCount > 0 && formik.errors.courses && (
                <p className="text-red-500 text-base mt-1">{formik.errors.courses}</p>
              )}
            </div>

            {/* Row 6 — Mode + Batch */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">Mode</label>
                <div className="flex gap-6 mt-1">
                  {["Online", "Offline"].map((val) => (
                    <label key={val} className="flex items-center gap-2 text-base text-gray-700">
                      <input
                        type="radio"
                        name="mode"
                        value={val}
                        onChange={formik.handleChange}
                      />
                      {val}
                    </label>
                  ))}
                </div>
                {formik.submitCount > 0 && formik.errors.mode && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.mode}</p>
                )}
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">Batch</label>
                <div className="flex gap-6 mt-1">
                  {["Weekdays", "Weekend"].map((val) => (
                    <label key={val} className="flex items-center gap-2 text-base text-gray-700">
                      <input
                        type="radio"
                        name="batch"
                        value={val}
                        onChange={formik.handleChange}
                      />
                      {val}
                    </label>
                  ))}
                </div>
                {formik.submitCount > 0 && formik.errors.batch && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.batch}</p>
                )}
              </div>

            </div>

            {/* Row 7 — Time Slot + Payment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">Time Slot</label>
                <div className="flex gap-6 mt-1">
                  {["Morning", "Afternoon"].map((val) => (
                    <label key={val} className="flex items-center gap-2 text-base text-gray-700">
                      <input
                        type="radio"
                        name="timeSlot"
                        value={val}
                        onChange={formik.handleChange}
                      />
                      {val}
                    </label>
                  ))}
                </div>
                {formik.submitCount > 0 && formik.errors.timeSlot && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.timeSlot}</p>
                )}
              </div>

              <div>
                <label className="block text-base font-semibold text-gray-700 mb-1">Payment Method</label>
                <div className="flex gap-6 mt-1">
                  {["Cash", "Gpay"].map((val) => (
                    <label key={val} className="flex items-center gap-2 text-base text-gray-700">
                      <input
                        type="radio"
                        name="payment"
                        value={val}
                        onChange={formik.handleChange}
                      />
                      {val}
                    </label>
                  ))}
                </div>
                {formik.submitCount > 0 && formik.errors.payment && (
                  <p className="text-red-500 text-base mt-1">{formik.errors.payment}</p>
                )}
              </div>

            </div>

            {/* Row 8 — Payment Type */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-1">Payment Type</label>
              <div className="flex gap-6 mt-1">
                {["Single", "Installment"].map((val) => (
                  <label key={val} className="flex items-center gap-2 text-base text-gray-700">
                    <input
                      type="radio"
                      name="paymentType"
                      value={val}
                      onChange={formik.handleChange}
                    />
                    {val}
                  </label>
                ))}
              </div>
              {formik.submitCount > 0 && formik.errors.paymentType && (
                <p className="text-red-500 text-base mt-1">{formik.errors.paymentType}</p>
              )}
            </div>

          </form>
        </div>

        {/* ── Sticky Submit Button ── */}
        <div className="sticky bottom-0 bg-white border-t p-4 z-20 rounded-b-xl">
          <button
            type="submit"
            onClick={formik.handleSubmit}
            disabled={formik.isSubmitting}
            className={`w-full text-white p-3 rounded-lg font-semibold text-lg ${formik.isSubmitting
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