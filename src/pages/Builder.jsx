import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { auth, db } from "../firebase";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import Swal from "sweetalert2";
import { getDoc } from "firebase/firestore";

export default function Builder() {
  const navigate = useNavigate();
  const location = useLocation();

  const [userId, setUserId] = useState(null);
  const [resume, setResume] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    summary: "",
    skills: [],
    education: [{ degree: "", year: "", institution: "" }],
    experience: [{ role: "", company: "", year: "", description: "" }],
    projects: [{ title: "", description: "" }],
    certifications: [{ title: "", issuer: "", year: "" }],
    languages: [{ name: "", level: "" }],
    hobbies: [""]
  });

  const [isEdit, setIsEdit] = useState(false);
  const [resumeId, setResumeId] = useState(null);

  // Track logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setUserId(user.uid);
    });
    return () => unsubscribe();
  }, []);

  // Load resume if editing
  useEffect(() => {
    if (location.state?.resumeToEdit) {
      const r = location.state.resumeToEdit;
      setResume(r);
      setIsEdit(true);
      setResumeId(r.id);
    }
  }, [location.state]);

  // Handlers
  const handleChange = (e) => setResume({ ...resume, [e.target.name]: e.target.value });

  const handleArrayChange = (section, index, field, value) => {
    const updatedSection = [...resume[section]];
    updatedSection[index][field] = value;
    setResume({ ...resume, [section]: updatedSection });
  };

  const addField = (section, newField = {}) =>
    setResume({ ...resume, [section]: [...resume[section], newField] });

  const removeField = (section, index) => {
    const updated = [...resume[section]];
    updated.splice(index, 1);
    setResume({ ...resume, [section]: updated });
  };

  // Save Resume
 

const saveResume = async () => {
  try {
    if (!userId) return Swal.fire("Error", "Please login first!", "error");

    const cleanResume = { ...resume };
    Object.keys(cleanResume).forEach(section => {
      if (Array.isArray(cleanResume[section])) {
        cleanResume[section] = cleanResume[section].filter(item => {
          if (typeof item === "object") {
            return Object.values(item).some(v => v !== "" && v !== null && v !== undefined);
          }
          return item !== "" && item !== null && item !== undefined;
        });
      }
    });

    localStorage.setItem("resumeData", JSON.stringify(cleanResume));
    const userResumes = collection(db, "users", userId, "resumes");

    if (isEdit && resumeId) {
      const docRef = doc(userResumes, resumeId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        
        await updateDoc(docRef, cleanResume);
      } else {
        const newDocRef = await addDoc(userResumes, cleanResume);
        setResumeId(newDocRef.id);
        setIsEdit(true); 
      }
    } else {
      const newDocRef = await addDoc(userResumes, cleanResume);
      setResumeId(newDocRef.id);
      setIsEdit(true);
    }

    await Swal.fire({
      title: "Resume Saved!",
      text: "Choose a template next",
      icon: "success",
      confirmButtonText: "Select Template",
      allowOutsideClick: false,
      allowEscapeKey: false
    });

    navigate("/templates");
  } catch (error) {
    console.error("Firestore Save Error:", error);
    Swal.fire("Error", error.message || "Could not save resume. Try again.", "error");
  }
};


  return (
    <div className="min-h-screen bg-gray-100 pt-24 px-4">
      <h2 className="text-4xl font-bold text-center mb-6 text-gray-800">{isEdit ? "Edit Resume" : "Build Your Resume"}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
        
        <div className="space-y-6 overflow-y-auto max-h-[80vh] p-4 bg-white rounded-lg shadow-md">
          <SectionInput title="Personal Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input name="name" placeholder="Full Name" className="input-field" value={resume.name} onChange={handleChange} />
              <input name="email" placeholder="Email" className="input-field" value={resume.email} onChange={handleChange} />
              <input name="phone" placeholder="Phone" className="input-field" value={resume.phone} onChange={handleChange} />
              <input name="linkedin" placeholder="LinkedIn URL" className="input-field" value={resume.linkedin} onChange={handleChange} />
              <input name="github" placeholder="GitHub URL" className="input-field" value={resume.github} onChange={handleChange} />
              <textarea name="summary" placeholder="Professional Summary" className="input-field h-24" value={resume.summary} onChange={handleChange} />
            </div>
          </SectionInput>

          {/* Skills */}
          <SectionInput title="Skills">
            {resume.skills.map((skill, i) => (
              <div key={i} className="grid grid-cols-6 gap-2 items-center mb-2">
                <input placeholder="Skill Name" className="col-span-4 input-field" value={skill.name} onChange={e => handleArrayChange("skills", i, "name", e.target.value)} />
                <input type="number" placeholder="0-100" className="col-span-1 input-field" value={skill.level} onChange={e => handleArrayChange("skills", i, "level", e.target.value)} />
                <button className="col-span-1 text-red-600 text-sm hover:underline" onClick={() => removeField("skills", i)}>- Remove</button>
                <div className="col-span-6 bg-gray-200 h-3 rounded-full mt-1">
                  <div className="bg-blue-600 h-3 rounded-full transition-all duration-300" style={{ width: `${skill.level}%` }}></div>
                </div>
              </div>
            ))}
            <button className="text-blue-600 hover:underline text-sm mt-2" onClick={() => addField("skills", { name: "", level: 0 })}>+ Add Skill</button>
          </SectionInput>

          {/* Other Sections */}
          {['education','experience','projects','certifications','languages','hobbies'].map(section => (
            <SectionArray
              key={section}
              title={section}
              data={resume[section]}
              onChange={(i, field, value) => {
                if (section === 'hobbies') {
                  const h = [...resume.hobbies]; h[i] = value; setResume({ ...resume, hobbies: h });
                } else {
                  handleArrayChange(section, i, field, value);
                }
              }}
              onAdd={() => {
                if (section === 'hobbies') {
                  setResume({ ...resume, hobbies: [...resume.hobbies, ''] });
                } else {
                  let newField = {};
                  Object.keys(resume[section][0] || {}).forEach(k => newField[k] = '');
                  addField(section, newField);
                }
              }}
              onRemove={i => {
                if (section === 'hobbies') {
                  const h = [...resume.hobbies]; h.splice(i, 1); setResume({ ...resume, hobbies: h });
                } else {
                  removeField(section, i);
                }
              }}
            />
          ))}

          {/* Save Button */}
          <div className="flex justify-center mt-4">
            <button onClick={saveResume} className="bg-blue-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-300">
              Save Resume
            </button>
          </div>
        </div>

        {/*Live Preview */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-lg overflow-y-auto max-h-[80vh]">
          <ResumePreview resume={resume} />
        </div>
      </div>

      <style>{`
        .input-field { border:1px solid #ccc; padding:0.5rem; border-radius:0.375rem; focus:outline-none focus:ring-2 focus:ring-blue-400; width:100%; }
      `}</style>
    </div>
  );
}

// Reusable Components
function SectionInput({ title, children }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-2">
      <h3 className="text-2xl font-semibold text-gray-700 border-b pb-1">{title}</h3>
      {children}
    </div>
  );
}

function SectionArray({ title, data, onChange, onAdd, onRemove }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-2">
      <h3 className="text-2xl font-semibold text-gray-700 border-b pb-1 capitalize">{title}</h3>
      {data.map((item, i) => (
        <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
          {typeof item === 'string' ? (
            <input className="input-field" value={item} onChange={e => onChange(i, null, e.target.value)} />
          ) : Object.keys(item).map((field, idx) => (
            <input key={idx} placeholder={field} className="input-field" value={item[field]} onChange={e => onChange(i, field, e.target.value)} />
          ))}
          <button className="text-red-600 text-sm hover:underline mt-1" onClick={() => onRemove(i)}>- Remove</button>
        </div>
      ))}
      <button className="text-blue-600 hover:underline text-sm mt-1" onClick={onAdd}>+ Add {title.slice(0, -1)}</button>
    </div>
  );
}


function ResumePreview({ resume }) {
  return (
    <div className="bg-white p-4 rounded-lg space-y-3 shadow">
      <h1 className="text-3xl font-bold">{resume.name}</h1>
      <p>{resume.email} {resume.phone && `| ${resume.phone}`}</p>
      <p>{resume.linkedin} {resume.github && `| ${resume.github}`}</p>
      <p className="mt-1">{resume.summary}</p>
      {resume.skills?.length > 0 && <div>
        <h2 className="font-semibold mt-2">Skills</h2>
        <ul className="list-disc list-inside">{resume.skills.map((s, i) => <li key={i}>{s.name} ({s.level}%)</li>)}</ul>
      </div>}
    </div>
  );
}
