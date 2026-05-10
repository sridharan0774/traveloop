export default function TripCard({ title, place, budget }) {
  return (
    <div className='trip-card'>
      <img
        src='https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
        alt='trip'
      />

      <h3>{title}</h3>
      <p>{place}</p>
      <p>Budget: ₹{budget}</p>

      <button>View Trip</button>
    </div>
  );
}