import { useParams } from "react-router-dom";
import { useRef } from "react";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Preview() {
  const { id } = useParams();
  const data = JSON.parse(localStorage.getItem("resumeData"));
  const printRef = useRef();

  if (!data) {
    return <p className="text-center mt-10">No resume data found</p>;
  }

  const handleDownload = async () => {
    const element = printRef.current;

    
    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");

    
    const pdf = new jsPDF("p", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${data.name}_Resume.pdf`);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      
      <div ref={printRef} className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6">
        {id === "1" && <TemplateOne data={data} />}
        {id === "2" && <TemplateTwo data={data} />}
        {id === "3" && <TemplateThree data={data} />}
      </div>

      <button
        onClick={handleDownload}
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
      >
        Download PDF
      </button>
    </div>
  );
}
