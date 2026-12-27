import { useState } from "react";
import { useAdminListRegistrations, getAdminListRegistrationsQueryKey, useGetAdminStats, getGetAdminStatsQueryKey, useUpdateRegistrationStatus, setExtraHeaders } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Shield, Users, Clock, CheckCircle2, IndianRupee, LogOut, Calendar, TrendingUp, RotateCw, AlertTriangle } from "lucide-react";
import { SEO } from "@/components/seo";


const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  scheduled: "bg-blue-100 text-blue-700 border-blue-200",
  completed: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

function AdminLogin({ onLogin }: { onLogin: (key: string) => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const result = await fetch(`${import.meta.env.BASE_URL}api/admin/stats`, {
        headers: { "x-admin-key": password },
      });
      if (!result.ok) {
        setError(result.status === 401 ? "Incorrect password." : "Login unavailable.");
        return;
      }
      setExtraHeaders({ "x-admin-key": password });
      onLogin(password);
    } catch {
      setError("Login unavailable.");
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border rounded-2xl p-8 w-full max-w-sm shadow-lg"
      >
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold mb-1">Admin Login</h1>
        <p className="text-sm text-muted-foreground mb-6">WhatsNext Dashboard — Authorized Access Only</p>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
          <Input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            data-testid="input-admin-password"
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button type="submit" className="w-full" data-testid="button-admin-login">
            Login to Dashboard
          </Button>
        </form>
      </motion.div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string | number; color: string }) {
  return (
    <div className="bg-card border rounded-xl p-5 shadow-sm">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function UpdateDialog({ registration, onUpdate }: { registration: { id: number; status: string; adminNotes?: string | null; scheduledAt?: string | null }; onUpdate: () => void }) {
  const [status, setStatus] = useState(registration.status);
  const [scheduledAt, setScheduledAt] = useState(registration.scheduledAt ? registration.scheduledAt.slice(0, 16) : "");
  const [adminNotes, setAdminNotes] = useState(registration.adminNotes ?? "");
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const updateStatus = useUpdateRegistrationStatus();

  const handleUpdate = async () => {
    try {
      await updateStatus.mutateAsync({
        id: registration.id,
        data: {
          status: status as "pending" | "scheduled" | "completed" | "cancelled",
          scheduledAt: scheduledAt || null,
          adminNotes: adminNotes || null,
        }
      });
      toast({ title: "Updated successfully!" });
      setOpen(false);
      onUpdate();
    } catch {
      toast({ title: "Update failed", variant: "destructive" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" data-testid={`button-update-${registration.id}`}>
          <Calendar className="h-3.5 w-3.5 mr-1.5" /> Update
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Registration #{registration.id}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <label className="text-sm font-medium">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="mt-1.5" data-testid="select-status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium">Schedule Date & Time</label>
            <Input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="mt-1.5"
              data-testid="input-scheduled-at"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Admin Notes</label>
            <Textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add notes about this student..."
              className="mt-1.5 resize-none"
              rows={3}
              data-testid="input-admin-notes"
            />
          </div>
          <Button onClick={handleUpdate} disabled={updateStatus.isPending} className="w-full" data-testid="button-save-update">
            {updateStatus.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Admin() {
  const [adminKey, setAdminKey] = useState("");
  const isLoggedIn = Boolean(adminKey);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isReseeding, setIsReseeding] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleReseedCareers = async () => {
    if (!confirm("This will replace all career roadmaps, videos, and FAQs with the latest quality data. Continue?")) return;
    setIsReseeding(true);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL || "/"}api/admin/reseed-careers`, {
        method: "POST",
        headers: { "x-admin-key": adminKey },
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: data.message || "Careers reseeded successfully!" });
      } else {
        toast({ title: data.error || "Reseed failed", variant: "destructive" });
      }
    } catch {
      toast({ title: "Reseed failed — check your connection", variant: "destructive" });
    } finally {
      setIsReseeding(false);
    }
  };

  const { data: stats, isLoading: isLoadingStats } = useGetAdminStats({
    query: {
      enabled: isLoggedIn,
      queryKey: getGetAdminStatsQueryKey(),
      // Pass admin key via headers — we'll use a custom fetch override
    }
  });

  const activeFilter = statusFilter !== "all" ? { status: statusFilter as "pending" | "scheduled" | "completed" | "cancelled" } : {};
  const { data: registrations, isLoading: isLoadingRegs } = useAdminListRegistrations(
    activeFilter,
    {
      query: {
        enabled: isLoggedIn,
        queryKey: getAdminListRegistrationsQueryKey(activeFilter),
      }
    }
  );

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: getAdminListRegistrationsQueryKey({}) });
    queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
  };

  if (!isLoggedIn) {
    return (
      <>
        <SEO title="Admin Login" description="Admin dashboard for WhatsNext career guidance platform." canonicalPath="/admin" noIndex />
        <AdminLogin onLogin={setAdminKey} />
      </>
    );
  }

  return (
    <>
      <SEO title="Admin Dashboard" description="Manage registrations and view stats for WhatsNext career guidance platform." canonicalPath="/admin" noIndex />
    <div className="min-h-screen bg-muted/20">
      {/* Header */}
      <div className="bg-card border-b px-6 py-4 flex items-center justify-between sticky top-16 z-40">
        <div>
          <h1 className="font-bold text-lg">Admin Dashboard</h1>
          <p className="text-xs text-muted-foreground">WhatsNext — Student Registrations</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => { setExtraHeaders({}); setAdminKey(""); queryClient.clear(); }} className="text-muted-foreground">
          <LogOut className="h-4 w-4 mr-1.5" /> Logout
        </Button>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {isLoadingStats ? (
            Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)
          ) : stats ? (
            <>
              <StatCard icon={Users} label="Total Registrations" value={stats.totalRegistrations} color="bg-primary/10 text-primary" />
              <StatCard icon={Clock} label="Pending" value={stats.pendingRegistrations} color="bg-amber-100 text-amber-600" />
              <StatCard icon={Calendar} label="Scheduled" value={stats.scheduledRegistrations} color="bg-blue-100 text-blue-600" />
              <StatCard icon={CheckCircle2} label="Completed" value={stats.completedRegistrations} color="bg-green-100 text-green-600" />
              <StatCard icon={IndianRupee} label="Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} color="bg-emerald-100 text-emerald-600" />
            </>
          ) : null}
        </div>

        {/* Data Management */}
        <div className="bg-card border rounded-xl p-5 shadow-sm mb-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h2 className="font-semibold">Data Management</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Update all career roadmaps, YouTube links, and FAQs with the latest quality content from the codebase.
          </p>
          <Button variant="outline" size="sm" onClick={handleReseedCareers} disabled={isReseeding} className="border-amber-200 text-amber-700 hover:bg-amber-50">
            <RotateCw className={`h-4 w-4 mr-1.5 ${isReseeding ? "animate-spin" : ""}`} />
            {isReseeding ? "Reseeding..." : "Reseed Career Data"}
          </Button>
        </div>

        {/* Popular Careers */}
        {stats && stats.popularCareers.length > 0 && (
          <div className="bg-card border rounded-xl p-5 shadow-sm mb-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-primary" />
              <h2 className="font-semibold">Most Requested Careers</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {stats.popularCareers.map((c) => (
                <Badge key={c.title} variant="secondary" className="text-sm">
                  {c.title} <span className="ml-1.5 text-primary font-semibold">{c.count}</span>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Registrations Table */}
        <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
          <div className="p-5 border-b flex items-center justify-between flex-wrap gap-4">
            <h2 className="font-semibold text-lg">Student Registrations</h2>
            <div className="flex items-center gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40" data-testid="select-status-filter">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={handleRefresh} data-testid="button-refresh">
                Refresh
              </Button>
            </div>
          </div>

          {isLoadingRegs ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16 rounded-lg" />)}
            </div>
          ) : !registrations || registrations.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No registrations yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left px-5 py-3 text-muted-foreground font-medium">Student</th>
                    <th className="text-left px-5 py-3 text-muted-foreground font-medium hidden md:table-cell">Grade</th>
                    <th className="text-left px-5 py-3 text-muted-foreground font-medium hidden lg:table-cell">Career</th>
                    <th className="text-left px-5 py-3 text-muted-foreground font-medium">Status</th>
                    <th className="text-left px-5 py-3 text-muted-foreground font-medium hidden md:table-cell">Payment</th>
                    <th className="text-left px-5 py-3 text-muted-foreground font-medium hidden lg:table-cell">Date</th>
                    <th className="text-right px-5 py-3 text-muted-foreground font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((reg) => (
                    <motion.tr
                      key={reg.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-t hover:bg-muted/20 transition-colors"
                      data-testid={`row-registration-${reg.id}`}
                    >
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-medium">{reg.name}</p>
                          <p className="text-xs text-muted-foreground">{reg.email}</p>
                          <p className="text-xs text-muted-foreground">{reg.phone}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell text-muted-foreground">{reg.grade}</td>
                      <td className="px-5 py-4 hidden lg:table-cell text-muted-foreground">{reg.careerTitle ?? "—"}</td>
                      <td className="px-5 py-4">
                        <Badge className={`text-xs ${STATUS_COLORS[reg.status] ?? ""}`}>
                          {reg.status}
                        </Badge>
                        {reg.scheduledAt && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(reg.scheduledAt).toLocaleDateString("en-IN")}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <Badge className={reg.paymentStatus === "paid" ? "bg-green-100 text-green-700 text-xs" : "bg-muted text-muted-foreground text-xs"}>
                          {reg.paymentStatus}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 hidden lg:table-cell text-muted-foreground text-xs">
                        {new Date(reg.createdAt).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <UpdateDialog registration={reg} onUpdate={handleRefresh} />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
