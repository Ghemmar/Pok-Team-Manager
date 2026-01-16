import { useSelector } from "react-redux";

function TrainerProfile() {
  const trainer = useSelector((state) => state.trainer.info);
  if (!trainer) return null;

  return (
    <div className="flex items-center gap-4 bg-red-600 text-white px-6 py-3 rounded-b-2xl shadow">
      <div className="w-14 h-14 rounded-full bg-white text-red-600 flex items-center justify-center text-2xl font-bold">
        🧢
      </div>

      <div>
        <p className="font-bold text-lg">
          {trainer.firstName} {trainer.lastName}
        </p>

        <p className="text-sm opacity-90">
          Type préféré :{" "}
          <span className="capitalize font-semibold">
            {trainer.favoriteType}
          </span>
        </p>
      </div>

      <span className="ml-auto bg-white text-red-600 px-3 py-1 rounded-full text-xs font-bold">
        Dresseur actif
      </span>
    </div>
  );
}

export default TrainerProfile;
