import { useEffect, useState } from "react";

function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");

  const fetchApplications = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/admin/applications"
      );

      const data = await response.json();

      if (response.ok) {
        setApplications(data);
      } else {
        setMessage(data.message || "Failed to fetch applications");
      }
    } catch (error) {
      console.error("Admin Error:", error);
      setMessage("Cannot connect to server.");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/admin/applications/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(`Application ${status} successfully!`);

        setApplications((previousApplications) =>
          previousApplications.map((application) =>
            application._id === id
              ? { ...application, status: status }
              : application
          )
        );
      } else {
        setMessage(data.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Update Status Error:", error);
      setMessage("Cannot connect to server.");
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>👨‍💼 Admin Dashboard</h1>

      <p>
        Manage all submitted loan applications here.
      </p>

      {message && (
        <p className="auth-message">
          {message}
        </p>
      )}

      {applications.length === 0 ? (
        <p>No loan applications found.</p>
      ) : (
        applications.map((application, index) => (
          <div
            key={application._id}
            className="application-card"
          >
            <h2>Application #{index + 1}</h2>

            <p>
              <strong>Name:</strong> {application.name}
            </p>

            <p>
              <strong>Email:</strong> {application.email}
            </p>

            <p>
              <strong>Loan Type:</strong>{" "}
              {application.loanType}
            </p>

            <p>
              <strong>Amount:</strong> ₹{application.amount}
            </p>

            <p>
              <strong>Purpose:</strong>{" "}
              {application.purpose}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {application.status || "Pending"}
            </p>

            <div className="admin-buttons">
              <button
                onClick={() =>
                  updateStatus(
                    application._id,
                    "Approved"
                  )
                }
              >
                ✅ Approve
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    application._id,
                    "Rejected"
                  )
                }
              >
                ❌ Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;