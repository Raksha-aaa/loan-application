import { useEffect, useState } from "react";

function LoanStatus() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
          setMessage("Please login to check your loan status.");
          return;
        }

        const user = JSON.parse(storedUser);

        const response = await fetch(
          `http://localhost:5000/applications/${user.id}`
        );

        const data = await response.json();

        if (response.ok) {
          setApplications(data);
        } else {
          setMessage(
            data.message || "Failed to fetch loan status."
          );
        }
      } catch (error) {
        console.error("Loan Status Error:", error);
        setMessage("Cannot connect to server.");
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="applications-page">
      <h1>📊 Loan Status</h1>

      <p>
        Check the current status of your loan applications.
      </p>

      {message && (
        <p className="auth-message">
          {message}
        </p>
      )}

      {applications.length === 0 && !message ? (
        <p>No loan applications found.</p>
      ) : (
        applications.map((application, index) => (
          <div
            key={application._id}
            className="application-card"
          >
            <h2>Application #{index + 1}</h2>

            <p>
              <strong>Loan Type:</strong>{" "}
              {application.loanType}
            </p>

            <p>
              <strong>Amount:</strong>{" "}
              ₹{application.amount}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                className={
                  application.status === "Approved"
                    ? "status-approved"
                    : application.status === "Rejected"
                    ? "status-rejected"
                    : "status-pending"
                }
              >
                {application.status || "Pending"}
              </span>
            </p>

            {application.status === "Approved" && (
              <p>🎉 Congratulations! Your loan has been approved.</p>
            )}

            {application.status === "Rejected" && (
              <p>
                ❌ Unfortunately, your loan application was rejected.
              </p>
            )}

            {(!application.status ||
              application.status === "Pending") && (
              <p>
                ⏳ Your application is currently under review.
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default LoanStatus;