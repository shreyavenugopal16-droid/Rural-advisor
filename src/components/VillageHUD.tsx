import { careerVillages } from "@/data/careerData";
import { Map } from "lucide-react";

interface VillageHUDProps {
  selectedVillage: string | null;
  onSelectVillage: (id: string | null) => void;
}

const VillageHUD = ({ selectedVillage, onSelectVillage }: VillageHUDProps) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-30 pointer-events-none">
      {/* Title */}
      <div className="flex flex-col items-center pt-4 px-4">
        <h1 className="font-display text-xl md:text-2xl font-bold text-foreground text-glow text-center">
          🏘️ Career Discovery Villages
        </h1>
        <p className="font-body text-xs md:text-sm text-muted-foreground mt-1 text-center">
          {selectedVillage
            ? `Exploring ${careerVillages.find((v) => v.id === selectedVillage)?.name} — Click a home to learn about a career`
            : "Choose a village to explore, or click a home in the 3D world"}
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-1.5 md:gap-2 flex-wrap mt-3 px-3 pointer-events-auto">
        <button
          onClick={() => onSelectVillage(null)}
          className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-display text-xs md:text-sm font-semibold transition-all flex items-center gap-1.5 ${
            !selectedVillage
              ? "bg-accent text-accent-foreground shadow-lg scale-105"
              : "bg-card/80 backdrop-blur text-foreground hover:bg-card border border-border"
          }`}
        >
          <Map className="w-3.5 h-3.5" />
          All Villages
        </button>
        {careerVillages.map((v) => (
          <button
            key={v.id}
            onClick={() => onSelectVillage(selectedVillage === v.id ? null : v.id)}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-display text-xs md:text-sm font-semibold transition-all ${
              selectedVillage === v.id
                ? "bg-accent text-accent-foreground shadow-lg scale-105"
                : "bg-card/80 backdrop-blur text-foreground hover:bg-card border border-border"
            }`}
          >
            {v.icon} {v.name.replace(" Village", "")}
          </button>
        ))}
      </div>
    </div>
  );
};

export default VillageHUD;
