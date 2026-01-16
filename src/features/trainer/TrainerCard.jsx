import { useSelector } from "react-redux";

function TrainerCard() {
  const trainer = useSelector((state) => state.trainer.info);

  if (!trainer) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg p-5 max-w-md mx-auto mt-6 border-4 border-red-600">
      <h2 className="text-xl font-bold text-center mb-4 text-red-600">
        Carte Dresseur
      </h2>

      <div className="text-center">
        <p className="font-bold text-lg">
          {trainer.firstName} {trainer.lastName}
        </p>

        <p className="text-sm text-gray-500">{trainer.email}</p>

        <div className="mt-4 text-sm">
          <p>
            <strong>Âge :</strong> {trainer.age}
          </p>
          <p>
            <strong>Type préféré :</strong>{" "}
            <span className="capitalize">{trainer.favoriteType}</span>
          </p>
        </div>

        <p className="mt-4 italic text-gray-600 text-sm">
          “{trainer.description}”
        </p>
      </div>
    </div>
  );
}

export default TrainerCard;
