/**
 * Exports a rendered ComplaintTimeline container to an A4 PDF using html2canvas + jsPDF,
 * matching the pagination pattern used in AIReports.
 */
export async function downloadTimelinePdf({
  containerEl,
  complaintId = "complaint",
  title = "Complaint Timeline",
}) {
  if (!containerEl) return;

  const html2canvas = (await import("html2canvas")).default;
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF("p", "mm", "a4");
  const margin = 12;
  const pageWidth = 210;
  const pageHeight = 297;
  const usableWidth = pageWidth - margin * 2;
  const maxY = pageHeight - margin;

  // Header
  doc.setFontSize(14);
  doc.setTextColor(30, 58, 95);
  doc.text("Bihar Sahyog Helpline Portal", margin, margin + 4);

  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(`${title} - ${complaintId}`, margin, margin + 11);

  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Generated: ${new Date().toLocaleString("en-IN")}`,
    margin,
    margin + 16,
  );

  doc.setDrawColor(226, 232, 240);
  doc.line(margin, margin + 19, pageWidth - margin, margin + 19);

  let currentY = margin + 24;

  // Capture each timeline item individually to avoid splitting cards across page breaks
  const timelineRoot = containerEl.firstElementChild || containerEl;
  const rawChildren = Array.from(timelineRoot.children || []);
  const eventItems = rawChildren.filter(
    (el) => !el.classList.contains("w-0.5"),
  );
  const targets = eventItems.length > 0 ? eventItems : [timelineRoot];

  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const canvas = await html2canvas(item, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      onclone: (clonedDoc) => {
        clonedDoc.documentElement.classList.remove("dark");
      },
    });

    const imgData = canvas.toDataURL("image/png");
    const itemHeight = (canvas.height * usableWidth) / canvas.width;

    if (currentY + itemHeight > maxY && currentY > margin + 24) {
      doc.addPage();
      currentY = margin;
    }

    doc.addImage(
      imgData,
      "PNG",
      margin,
      currentY,
      usableWidth,
      itemHeight,
      "",
      "FAST",
    );
    currentY += itemHeight + 3;
  }

  const safeId = String(complaintId || "complaint").replace(/[^a-zA-Z0-9_-]/g, "_");
  const dateStr = new Date().toISOString().slice(0, 10);
  doc.save(`Complaint_Timeline_${safeId}_${dateStr}.pdf`);
}
