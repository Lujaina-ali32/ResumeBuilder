import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import Swal from "sweetalert2";
import { onAuthStateChanged } from "firebase/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/login");
      } else {
        setUserId(user.uid);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);


  useEffect(() => {
    const fetchResumes = async () => {
      if (!userId) return;

      try {
        const querySnapshot = await getDocs(collection(db, "users", userId, "resumes"));
        const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setResumes(data);
      } catch (error) {
        console.error("Error fetching resumes:", error);
      }
    };

    fetchResumes();
  }, [userId]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
    });

    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(db, "users", userId, "resumes", id));
        setResumes(resumes.filter((r) => r.id !== id));
        Swal.fire("Deleted!", "Your resume has been deleted.", "success");
      } catch (error) {
        Swal.fire("Error", "Failed to delete resume.", "error");
      }
    }
  };

  if (loading) {
    return <p className="text-center mt-40 text-xl text-gray-600">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 pt-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Your Resumes</h1>
          <button
            onClick={() => navigate("/builder")}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition duration-300"
          >
            + Build New
          </button>
        </div>

        
        {resumes.length === 0 ? (
          <p className="text-center text-gray-500 mt-20 text-xl">
            No resumes found. Start by building your first resume!
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((r) => {
              const resData = r.resume || {};
              const template = r.template || {};
              return (
                <div
                  key={r.id}
                  className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between"
                >
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                      {resData.name || "Unnamed Resume"}
                    </h2>
                    <p className="text-gray-600 mb-1">
                      <strong>Email:</strong> {resData.email || "-"}
                    </p>
                    <p className="text-gray-600 mb-1">
                      <strong>Phone:</strong> {resData.phone || "-"}
                    </p>
                    <p className="text-gray-600 mb-2">
                      <strong>Skills:</strong>{" "}
                      {resData.skills?.map((s) => s.name).join(", ") || "None"}
                    </p>
                    <p className="text-gray-600 mb-1">
                      <strong>Template:</strong> {template.name || "Default"}
                    </p>
                  </div>

                  <div className="flex justify-end gap-2 mt-4">
                    <button
                      onClick={() => navigate("/builder", { state: { resumeToEdit: r } })}
                      className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition duration-300 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition duration-300 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
