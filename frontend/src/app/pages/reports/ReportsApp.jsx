import React, { useState } from "react";
import { NewReportPage } from "./pages/NewReportPage.jsx";
import { PreviewReportPage } from "./pages/PreviewReportPage.jsx";
import { ExportReportPage } from "./pages/ExportReportPage.jsx";
import { ReportViewPage } from "./pages/ReportViewPage.jsx";

// ─── ROOT — Router ────────────────────────────────────────────────────────────
// Accepts userRole prop so pages know whether the user is a Supervisor or Admin.
export default function ReportsApp({ userRole }) {
  const [page, setPage] = useState("new-report");
  const [params, setParams] = useState({});

  const navigate = (nextPage, nextParams = {}) => {
    setPage(nextPage);
    setParams(nextParams);
  };

  return (
    <div className="flex flex-col h-full min-h-0 bg-[#f8faf9] font-sans overflow-hidden">
      {page === "new-report" && <NewReportPage navigate={navigate} userRole={userRole} />}
      {page === "preview" && <PreviewReportPage navigate={navigate} reportType={params.reportType || "intern"} />}
      {page === "export" && <ExportReportPage navigate={navigate} reportType={params.reportType || "intern"} />}
      {page === "report-view" && <ReportViewPage navigate={navigate} reportType={params.reportType || "intern"} />}
    </div>
  );
}