import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

// Generate Unique Report ID
function generateReportId() {
  const random = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();

  return `CM-${new Date().getFullYear()}-${random}`;
}

// Save Report
export async function saveReport(report) {
  const reportId = generateReportId();

  const reportData = {
    // Tracking
    reportId,

    // Citizen Details
    email: report.email,

    // Complaint Details
    title: report.title,
    description: report.description,

    category: report.category,
    priority: report.priority,

    department: report.department,
    severity: report.severity,

    estimated_resolution:
      report.estimated_resolution,

    suggestion: report.suggestion,

    // Location
    latitude: report.latitude || null,
    longitude: report.longitude || null,

    // Complaint Status
    status: "Pending",

    // Timestamp
    createdAt: serverTimestamp(),
  };

  await addDoc(
    collection(db, "reports"),
    reportData
  );

  return reportId;
}