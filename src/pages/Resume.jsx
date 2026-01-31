import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import Swal from "sweetalert2";
import html2pdf from "html2pdf.js";

export default function Resume() {
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [template, setTemplate] = useState(null);
  const [userId, setUserId] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Check auth
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (user) setUserId(user.uid);
      setAuthChecked(true);
    });
    return () => unsub();
  }, []);

  // Load selected template
  useEffect(() => {
    const raw = localStorage.getItem("selectedTemplateData");
    if (!raw) return navigate("/templates");

    const data = JSON.parse(raw);
    setResume(data.resume);
    setTemplate(data.template);
  }, [navigate]);

  if (!authChecked) return <p className="text-center mt-40">Checking user…</p>;
  if (!resume || !template) return <p className="text-center mt-40">Loading resume…</p>;

  // PDF download
  const downloadPDF = () => {
    const element = document.getElementById("resume-content");

    const clone = element.cloneNode(true);
    clone.style.width = "210mm";
    clone.style.minHeight = "297mm";
    clone.style.maxWidth = "none";
    clone.style.padding = "20px";
    clone.style.boxSizing = "border-box";
    clone.classList.add("pdf-layout");

    document.body.appendChild(clone);

    html2pdf()
      .set({
        filename: `${resume.name}_Resume.pdf`,
        jsPDF: { format: "a4", unit: "mm", orientation: "portrait" },
        html2canvas: { scale: 2, useCORS: true },
        pagebreak: { mode: ["css", "legacy"] },
      })
      .from(clone)
      .save()
      .finally(() => {
        document.body.removeChild(clone);
      });
  };

  // Save resume to Firestore
  const saveToDashboard = async () => {
    if (!userId) return Swal.fire("Login required");

    await addDoc(collection(db, "users", userId, "resumes"), {
      resume,
      template,
      createdAt: new Date(),
    });

    Swal.fire("Saved!", "Resume added to dashboard", "success");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 pt-24">
      <div
        id="resume-content"
        className="max-w-4xl mx-auto bg-white shadow-xl"
        style={{ borderTop: `10px solid ${template.color}` }}
      >
        <TemplateRenderer resume={resume} template={template} />
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
        <button
          onClick={downloadPDF}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full sm:w-auto"
        >
          Download PDF
        </button>
        <button
          onClick={saveToDashboard}
          className="bg-green-600 text-white px-6 py-3 rounded-lg w-full sm:w-auto"
        >
          Save to Dashboard
        </button>
      </div>
    </div>
  );
}

// Template renderer
function TemplateRenderer({ resume, template }) {
  const c = template.color;

  // Flex/grid adjustments for PDF & mobile
  const sharedFlex = "flex flex-col md:flex-row w-full";
  const sharedGrid = "grid grid-cols-1 md:grid-cols-3 w-full gap-4";

  switch (template.type) {
    case "sidebar":
      return (
        <div className={`${sharedFlex} min-h-[auto]`}>
          <div
            className="w-full md:w-1/3 p-4 md:p-6 text-white flex-shrink-0"
            style={{ background: c }}
          >
            <h1 className="text-xl md:text-2xl font-bold">{resume.name}</h1>
            <p>{resume.email}</p>
            <h3 className="mt-4 md:mt-6 font-semibold">Skills</h3>
            {resume.skills?.map((s, i) => (
              <p key={i}>• {s.name}</p>
            ))}
          </div>
          <div className="w-full md:w-2/3 p-4 md:p-6">
            <Section title="Profile" data={[resume.summary]} />
            <Section
              title="Experience"
              data={resume.experience?.map((e) => `${e.role} | ${e.company}`)}
            />
            <Section
              title="Projects"
              data={resume.projects?.map((p) => p.title)}
            />
          </div>
        </div>
      );

    case "header":
      return (
        <div>
          <div className="p-6 md:p-8 text-white text-center" style={{ background: c }}>
            <h1 className="text-2xl md:text-3xl font-bold">{resume.name}</h1>
            <p>{resume.email}</p>
          </div>
          <div className="p-4 md:p-6">
            <Section title="Summary" data={[resume.summary]} />
            <Section title="Skills" data={resume.skills?.map((s) => s.name)} />
            <Section
              title="Experience"
              data={resume.experience?.map((e) => `${e.role} | ${e.company}`)}
            />
          </div>
        </div>
      );

    case "minimal":
      return (
        <div className="p-4 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold">{resume.name}</h1>
          <p>{resume.email}</p>
          <hr className="my-4" />
          <Section title="Summary" data={[resume.summary]} />
          <Section title="Skills" data={resume.skills?.map((s) => s.name)} />
          <Section
            title="Experience"
            data={resume.experience?.map((e) => `${e.role} | ${e.company}`)}
          />
        </div>
      );

    case "creative":
      return (
        <div className={`${sharedGrid} min-h-[auto]`}>
          <div className="col-span-1 md:col-span-2 p-4 md:p-6">
            <h1 className="text-2xl md:text-3xl font-bold">{resume.name}</h1>
            <Section title="Projects" data={resume.projects?.map((p) => p.title)} />
            <Section title="Experience" data={resume.experience?.map((e) => e.role)} />
          </div>
          <div className="p-4 md:p-6 text-white" style={{ background: c }}>
            <Section title="Skills" data={resume.skills?.map((s) => s.name)} />
            <Section title="Contact" data={[resume.email]} />
          </div>
        </div>
      );

    default:
      return <p className="text-center p-10">Template not found</p>;
  }
}

// Section component
function Section({ title, data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="mt-4 md:mt-6">
      <h2 className="font-semibold text-lg border-b mb-2">{title}</h2>
      <ul className="list-disc list-inside space-y-1">
        {data.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>
    </div>
  );
}
