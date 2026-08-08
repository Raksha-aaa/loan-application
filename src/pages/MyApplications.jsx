import { useEffect, useState } from "react";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
          setMessage("Please login to view your applications.");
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
            data.message || "Failed to fetch applications."
          );
        }
      } catch (error) {
        console.error("Applications Error:", error);
        setMessage("Cannot connect to server.");
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="applications-page">
      <h1>📄 My Applications</h1>

      <p>
        Here you can view your submitted loan applications.
      </p>

      {message && (
        <p className="auth-message">
          {message}
        </p>
      )}

      {applications.length === 0 && !message ? (
        <p>No applications found.</p>
      ) : (
        applications.map((application, index) => (
          <div
            key={application._id}
            className="application-card"
          >
            <h2>Application #{index + 1}</h2>

            <p>
              <strong>Name:</strong>{" "}
              {application.name}
            </p>

            <p>
              <strong>Loan Type:</strong>{" "}
              {application.loanType}
            </p>

            <p>
              <strong>Amount:</strong>{" "}
              ₹{application.amount}
            </p>

            <p>
              <strong>Purpose:</strong>{" "}
              {application.purpose}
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
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;