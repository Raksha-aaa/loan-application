import { useState } from "react";

function LoanForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",
    income: "",
    loanType: "",
    amount: "",
    purpose: "",
    aadhaar: "",
    pan: "",
  });

  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setSubmitting(true);

    try {
      // Get logged-in user information
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setMessage("Please login before submitting a loan application.");
        setSubmitting(false);
        return;
      }

      const user = JSON.parse(storedUser);

      // Prepare application data
      const applicationData = {
        ...formData,
        userId: user.id,
      };

      const response = await fetch(
        "http://localhost:5000/applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(applicationData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Loan Application Submitted Successfully! 🎉");

        console.log("Application saved:", data.application);

        // Clear form
        setFormData({
          name: "",
          age: "",
          gender: "",
          email: "",
          phone: "",
          address: "",
          occupation: "",
          income: "",
          loanType: "",
          amount: "",
          purpose: "",
          aadhaar: "",
          pan: "",
        });

        setStep(1);
      } else {
        setMessage(
          data.message || "Failed to submit loan application."
        );
      }
    } catch (error) {
      console.error("Application Error:", error);
      setMessage("Cannot connect to server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1>🏦 Loan Application Form</h1>

      {/* Progress Bar */}

      <div className="progress-container">
        <div className={step >= 1 ? "active-step" : ""}>
          Personal
        </div>

        <div className={step >= 2 ? "active-step" : ""}>
          Contact
        </div>

        <div className={step >= 3 ? "active-step" : ""}>
          Employment
        </div>

        <div className={step >= 4 ? "active-step" : ""}>
          Loan
        </div>

        <div className={step >= 5 ? "active-step" : ""}>
          Identity
        </div>
      </div>

      <h3>Step {step} of 5</h3>

      <form
        className="loan-application-form"
        onSubmit={handleSubmit}
      >
        {/* STEP 1 */}

        {step === 1 && (
          <>
            <h2>Personal Details</h2>

            <div className="loan-input-group">
              <label>Applicant Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="loan-input-group">
              <label>Age</label>

              <input
                type="number"
                name="age"
                placeholder="Enter age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="loan-input-group">
              <label>Gender</label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </>
        )}

        {/* STEP 2 */}

        {step === 2 && (
          <>
            <h2>Contact Details</h2>

            <div className="loan-input-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="loan-input-group">
              <label>Phone</label>

              <input
                type="text"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="loan-input-group">
              <label>Address</label>

              <textarea
                name="address"
                placeholder="Enter address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {/* STEP 3 */}

        {step === 3 && (
          <>
            <h2>Employment Details</h2>

            <div className="loan-input-group">
              <label>Occupation</label>

              <input
                type="text"
                name="occupation"
                placeholder="Enter occupation"
                value={formData.occupation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="loan-input-group">
              <label>Monthly Income</label>

              <input
                type="number"
                name="income"
                placeholder="Enter income"
                value={formData.income}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {/* STEP 4 */}

        {step === 4 && (
          <>
            <h2>Loan Details</h2>

            <div className="loan-input-group">
              <label>Loan Type</label>

              <select
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
                required
              >
                <option value="">Select Loan</option>
                <option value="Personal Loan">
                  Personal Loan
                </option>
                <option value="Home Loan">
                  Home Loan
                </option>
                <option value="Education Loan">
                  Education Loan
                </option>
              </select>
            </div>

            <div className="loan-input-group">
              <label>Loan Amount</label>

              <input
                type="number"
                name="amount"
                placeholder="Enter amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="loan-input-group">
              <label>Purpose</label>

              <textarea
                name="purpose"
                placeholder="Purpose"
                value={formData.purpose}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {/* STEP 5 */}

        {step === 5 && (
          <>
            <h2>Identity Details</h2>

            <div className="loan-input-group">
              <label>Aadhaar Number</label>

              <input
                type="text"
                name="aadhaar"
                placeholder="Enter Aadhaar"
                value={formData.aadhaar}
                onChange={handleChange}
                required
              />
            </div>

            <div className="loan-input-group">
              <label>PAN Number</label>

              <input
                type="text"
                name="pan"
                placeholder="Enter PAN"
                value={formData.pan}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {/* Success/Error Message */}

        {message && (
          <p className="auth-message">
            {message}
          </p>
        )}

        {/* Buttons */}

        <div className="buttons">
          {step > 1 && (
            <button
              type="button"
              onClick={prevStep}
            >
              Previous
            </button>
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={nextStep}
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? "Submitting..."
                : "Submit Application"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default LoanForm;