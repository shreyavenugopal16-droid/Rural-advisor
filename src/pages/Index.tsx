import { useState, useCallback, Suspense } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import VillageScene from "@/components/VillageScene";
import VillageHUD from "@/components/VillageHUD";
import CareerPanel from "@/components/CareerPanel";
import MentorChatbot from "@/components/MentorChatbot";
import { careerVillages } from "@/data/careerData";

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [selectedVillageId, setSelectedVillageId] = useState<string | null>(null);
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);

  const handleLoadingComplete = useCallback(() => setLoading(false), []);

  const handleSelectCareer = useCallback((careerId: string) => {
    // Find which village this career belongs to
    for (const v of careerVillages) {
      if (v.careers.some((c) => c.id === careerId)) {
        setSelectedVillageId(v.id);
        setSelectedCareerId(careerId);
        return;
      }
    }
  }, []);

  const handleSelectVillage = useCallback((id: string | null) => {
    setSelectedVillageId(id);
    setSelectedCareerId(null);
  }, []);

  const handleDeselectAll = useCallback(() => {
    setSelectedCareerId(null);
  }, []);

  // Find the selected career object for the panel
  const selectedCareer = selectedCareerId
    ? careerVillages.flatMap((v) => v.careers).find((c) => c.id === selectedCareerId)
    : null;
  const selectedVillageForPanel = selectedCareerId
    ? careerVillages.find((v) => v.careers.some((c) => c.id === selectedCareerId))
    : null;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {!loading && (
        <>
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-screen bg-background">
                <p className="font-display text-xl text-muted-foreground animate-pulse">
                  Building your villages...
                </p>
              </div>
            }
          >
            <VillageScene
              selectedVillageId={selectedVillageId}
              selectedCareerId={selectedCareerId}
              onSelectCareer={handleSelectCareer}
              onDeselectAll={handleDeselectAll}
            />
          </Suspense>

          <VillageHUD
            selectedVillage={selectedVillageId}
            onSelectVillage={handleSelectVillage}
          />

          {selectedCareerId && selectedVillageForPanel && (
            <CareerPanel
              villageId={selectedVillageForPanel.id}
              onClose={() => setSelectedCareerId(null)}
            />
          )}

          <MentorChatbot />
        </>
      )}
    </div>
  );
};

export default Index;
