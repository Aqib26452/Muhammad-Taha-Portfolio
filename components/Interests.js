export default function Interests() {
  return (
    <div>
      <h2 className="font-serif italic text-[28px] text-center mb-7">Interests</h2>
      <ul className="columns-2">{["Drone operating","Video editing","Skiing","Hiking & backpacking","Formula 1 Racing","Automotive Tech","Weightlifting & Running","Travel","Spikeball","Consumer Tech","Personal Finance"].map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}
