export default function HowItWorks(){

    return(
<>

<main>
  <section className="container py-5">
    <div className="row g-5">

      {/* FOR BUYERS */}
      <div className="col-md-6">
        <div className="how-label buyer-label mb-3">
          <i className="bi bi-bag me-2"></i>
          FOR BUYERS
        </div>

        <h2 className="how-heading mb-4">
          Rent anything in 4 steps
        </h2>

        <div className="how-step buyer-step">
          <div className="step-number">1</div>
          <div>
            <h3>Create a free account</h3>
            <p>Register as a buyer in under a minute.</p>
          </div>
        </div>

        <div className="how-step buyer-step">
          <div className="step-number">2</div>
          <div>
            <h3>Find your product</h3>
            <p>Search and filter by category, price and location.</p>
          </div>
        </div>

        <div className="how-step buyer-step">
          <div className="step-number">3</div>
          <div>
            <h3>Book and pay</h3>
            <p>Choose dates, send a request and pay when approved.</p>
          </div>
        </div>

        <div className="how-step buyer-step">
          <div className="step-number">4</div>
          <div>
            <h3>Use, return and review</h3>
            <p>Return on time and rate your experience.</p>
          </div>
        </div>

        <a href="/register?type=buyer" className="btn buyer-btn mt-2">
          Register as Buyer
        </a>
      </div>

      {/* FOR RENTERS */}
      <div className="col-md-6">
        <div className="how-label renter-label mb-3">
          <i className="bi bi-shop me-2"></i>
          FOR RENTERS
        </div>

        <h2 className="how-heading mb-4">
          Earn from what you own
        </h2>

        <div className="how-step renter-step">
          <div className="step-number">1</div>
          <div>
            <h3>Sign up as a renter</h3>
            <p>Free to join, no listing fees.</p>
          </div>
        </div>

        <div className="how-step renter-step">
          <div className="step-number">2</div>
          <div>
            <h3>List your item</h3>
            <p>Add photos, price, description and availability.</p>
          </div>
        </div>

        <div className="how-step renter-step">
          <div className="step-number">3</div>
          <div>
            <h3>Accept bookings</h3>
            <p>Review requests and approve the ones you like.</p>
          </div>
        </div>

        <div className="how-step renter-step">
          <div className="step-number">4</div>
          <div>
            <h3>Get paid</h3>
            <p>Earnings land in your account after every rental.</p>
          </div>
        </div>

        <a href="/register?type=renter" className="btn renter-btn mt-2">
          Register as Renter
        </a>
      </div>

    </div>
  </section>
</main>


</>


    )


}