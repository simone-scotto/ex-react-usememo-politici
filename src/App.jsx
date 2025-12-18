import { useState, useEffect, memo } from 'react'

const PolititianCard = memo(({ name, country, image, position, biography }) => {
  console.log("Render card:", name);
  return (
    <div className="card">
      <div className="image_side">

        <img src={image} alt={name} />

      </div>
      <div className="text_side">
        <div className="head_text">
          <h2>{name}</h2>
          <p>{country}</p>
          <p>{position}</p>
        </div>
        <p className="bio">{biography}</p>
      </div>
    </div>
  )
})



function App() {
  const [polititians, setPolititians] = useState([])
  const [search, setSearch] = useState("")
  const [selectedPosition, setSelectedPosition] = useState("");

  const getData = async () => {
    const res = await fetch('http://localhost:3333/politicians')
    const data = await res.json()
    setPolititians(data)


  }

  useEffect(() => {
    getData()
  }, [])

  const positions = [];
  polititians.forEach((p) => {
    if (!positions.includes(p.position)) {
      positions.push(p.position);
    }
  });


  const filteredResults = polititians.filter((p) => {
    const matchesText = [p.name, p.biography].some((field) =>
      field.toLowerCase().includes(search.toLowerCase())
    );
    const matchesPosition =
      selectedPosition === "" || p.position === selectedPosition;
    return matchesText && matchesPosition;
  });



  return (
    <>
      <div>
        <input type="text"
          placeholder='search'
          value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select
          value={selectedPosition}
          onChange={(e) => setSelectedPosition(e.target.value)}
        >
          <option value="">Tutte le posizioni</option>
          {positions.map((pos, i) => (
            <option key={i} value={pos}>
              {pos}
            </option>
          ))}
        </select>

      </div>

      <div className="list">
        {filteredResults.length > 0 ? (filteredResults.map((p) => (
          <PolititianCard key={p.id}  {...p} />
        ))) : (
          <p>Nessun politico trovato.</p>
        )}

      </div>
    </>
  )
}

export default App
