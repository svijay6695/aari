import { useNavigate, useLocation } from "react-router-dom";

export default function ThankYou() {
  const navigate = useNavigate();
  const location = useLocation();
  const regNo = location.state?.regNo;

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-8 rounded-xl shadow text-center">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          🎉 Registered Successfully!
        </h1>
        {regNo && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-500 mb-1">Your Registration Number</p>
            <p className="text-2xl font-bold text-blue-600">{regNo}</p>
            <p className="text-xs text-gray-400 mt-1">Please save this for future reference</p>
          </div>
        )}
        <p className="mb-6">Contact Us:  9047090595</p>
        <button
          onClick={() => navigate("/")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
