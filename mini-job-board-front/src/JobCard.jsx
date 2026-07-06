function JobCard({ job }) {
    return (
        <div
            style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "20px",
                marginBottom: "15px",
            }}
        >
            <h2>{job.title}</h2>

            <p>
                {job.description?.[0]?.children?.[0]?.text ||
                    "Description non disponible"}
            </p>

            <p>
                <strong>Entreprise:</strong>{" "}
                {job.company?.name || "Entreprise non précisée"}
            </p>

            <p>
                <strong>Catégorie:</strong>{" "}
                {job.category?.name || "Catégorie non précisée"}
            </p>

            <p>
                <strong>Lieu:</strong>{" "}
                {job.location
                    ? `${job.location.city}, ${job.location.country}`
                    : "Lieu non précisé"}
            </p>

            <p>
                <strong>Contrat:</strong> {job.contractType}
            </p>

            <p>
                <strong>Salaire:</strong> {job.salary}
            </p>
        </div>
    );
}

export default JobCard;