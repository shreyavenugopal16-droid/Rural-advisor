import { useState } from "react";
import { careerVillages, type Career, type CareerVillage } from "@/data/careerData";
import { X, ChevronRight, BookOpen, TrendingUp, GraduationCap, IndianRupee, ExternalLink } from "lucide-react";

interface CareerPanelProps {
  villageId: string;
  onClose: () => void;
}

const CareerPanel = ({ villageId, onClose }: CareerPanelProps) => {
  const village = careerVillages.find((v) => v.id === villageId);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  if (!village) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8 pointer-events-none">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm pointer-events-auto"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-card rounded-2xl panel-glow pointer-events-auto animate-scale-in">
        {/* Header */}
        <div
          className="sticky top-0 z-10 flex items-center justify-between p-5 rounded-t-2xl border-b border-border"
          style={{
            background: `linear-gradient(135deg, ${village.color}22, hsl(var(--card)))`,
          }}
        >
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              {village.icon} {village.name}
            </h2>
            <p className="font-body text-sm text-muted-foreground mt-1">
              {village.description}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-secondary hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="p-5">
          {!selectedCareer ? (
            <CareerList village={village} onSelect={setSelectedCareer} />
          ) : (
            <CareerDetail career={selectedCareer} onBack={() => setSelectedCareer(null)} villageColor={village.color} />
          )}
        </div>
      </div>
    </div>
  );
};

/* ─── Career List ─── */
function CareerList({
  village,
  onSelect,
}: {
  village: CareerVillage;
  onSelect: (c: Career) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Choose a career to explore:
      </h3>
      {village.careers.map((career) => (
        <button
          key={career.id}
          onClick={() => onSelect(career)}
          className="w-full flex items-center justify-between p-4 bg-background rounded-xl border border-border hover:border-accent hover:shadow-md transition-all group text-left"
        >
          <div>
            <h4 className="font-display text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
              {career.name}
            </h4>
            <p className="font-body text-sm text-muted-foreground mt-1 line-clamp-2">
              {career.overview}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors shrink-0 ml-3" />
        </button>
      ))}
    </div>
  );
}

/* ─── Career Detail ─── */
function CareerDetail({
  career,
  onBack,
  villageColor,
}: {
  career: Career;
  onBack: () => void;
  villageColor: string;
}) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="font-display text-sm text-accent hover:underline flex items-center gap-1"
      >
        ← Back to careers
      </button>

      <div>
        <h3 className="font-display text-2xl font-bold text-foreground">{career.name}</h3>
        <p className="font-body text-muted-foreground mt-2">{career.overview}</p>
      </div>

      {/* Skills */}
      <Section icon={<BookOpen className="w-5 h-5" />} title="Skills You'll Learn">
        <div className="flex flex-wrap gap-2">
          {career.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-full text-sm font-display bg-secondary text-secondary-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </Section>

      {/* Learning Path / Roadmap */}
      <Section icon={<TrendingUp className="w-5 h-5" />} title="Your Learning Journey">
        <div className="flex flex-wrap items-center gap-2">
          {career.learningPath.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="px-3 py-1.5 rounded-lg text-sm font-body border border-border"
                style={{ borderColor: villageColor + "66" }}
              >
                {step}
              </div>
              {i < career.learningPath.length - 1 && (
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section icon={<GraduationCap className="w-5 h-5" />} title="Education Options">
        <ul className="space-y-1 font-body text-sm text-foreground">
          {career.education.map((edu) => (
            <li key={edu} className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span> {edu}
            </li>
          ))}
        </ul>
      </Section>

      {/* Salary & Demand */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-background border border-border">
          <div className="flex items-center gap-2 mb-2">
            <IndianRupee className="w-4 h-4 text-accent" />
            <span className="font-display text-sm font-semibold text-foreground">Salary Range</span>
          </div>
          <p className="font-body text-sm text-muted-foreground">{career.salaryRange}</p>
        </div>
        <div className="p-4 rounded-xl bg-background border border-border">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="font-display text-sm font-semibold text-foreground">Future Demand</span>
          </div>
          <p className="font-body text-sm text-muted-foreground">{career.demand}</p>
        </div>
      </div>

      {/* Resources */}
      <Section icon={<ExternalLink className="w-5 h-5" />} title="Learning Resources">
        <div className="space-y-2">
          {career.resources.map((res) => (
            <a
              key={res.name}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-lg bg-background border border-border hover:border-accent transition-colors group"
            >
              <div>
                <span className="font-display text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                  {res.name}
                </span>
                <span className="ml-2 px-2 py-0.5 rounded text-xs bg-secondary text-muted-foreground">
                  {res.level}
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
            </a>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-accent">{icon}</span>
        <h4 className="font-display text-lg font-semibold text-foreground">{title}</h4>
      </div>
      {children}
    </div>
  );
}

export default CareerPanel;
