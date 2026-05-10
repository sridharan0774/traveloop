export default function Budget() {
  return (
    <div className='section'>
      <h2>Budget Breakdown</h2>

      <div className='budget-grid'>

        <div className='budget-card'>
          <h3>Hotels</h3>
          <p>₹40,000</p>
        </div>

        <div className='budget-card'>
          <h3>Transport</h3>
          <p>₹20,000</p>
        </div>

        <div className='budget-card'>
          <h3>Food</h3>
          <p>₹10,000</p>
        </div>

        <div className='budget-card'>
          <h3>Activities</h3>
          <p>₹15,000</p>
        </div>

      </div>
    </div>
  );
}