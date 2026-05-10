export default function TripDetails() {
  return (
    <div className='details-page'>
      <h1>Japan Tour</h1>

      <div className='details-grid'>
        <div className='details-card'>
          <h2>Trip Stops</h2>
          <ul>
            <li>Tokyo</li>
            <li>Kyoto</li>
            <li>Osaka</li>
          </ul>
        </div>

        <div className='details-card'>
          <h2>Budget</h2>
          <p>Total: ₹1,20,000</p>
        </div>

        <div className='details-card'>
          <h2>Packing List</h2>
          <ul>
            <li>Passport</li>
            <li>Jacket</li>
            <li>Camera</li>
          </ul>
        </div>
      </div>
    </div>
  );
}