import { useEffect, useState } from "react";
import JobCard from "./JobCard";
import { getJobOffers } from "./services/api";

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    getJobOffers()
      .then((data) => {
        setJobs(data.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur API:", error);
        setError("Impossible de charger les offres pour le moment.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Chargement des offres...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (jobs.length === 0) {
    return <h2>Aucune offre disponible pour le moment.</h2>;
  }
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || job.category?.name === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    "all",
    ...new Set(jobs.map((job) => job.category?.name).filter(Boolean)),
  ];
  return (

    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <input
        type="text"
        placeholder="Rechercher une offre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "400px",
          marginBottom: "20px",
        }}
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "400px",
          marginBottom: "20px",
          display: "block",
        }}
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category === "all" ? "Toutes les catégories" : category}
          </option>
        ))}
      </select>
      <h1>Mini Job Board</h1>

      {filteredJobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}

    </div>
  );
}

export default App;