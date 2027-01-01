"use client";
import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

// UI Components
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import SpotlightCard from "@/components/ui/SpotlightCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Icons
import {
  Search,
  Clock,
  Filter,
  ChevronRight,
  Eye,
  CheckCircle2,
  XCircle,
  RotateCcw,
  FileText,
  Users,
  Compass,
  AlertTriangle,
  Send,
  Loader2,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  TrendingUp,
  BarChart3,
  X,
  FileDown,
  FileSpreadsheet,
  Calendar,
} from "lucide-react";
import clsx from "clsx";
import { useTheme } from "next-themes";

/* ============================================================
   TYPES
============================================================ */
interface CuriosityApplication {
  id: number;
  applicant: {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
  } | null;
  project_title: string;
  date: string;
  full_name: string;
  email: string;
  phone: string;
  organisation: string;
  elevator_pitch: string;
  team: string;
  problem_opportunity: string;
  solution_technology: string;
  current_status: string;
  unique_value_proposition: string;
  cost_budget: string;
  key_metrics: string;
  customer_segments: string;
  twelve_month_plan: string;
  status: "PENDING" | "UNDER_REVIEW" | "APPROVED" | "REJECTED" | "REVIEW_BACK";
  status_display: string;
  review_feedback: string;
  remark: string | null;
  submitted_at: string;
  updated_at: string;
  applicant_name?: string;
}

interface CuriosityStats {
  total: number;
  pending: number;
  under_review: number;
  review_back: number;
  approved: number;
  rejected: number;
}

/* ============================================================
   STATUS CONFIG
============================================================ */
const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  PENDING: {
    label: "Pending",
    color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    icon: Clock,
  },
  UNDER_REVIEW: {
    label: "Under Review",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    icon: Eye,
  },
  APPROVED: {
    label: "Approved",
    color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: CheckCircle2,
  },
  REJECTED: {
    label: "Rejected",
    color: "text-red-400 bg-red-400/10 border-red-400/20",
    icon: XCircle,
  },
  REVIEW_BACK: {
    label: "Sent Back",
    color: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    icon: RotateCcw,
  },
};

/* ============================================================
   MAIN COMPONENT
============================================================ */
const AdminCuriosityPage: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { user } = useAuth();

  const [applications, setApplications] = useState<CuriosityApplication[]>([]);
  const [stats, setStats] = useState<CuriosityStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Detail modal
  const [selectedApp, setSelectedApp] = useState<CuriosityApplication | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Action modal
  const [actionOpen, setActionOpen] = useState(false);
  const [actionType, setActionType] = useState<string>("");
  const [actionFeedback, setActionFeedback] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchApplications();
    fetchStats();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await api.get("/curiosity/admin/applications/");
      setApplications(res.data);
    } catch (err: any) {
      console.error("Error fetching Curiosity applications:", err);
      toast.error("Failed to load Curiosity applications");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await api.get("/curiosity/admin/statistics/");
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const handleStatusUpdate = async () => {
    if (!selectedApp || !actionType) return;
    if ((actionType === "REJECTED" || actionType === "REVIEW_BACK") && !actionFeedback.trim()) {
      toast.error("Please provide feedback");
      return;
    }

    setActionLoading(true);
    try {
      await api.patch(`/curiosity/admin/applications/${selectedApp.id}/update/`, {
        status: actionType,
        ...(actionFeedback.trim() && { review_feedback: actionFeedback }),
      });
      toast.success(`Application ${actionType === "APPROVED" ? "approved" : actionType === "REJECTED" ? "rejected" : actionType === "UNDER_REVIEW" ? "moved to review" : "sent back"} successfully`);
      setActionOpen(false);
      setActionFeedback("");
      setDetailOpen(false);
      fetchApplications();
      fetchStats();
    } catch (err: any) {
      console.error("Error updating status:", err);
      toast.error(err.response?.data?.error || "Failed to update status");
    } finally {
      setActionLoading(false);
    }
  };

  const openAction = (type: string) => {
    setActionType(type);
    setActionFeedback("");
    setActionOpen(true);
  };

  const filtered = applications.filter((app) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      (app.project_title || "").toLowerCase().includes(term) ||
      (app.full_name || app.applicant_name || "").toLowerCase().includes(term) ||
      (app.email || "").toLowerCase().includes(term) ||
      (app.organisation || "").toLowerCase().includes(term);
    const matchesStatus = statusFilter === "all" || app.status === statusFilter;

    let matchesDate = true;
    if (startDate || endDate) {
      const dateString = app.submitted_at || app.date;
      if (dateString) {
        const itemDate = new Date(dateString);
        if (!isNaN(itemDate.getTime())) {
          if (startDate) {
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);
            if (itemDate < start) matchesDate = false;
          }
          if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            if (itemDate > end) matchesDate = false;
          }
        }
      }
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  const exportPDF = async () => {
    if (filtered.length === 0) {
      toast.error("No applications to export");
      return;
    }

    try {
      toast.info("Generating PDF report...");
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 14;
      let y = 16;

      doc.setFillColor(15, 23, 42);
      doc.roundedRect(margin, y, pageWidth - margin * 2, 22, 2, 2, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(255, 255, 255);
      doc.text("I2EDC — Curiosity Project Applications Report", margin + 6, y + 9);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(203, 213, 225);
      const dateRangeStr =
        startDate || endDate
          ? `Date: ${startDate || "Earliest"} to ${endDate || "Latest"}`
          : "Date: All Time";
      const summaryText = `Generated: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}  |  Status: ${statusFilter === "all" ? "All" : statusFilter}  |  ${dateRangeStr}  |  Total: ${filtered.length}`;
      doc.text(summaryText, margin + 6, y + 17);

      y += 28;

      filtered.forEach((app, idx) => {
        const entryHeight = 26;
        if (y + entryHeight > pageHeight - 16) {
          doc.addPage();
          y = 16;
        }

        doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
        doc.setDrawColor(226, 232, 240);
        doc.roundedRect(margin, y, pageWidth - margin * 2, entryHeight, 1.5, 1.5, "FD");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(15, 23, 42);
        const title = `${idx + 1}. ${app.project_title || "(Untitled Project)"}`;
        const titleLines = doc.splitTextToSize(title, pageWidth - margin * 2 - 45);
        doc.text(titleLines[0] || title, margin + 4, y + 6);

        doc.setFontSize(8);
        doc.setFont("helvetica", "bold");
        let statusColor: [number, number, number] = [100, 116, 139];
        if (app.status === "APPROVED") statusColor = [16, 185, 129];
        else if (app.status === "REJECTED") statusColor = [239, 68, 68];
        else if (app.status === "UNDER_REVIEW") statusColor = [59, 130, 246];
        else if (app.status === "PENDING") statusColor = [234, 179, 8];
        else if (app.status === "REVIEW_BACK") statusColor = [249, 115, 22];

        doc.setTextColor(...statusColor);
        doc.text(`[${app.status}]`, pageWidth - margin - 4, y + 6, { align: "right" });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        doc.text(
          `Applicant: ${app.full_name || app.applicant_name || "N/A"}   |   Organisation: ${app.organisation || "N/A"}   |   Submitted: ${formatDate(app.submitted_at || app.date)}`,
          margin + 4,
          y + 12
        );

        doc.text(
          `Email: ${app.email || "N/A"}   |   Phone: ${app.phone || "N/A"}   |   Budget: ${app.cost_budget ? app.cost_budget.slice(0, 40) : "N/A"}`,
          margin + 4,
          y + 18
        );

        y += entryHeight + 3;
      });

      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        doc.setFontSize(8);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(148, 163, 184);
        doc.text(
          `I2EDC Portal  •  Page ${p} of ${totalPages}`,
          pageWidth / 2,
          pageHeight - 8,
          { align: "center" }
        );
      }

      const dateStr = new Date().toISOString().slice(0, 10);
      doc.save(`curiosity-applications-report-${dateStr}.pdf`);
      toast.success("PDF report downloaded successfully!");
    } catch (err) {
      console.error("Error generating PDF:", err);
      toast.error("Failed to generate PDF report");
    }
  };

  const exportExcel = () => {
    if (filtered.length === 0) {
      toast.error("No applications to export");
      return;
    }

    try {
      const headers = [
        "Application ID",
        "Project Title",
        "Applicant Full Name",
        "Email",
        "Phone",
        "Organisation",
        "Status",
        "Date",
        "Submitted At",
        "Last Updated",
        "Elevator Pitch",
        "Team",
        "Problem / Opportunity",
        "Solution / Technology",
        "Current Status",
        "Unique Value Proposition",
        "Cost & Budget",
        "Key Metrics",
        "Customer Segments",
        "12-Month Plan",
        "Review Feedback",
      ];

      const escapeCSV = (val: any) => {
        if (val === null || val === undefined) return '""';
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
      };

      const rows = filtered.map((app) => [
        app.id,
        app.project_title || "",
        app.full_name || app.applicant_name || "",
        app.email || "",
        app.phone || "",
        app.organisation || "",
        app.status || "",
        app.date || "",
        app.submitted_at || "",
        app.updated_at || "",
        app.elevator_pitch || "",
        app.team || "",
        app.problem_opportunity || "",
        app.solution_technology || "",
        app.current_status || "",
        app.unique_value_proposition || "",
        app.cost_budget || "",
        app.key_metrics || "",
        app.customer_segments || "",
        app.twelve_month_plan || "",
        app.review_feedback || "",
      ]);

      const csvContent =
        headers.map(escapeCSV).join(",") +
        "\r\n" +
        rows.map((row) => row.map(escapeCSV).join(",")).join("\r\n");

      const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.setAttribute("download", `curiosity-applications-${dateStr}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("Excel/CSV file downloaded successfully!");
    } catch (err) {
      console.error("Error exporting to Excel:", err);
      toast.error("Failed to export Excel file");
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatusBadge = (status: string) => {
    const cfg = statusConfig[status];
    if (!cfg) return <Badge variant="outline">{status}</Badge>;
    const Icon = cfg.icon;
    return (
      <span
        className={clsx(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border",
          cfg.color
        )}
      >
        <Icon className="w-3.5 h-3.5" />
        {cfg.label}
      </span>
    );
  };

  const pitchSections = selectedApp
    ? [
        { label: "Elevator Pitch / Problem Statement", value: selectedApp.elevator_pitch },
        { label: "Team Members & Roles", value: selectedApp.team },
        { label: "Problem Exploration & Novelty", value: selectedApp.problem_opportunity },
        { label: "Proposed Solution & Tech Architecture", value: selectedApp.solution_technology },
        { label: "Current Status & Readiness", value: selectedApp.current_status },
        { label: "Curiosity Value & Practical Impact", value: selectedApp.unique_value_proposition },
        { label: "Bill of Materials (BOM) & Budget", value: selectedApp.cost_budget },
        { label: "Milestones & Validation Criteria", value: selectedApp.key_metrics },
        { label: "Target Beneficiaries & Use-Cases", value: selectedApp.customer_segments },
        { label: "Roadmap & Execution Timeline", value: selectedApp.twelve_month_plan },
      ]
    : [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-3">
            <Compass className="w-8 h-8 text-cyan-500" />
            Curiosity Project Applications
          </h1>
          <p className="text-gray-500 dark:text-muted-foreground mt-1">
            Review, evaluate, and manage student innovation and prototyping proposals.
          </p>
        </div>

        {/* Export buttons */}
        <div className="flex items-center gap-2">
          <Button
            onClick={exportPDF}
            variant="outline"
            className="flex items-center gap-2 border-gray-300 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/5"
          >
            <FileDown className="w-4 h-4 text-rose-500" />
            <span>PDF Report</span>
          </Button>
          <Button
            onClick={exportExcel}
            variant="outline"
            className="flex items-center gap-2 border-gray-300 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/5"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
            <span>Export Excel</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Total", val: stats.total, color: "text-gray-900 dark:text-white", bg: "bg-gray-50 dark:bg-white/5" },
            { label: "Pending", val: stats.pending, color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10" },
            { label: "Under Review", val: stats.under_review, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
            { label: "Sent Back", val: stats.review_back, color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10" },
            { label: "Approved", val: stats.approved, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
            { label: "Rejected", val: stats.rejected, color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
          ].map((s, i) => (
            <SpotlightCard key={i} className={clsx("p-4 rounded-2xl border border-gray-100 dark:border-white/5", s.bg)}>
              <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-muted-foreground font-semibold">{s.label}</p>
              <p className={clsx("text-2xl sm:text-3xl font-bold mt-1", s.color)}>{s.val}</p>
            </SpotlightCard>
          ))}
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by project, applicant, or org..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 rounded-xl bg-white dark:bg-white/5 border-gray-200 dark:border-white/10"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px] rounded-xl bg-white dark:bg-white/5 border-gray-200 dark:border-white/10">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="UNDER_REVIEW">Under Review</SelectItem>
              <SelectItem value="REVIEW_BACK">Sent Back</SelectItem>
              <SelectItem value="APPROVED">Approved</SelectItem>
              <SelectItem value="REJECTED">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {loading ? (
          <div className="flex items-center justify-center p-16">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 dark:bg-white/[0.02] rounded-2xl border border-gray-100 dark:border-white/5">
            <Compass className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="text-base font-semibold text-gray-900 dark:text-white">No applications found</p>
            <p className="text-sm text-gray-500 dark:text-muted-foreground mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, delay: i * 0.03 }}
                >
                  <SpotlightCard
                    className="p-5 cursor-pointer bg-white dark:bg-black/20 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-all shadow-sm dark:shadow-none"
                    onClick={async () => {
                      try {
                        const res = await api.get(`/curiosity/admin/applications/${app.id}/`);
                        setSelectedApp(res.data);
                      } catch {
                        setSelectedApp(app);
                      }
                      setDetailOpen(true);
                    }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-base font-bold text-gray-900 dark:text-white truncate">
                            {app.project_title || "(Untitled)"}
                          </h3>
                          {getStatusBadge(app.status)}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" /> {app.full_name || "N/A"}
                          </span>
                          <span>{app.email || "N/A"}</span>
                          <span>{app.organisation || "N/A"}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-muted-foreground flex-shrink-0">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDate(app.submitted_at)}
                        </div>
                        <ChevronRight className="w-4 h-4 opacity-40" />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* DETAIL MODAL */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto border-gray-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] backdrop-blur-xl p-0">
          {selectedApp && (
            <>
              <div className="sticky top-0 z-20 bg-white dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-white/10 px-6 py-5">
                <DialogHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <DialogTitle className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {selectedApp.project_title}
                      </DialogTitle>
                      <DialogDescription className="text-gray-500 dark:text-muted-foreground flex items-center gap-2">
                        <span>{selectedApp.full_name || "N/A"}</span> • <span>{selectedApp.email || "N/A"}</span>
                      </DialogDescription>
                    </div>
                    {getStatusBadge(selectedApp.status)}
                  </div>
                </DialogHeader>
              </div>

              <div className="px-6 py-6 space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: "Phone", value: selectedApp.phone || "N/A" },
                    { label: "Organisation", value: selectedApp.organisation || "N/A" },
                    { label: "Date", value: formatDate(selectedApp.date) },
                    { label: "Submitted", value: formatDate(selectedApp.submitted_at) },
                    { label: "Last Updated", value: formatDate(selectedApp.updated_at) },
                    { label: "Applicant User", value: selectedApp.applicant?.username || "N/A" },
                  ].map((item, i) => (
                    <div key={i} className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                      <p className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-muted-foreground font-semibold mb-1">{item.label}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.value || "N/A"}</p>
                    </div>
                  ))}
                </div>

                {selectedApp.review_feedback && (
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
                    <p className="text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold mb-2 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" /> Review Feedback
                    </p>
                    <p className="text-sm text-amber-800 dark:text-amber-300 whitespace-pre-wrap">{selectedApp.review_feedback}</p>
                  </div>
                )}

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Curiosity Proposal Sections</h3>
                  {pitchSections.map((sec, i) => (
                    <div key={i} className="p-4 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
                      <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-muted-foreground font-semibold mb-2">{sec.label}</p>
                      <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                        {sec.value || "(Not provided)"}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                  {selectedApp.status === "PENDING" && (
                    <Button onClick={() => openAction("UNDER_REVIEW")} className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Eye className="w-4 h-4 mr-2" /> Move to Review
                    </Button>
                  )}
                  {(selectedApp.status === "PENDING" || selectedApp.status === "UNDER_REVIEW") && (
                    <>
                      <Button onClick={() => openAction("APPROVED")} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Approve
                      </Button>
                      <Button onClick={() => openAction("REJECTED")} className="bg-red-600 hover:bg-red-700 text-white">
                        <XCircle className="w-4 h-4 mr-2" /> Reject
                      </Button>
                      <Button onClick={() => openAction("REVIEW_BACK")} className="bg-orange-600 hover:bg-orange-700 text-white">
                        <RotateCcw className="w-4 h-4 mr-2" /> Send Back for Review
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ACTION DIALOG */}
      <Dialog open={actionOpen} onOpenChange={setActionOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {actionType === "APPROVED" && "Approve Application"}
              {actionType === "REJECTED" && "Reject Application"}
              {actionType === "REVIEW_BACK" && "Send Back for Review"}
              {actionType === "UNDER_REVIEW" && "Move to Under Review"}
            </DialogTitle>
            <DialogDescription>
              {actionType === "APPROVED" && "Are you sure you want to approve this Curiosity Project proposal?"}
              {actionType === "REJECTED" && "Provide feedback explaining why this application was rejected."}
              {actionType === "REVIEW_BACK" && "Provide specific feedback on what the applicant needs to revise."}
              {actionType === "UNDER_REVIEW" && "Mark this application as under review by the evaluation committee."}
            </DialogDescription>
          </DialogHeader>

          {(actionType === "REJECTED" || actionType === "REVIEW_BACK") && (
            <div className="space-y-2 py-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Feedback for Applicant <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                value={actionFeedback}
                onChange={(e) => setActionFeedback(e.target.value)}
                placeholder="Explain what needs to be improved or reasons for decision..."
                className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-cyan-500"
              />
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setActionOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleStatusUpdate}
              disabled={actionLoading}
              className={clsx(
                "text-white",
                actionType === "APPROVED" && "bg-emerald-600 hover:bg-emerald-700",
                actionType === "REJECTED" && "bg-red-600 hover:bg-red-700",
                actionType === "REVIEW_BACK" && "bg-orange-600 hover:bg-orange-700",
                actionType === "UNDER_REVIEW" && "bg-blue-600 hover:bg-blue-700"
              )}
            >
              {actionLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminCuriosityPage;
