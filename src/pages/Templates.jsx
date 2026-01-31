import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Templates() {
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("resumeData"));
    if (!data) navigate("/builder");
    else setResume(data);
  }, [navigate]);

  const templates = [
    { id: 1, name: "Canva Sidebar Pro", type: "sidebar", color: "#2563EB" },
    { id: 2, name: "Corporate Header", type: "header", color: "#0F766E" },
    { id: 3, name: "ATS Minimal", type: "minimal", color: "#111827" },
    { id: 4, name: "Creative Split", type: "creative", color: "#DB2777" },
    { id: 5, name: "Skill Bar Pro", type: "skills", color: "#7C3AED" },
    { id: 6, name: "Executive Black", type: "executive", color: "#000000" },
    { id: 7, name: "Modern Top Split", type: "topbar-split", color: "#1E40AF" },
    { id: 8, name: "Timeline Pro", type: "timeline", color: "#7C2D12" },
  ];

  const selectTemplate = (template) => {
    localStorage.setItem(
      "selectedTemplateData",
      JSON.stringify({ resume, template })
    );
    navigate("/resume");
  };

  if (!resume) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 px-4 md:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-2">
        Choose Your Resume Style
      </h1>
      <p className="text-center text-gray-600 mb-12 text-sm md:text-base">
        Professional • ATS Friendly • Canva Inspired
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {templates.map((t) => (
          <div
            key={t.id}
            onClick={() => selectTemplate(t)}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer overflow-hidden"
          >
            <Preview resume={resume} template={t} />
            <div className="text-center font-semibold py-3 text-sm md:text-base tracking-wide">
              {t.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Preview({ resume, template }) {
  const c = template.color;

  const baseClass = "text-[10px] md:text-xs";

  switch (template.type) {
    case "sidebar":
      return (
        <div className={`flex flex-col md:flex-row min-h-[220px] ${baseClass}`}>
          <div className="w-full md:w-1/3 p-4 text-white flex-shrink-0" style={{ background: c }}>
            <p className="font-bold text-sm md:text-base truncate">{resume.name}</p>
            <p className="opacity-80 text-xs md:text-sm truncate">{resume.email}</p>
            <div className="mt-2 md:mt-4 space-y-1">
              {resume.skills?.slice(0, 4).map((s, i) => (
                <p key={i} className="truncate">• {s.name}</p>
              ))}
            </div>
          </div>
          <div className="w-full md:w-2/3 p-3 md:p-4">
            <p className="font-semibold uppercase mb-1 text-xs md:text-sm">Profile</p>
            <p className="line-clamp-6 text-gray-600 text-xs md:text-sm">{resume.summary}</p>
          </div>
        </div>
      );

    case "header":
      return (
        <div className={`flex flex-col min-h-[220px] ${baseClass}`}>
          <div className="p-4 md:p-5 text-white text-center" style={{ background: c }}>
            <p className="font-bold text-base md:text-lg truncate">{resume.name}</p>
            <p className="opacity-80 text-xs md:text-sm truncate">{resume.email}</p>
          </div>
          <div className="p-3 md:p-4">
            <p className="font-semibold uppercase mb-1 text-xs md:text-sm">Experience</p>
            <p className="text-gray-600 text-xs md:text-sm">{resume.experience?.[0]?.role}</p>
          </div>
        </div>
      );

    case "minimal":
      return (
        <div className={`min-h-[220px] p-3 md:p-5 ${baseClass}`}>
          <p className="font-extrabold text-base md:text-lg tracking-wide truncate">{resume.name}</p>
          <hr className="my-2 md:my-3" />
          <p className="line-clamp-7 text-gray-700 text-xs md:text-sm">{resume.summary}</p>
        </div>
      );

    case "creative":
      return (
        <div className={`grid grid-cols-1 md:grid-cols-3 min-h-[220px] ${baseClass}`}>
          <div className="col-span-2 p-3 md:p-4">
            <p className="font-bold text-sm md:text-base truncate">{resume.name}</p>
            <p className="mt-2 font-semibold uppercase text-xs md:text-sm">Projects</p>
            {resume.projects?.slice(0, 2).map((p, i) => (
              <p key={i} className="text-xs md:text-sm truncate">• {p.title}</p>
            ))}
          </div>
          <div className="p-3 md:p-4 text-white" style={{ background: c }}>
            <p className="line-clamp-6 text-xs md:text-sm">{resume.summary}</p>
          </div>
        </div>
      );

    case "skills":
      return (
        <div className={`min-h-[220px] p-3 md:p-4 ${baseClass}`}>
          <p className="font-bold text-sm md:text-base mb-2 truncate">{resume.name}</p>
          {resume.skills?.map((s, i) => (
            <div key={i} className="mb-2">
              <p className="truncate">{s.name}</p>
              <div className="h-2 bg-gray-200 rounded">
                <div className="h-2 rounded" style={{ width: `${s.level || 80}%`, background: c }} />
              </div>
            </div>
          ))}
        </div>
      );

    case "executive":
      return (
        <div className={`min-h-[220px] p-4 md:p-6 border-t-4 md:border-t-8`} style={{ borderColor: c }}>
          <p className="font-bold text-base md:text-lg truncate">{resume.name}</p>
          <p className="mt-2 font-semibold uppercase text-xs md:text-sm">Experience</p>
          <p className="text-gray-600 text-xs md:text-sm truncate">{resume.experience?.[0]?.company}</p>
        </div>
      );

    case "topbar-split":
      return (
        <div className={`min-h-[220px] ${baseClass}`}>
          <div className="p-3 md:p-4 text-white" style={{ background: c }}>
            <p className="font-bold text-base md:text-lg truncate">{resume.name}</p>
            <p className="opacity-80 text-xs md:text-sm truncate">{resume.email}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4 p-3 md:p-4">
            <p className="text-xs md:text-sm truncate">{resume.summary}</p>
            {resume.skills?.slice(0, 3).map((s, i) => (
              <p key={i} className="text-xs md:text-sm truncate">• {s.name}</p>
            ))}
          </div>
        </div>
      );

    case "timeline":
      return (
        <div className={`min-h-[220px] p-3 md:p-4 ${baseClass}`}>
          <p className="font-bold text-sm md:text-base truncate">{resume.name}</p>
          <div className="border-l-2 md:border-l-4 pl-2 md:pl-4 mt-2" style={{ borderColor: c }}>
            <p className="font-semibold uppercase text-xs md:text-sm">Experience</p>
            <p className="text-xs md:text-sm truncate">{resume.experience?.[0]?.role}</p>
            <p className="mt-1 font-semibold uppercase text-xs md:text-sm">Projects</p>
            {resume.projects?.slice(0, 2).map((p, i) => (
              <p key={i} className="text-xs md:text-sm truncate">• {p.title}</p>
            ))}
          </div>
        </div>
      );

    default:
      return <p className="p-4 text-center text-gray-500">Preview not available</p>;
  }
}
