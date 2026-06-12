import { useEffect, useState } from "react";

export default function Dashboard() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // GENERATE BUTTON LOADING
  const [generatingRow, setGeneratingRow] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);



  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbyZsViAyY7tBk3K5rjM-CCRTCqb-3JR0p0TItxGKIcaYmLw-QmTnfF3FFUlqaluX5LI/exec";


  /* =========================================
     FETCH STUDENTS
  ========================================= */

  useEffect(() => {

    fetch(SCRIPT_URL)

      .then((res) => res.json())

      .then((data) => {

        console.log(data);

        setStudents(data);

      })

      .catch((error) => {

        console.error(error);

      })

      .finally(() => {

        setLoading(false);
    });
      

  }, []);



  /* =========================================
     PAGE LOADER
  ========================================= */

  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gray-100">

        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center gap-3">

          {/* Spinner */}
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

          <p className="text-lg font-semibold text-gray-700">
            Loading Students...
          </p>

        </div>

      </div>

    );
  }



  /* =========================================
     MAIN UI
  ========================================= */

  return (

    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Title */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Student List
      </h1>



      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">

        <table className="w-full border-collapse">

          {/* Header */}
          <thead className="bg-blue-500 text-white">

            <tr>

              <th className="p-3">
                Reg No
              </th>

              <th className="p-3">
                Name
              </th>

              

              <th className="p-3">
                Course
              </th>


              <th className="p-3">
                Payment
              </th>

              <th className="p-3">
                Payment Method
              </th>

              <th className="p-3">
                Full Payment
              </th>

              <th className="p-3">
                Installment 1
              </th>

              <th className="p-3">
                Installment 2
              </th>

              <th className="p-3">
                Invoice
              </th>

              {/* <th className="p-3">
                Invoice
              </th> */}

            </tr>

          </thead>



          {/* TABLE BODY */}

          <tbody>

            {students.map((student, index) => (

              <tr
                key={index}
                className={`
                  text-center
                  border-b
                  hover:bg-gray-50
                `}
              >

                {/* REG NO */}

                <td className="p-3 font-mono font-semibold text-blue-600">
                  {student["RegNo"] || "-"}
                </td>



                {/* NAME */}

                <td className="p-3">
                  {student.Name}
                </td>





                {/* COURSE */}

                <td className="p-3">
                  {student.Courses}
                </td>



                {/* PAYMENT */}

                <td className="p-3">
                  {student.Payment}
                </td>



                {/* PHONE */}

                <td className="p-3">
                  {student.PaymentType}
                </td>


                {/* FULL PAYMENT */}

                <td className="p-3 font-semibold text-green-600">

                  {student["Full_Payment"]
                    ? `₹${student["Full_Payment"]}`
                    : "-"}

                </td>



                {/* INSTALLMENT 1 */}

                <td className="p-3">

                  {student["Installment_1"]
                    ? `₹${student["Installment_1"]}`
                    : "-"}

                </td>



                {/* INSTALLMENT 2 */}

                <td className="p-3">

                  {student["Installment_2"]
                    ? `₹${student["Installment_2"]}`
                    : "-"}

                </td>



                {/* GENERATE BUTTON */}

                <td className="p-3">

                  {(
                    student["Full_Payment"] ||
                    student["Installment_1"] ||
                    student["Installment_2"]
                  ) ? (

                    <button

                      onClick={async () => {

                        try {

                            setGeneratingRow(student.rowNumber);
                          
                            await fetch(
                                `${SCRIPT_URL}?action=invoice&row=${student.rowNumber}`
                              );
                          
                          
                          } catch (error) {
                          
                            console.error(error);
                          
                          } finally {
                          
                            setGeneratingRow(null);
                            setShowSuccess(true);
                              
                          
                            setTimeout(() => {
                              setShowSuccess(false);
                            }, 3000);

                          
                          }

                      }}



                      disabled={
                        generatingRow === student.rowNumber
                      }



                      className={`
                        text-white
                        px-4
                        py-2
                        rounded-lg

                        ${
                          generatingRow === student.rowNumber
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-500 hover:bg-blue-600"
                        }
                      `}
                    >

                      {generatingRow === student.rowNumber
                        ? "Loading."
                        : "Download"}

                    </button>

                  ) : (

                    <span className="text-gray-400 font-medium">
                      Pending
                    </span>

                  )}

                </td>



                {/* OPEN INVOICE */}

                {/* <td className="p-3">

                  {student["Invoice_URL"] ? (

                    <a
                      href={student["Invoice_URL"]}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        bg-green-500
                        hover:bg-green-600
                        text-white
                        px-4
                        py-2
                        rounded-lg
                        inline-block
                      "
                    >
                      Open
                    </a>

                  ) : (

                    <button
                      disabled
                      className="
                        bg-gray-300
                        cursor-not-allowed
                        text-white
                        px-4
                        py-2
                        rounded-lg
                      "
                    >
                      Open
                    </button>

                  )}

                </td> */}

              </tr>

            ))}

          </tbody>

        </table>

      </div>


{showSuccess && (
  <div
    className="
      fixed
      top-5
      right-5
      bg-green-500
      text-white
      px-5
      py-3
      rounded-xl
      shadow-lg
      animate-bounce
      z-50
    "
  >
    ✅ Successfully stored in Google Drive
  </div>
)}

    </div>

  );
}