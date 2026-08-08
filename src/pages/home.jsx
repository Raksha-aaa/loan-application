function Home() {
  return (
    <div className="home-container">

      <h1>🏦 Welcome to Loan Application System</h1>

      <p>
        Apply for loans quickly, securely, and easily.
      </p>

      <a href="/loan-form" className="apply-btn">
        Apply Now
      </a>


      <h2>Our Loan Services</h2>


      <div className="services">

        <div className="service-card">
          <h3>Personal Loan</h3>
          <p>
            For personal expenses and emergency needs.
          </p>
        </div>


        <div className="service-card">
          <h3>Home Loan</h3>
          <p>
            Make your dream home a reality.
          </p>
        </div>


        <div className="service-card">
          <h3>Education Loan</h3>
          <p>
            Support your higher education journey.
          </p>
        </div>

      </div>


      <footer>
        © 2026 Loan Application System
      </footer>

    </div>
  );
}

export default Home;