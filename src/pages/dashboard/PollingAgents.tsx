import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Pencil, Trash2, KeyRound, ToggleLeft, ToggleRight, ChevronLeft, ChevronRight, Users } from "lucide-react";
import { toast } from "sonner";

import type { AppDispatch, RootState } from "@/store/store";
import {
  fetchAgentsThunk,
  createAgentThunk,
  updateAgentThunk,
  updateAgentStatusThunk,
  deleteAgentThunk,
  changeAgentPasswordThunk,
  clearError,
} from "@/store/pollingAgentsSlice";
import type { PollingAgent, CreateAgentPayload, UpdateAgentPayload, AgentStatus } from "@/store/pollingAgentsService";

import PageHero from "@/components/dashboard/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const STATUS_COLORS: Record<AgentStatus, string> = {
  ACTIVE: "bg-green-500/10 text-green-700 dark:text-green-400",
  DEACTIVE: "bg-muted text-muted-foreground",
  BLOCKED: "bg-red-500/10 text-red-600",
  DELETED: "bg-red-500/10 text-red-600",
  SUSPENDED: "bg-yellow-500/10 text-yellow-700",
};

const EMPTY_CREATE: CreateAgentPayload = {
  loginId: "", password: "", firstName: "", lastName: "",
  email: "", phone: "", address: "", city: "", state: "", zipCode: "",
};

export default function PollingAgents() {
  const dispatch = useDispatch<AppDispatch>();
  const { agents, total, page, totalPages, loading, actionLoading, error } =
    useSelector((s: RootState) => s.pollingAgents);

  // dialogs
  const [createOpen, setCreateOpen] = useState(false);
  const [editAgent, setEditAgent] = useState<PollingAgent | null>(null);
  const [deleteAgent, setDeleteAgent] = useState<PollingAgent | null>(null);
  const [pwAgent, setPwAgent] = useState<PollingAgent | null>(null);

  // forms
  const [createForm, setCreateForm] = useState<CreateAgentPayload>(EMPTY_CREATE);
  const [editForm, setEditForm] = useState<UpdateAgentPayload>({});
  const [pwForm, setPwForm] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });

  useEffect(() => {
    dispatch(fetchAgentsThunk({ page: 1, limit: 10 }));
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const goToPage = (p: number) => dispatch(fetchAgentsThunk({ page: p, limit: 10 }));

  // CREATE
  const handleCreate = async () => {
    const result = await dispatch(createAgentThunk(createForm));
    if (createAgentThunk.fulfilled.match(result)) {
      toast.success("Polling agent created successfully");
      setCreateOpen(false);
      setCreateForm(EMPTY_CREATE);
    }
  };

  // EDIT
  const openEdit = (agent: PollingAgent) => {
    setEditAgent(agent);
    setEditForm({
      firstName: agent.firstName, lastName: agent.lastName,
      email: agent.email, phone: agent.phone,
      address: agent.address ?? "", city: agent.city ?? "",
      state: agent.state ?? "", zipCode: agent.zipCode ?? "",
    });
  };

  const handleEdit = async () => {
    if (!editAgent) return;
    const result = await dispatch(updateAgentThunk({ id: editAgent.id, payload: editForm }));
    if (updateAgentThunk.fulfilled.match(result)) {
      toast.success("Agent updated successfully");
      setEditAgent(null);
    }
  };

  // STATUS TOGGLE
  const handleToggleStatus = async (agent: PollingAgent) => {
    const next: AgentStatus = agent.status === "ACTIVE" ? "DEACTIVE" : "ACTIVE";
    const result = await dispatch(updateAgentStatusThunk({ id: agent.id, status: next }));
    if (updateAgentStatusThunk.fulfilled.match(result)) {
      toast.success(`Agent ${next === "ACTIVE" ? "activated" : "deactivated"}`);
    }
  };

  // DELETE
  const handleDelete = async () => {
    if (!deleteAgent) return;
    const result = await dispatch(deleteAgentThunk(deleteAgent.id));
    if (deleteAgentThunk.fulfilled.match(result)) {
      toast.success("Agent deleted successfully");
      setDeleteAgent(null);
    }
  };

  // CHANGE PASSWORD
  const handleChangePassword = async () => {
    if (!pwAgent) return;
    const result = await dispatch(changeAgentPasswordThunk({ id: pwAgent.id, ...pwForm }));
    if (changeAgentPasswordThunk.fulfilled.match(result)) {
      toast.success("Password changed successfully");
      setPwAgent(null);
      setPwForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    }
  };

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Field operations"
        title="Polling Agents"
        description="Manage polling agents assigned to booths — create, update, control access, and monitor status."
        stats={[
          { label: "Total agents", value: String(total), icon: <Users className="h-4 w-4" />, note: "Registered in system" },
          { label: "Active", value: String(agents.filter((a) => a.status === "ACTIVE").length), icon: <Users className="h-4 w-4" />, note: "Currently active" },
        ]}
      />

      <Card className="panel-surface border-0">
        <CardContent className="space-y-4 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{total} agent{total !== 1 ? "s" : ""} total</p>
            <Button onClick={() => setCreateOpen(true)} className="gap-2 rounded-xl">
              <Plus className="h-4 w-4" /> Add Agent
            </Button>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agent</TableHead>
                  <TableHead>Login ID</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Registration PIN</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agents.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                      No polling agents found.
                    </TableCell>
                  </TableRow>
                ) : agents.map((agent) => (
                  <TableRow key={agent.id}>
                    <TableCell>
                      <div>
                        <p className="font-semibold">{agent.firstName} {agent.lastName}</p>
                        <p className="text-xs text-muted-foreground">{agent.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs font-semibold">{agent.loginId}</TableCell>
                    <TableCell>{agent.phone}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold tracking-wider">
                          {agent.registrationPin ?? "—"}
                        </span>
                        {agent.pinValidated && (
                          <span className="rounded-full bg-green-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-green-700 dark:text-green-400">Used</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_COLORS[agent.status]}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${agent.status === "ACTIVE" ? "bg-green-500" : "bg-muted-foreground"}`} />
                        {agent.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg" onClick={() => openEdit(agent)} title="Edit">
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg" onClick={() => handleToggleStatus(agent)} title="Toggle status" disabled={actionLoading}>
                          {agent.status === "ACTIVE"
                            ? <ToggleRight className="h-3.5 w-3.5 text-green-600" />
                            : <ToggleLeft className="h-3.5 w-3.5 text-muted-foreground" />}
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg" onClick={() => setPwAgent(agent)} title="Change password">
                          <KeyRound className="h-3.5 w-3.5" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg text-destructive hover:text-destructive" onClick={() => setDeleteAgent(agent)} title="Delete">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-muted-foreground">Page {page} of {totalPages}</p>
              <div className="flex gap-1">
                <Button size="icon" variant="outline" className="h-8 w-8 rounded-lg" disabled={page <= 1} onClick={() => goToPage(page - 1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="h-8 w-8 rounded-lg" disabled={page >= totalPages} onClick={() => goToPage(page + 1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* CREATE DIALOG */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Add Polling Agent</DialogTitle></DialogHeader>
          <div className="grid gap-3 py-2 sm:grid-cols-2">
            {(["firstName", "lastName", "loginId", "email", "phone", "password"] as const).map((field) => (
              <div key={field} className="space-y-1">
                <Label className="capitalize text-xs">{field.replace(/([A-Z])/g, " $1")}</Label>
                <Input
                  type={field === "password" ? "password" : "text"}
                  value={createForm[field]}
                  onChange={(e) => setCreateForm((p) => ({ ...p, [field]: e.target.value }))}
                  className="h-10 rounded-xl"
                />
              </div>
            ))}
            {(["address", "city", "state", "zipCode"] as const).map((field) => (
              <div key={field} className="space-y-1">
                <Label className="capitalize text-xs">{field.replace(/([A-Z])/g, " $1")}</Label>
                <Input
                  value={createForm[field] ?? ""}
                  onChange={(e) => setCreateForm((p) => ({ ...p, [field]: e.target.value }))}
                  className="h-10 rounded-xl"
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={actionLoading}>
              {actionLoading ? "Creating..." : "Create Agent"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* EDIT DIALOG */}
      <Dialog open={!!editAgent} onOpenChange={(o) => !o && setEditAgent(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Edit Agent</DialogTitle></DialogHeader>
          <div className="grid gap-3 py-2 sm:grid-cols-2">
            {(["firstName", "lastName", "email", "phone", "address", "city", "state", "zipCode"] as const).map((field) => (
              <div key={field} className="space-y-1">
                <Label className="capitalize text-xs">{field.replace(/([A-Z])/g, " $1")}</Label>
                <Input
                  value={(editForm as Record<string, string>)[field] ?? ""}
                  onChange={(e) => setEditForm((p) => ({ ...p, [field]: e.target.value }))}
                  className="h-10 rounded-xl"
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditAgent(null)}>Cancel</Button>
            <Button onClick={handleEdit} disabled={actionLoading}>
              {actionLoading ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* CHANGE PASSWORD DIALOG */}
      <Dialog open={!!pwAgent} onOpenChange={(o) => !o && setPwAgent(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>Change Password</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            {(["oldPassword", "newPassword", "confirmPassword"] as const).map((field) => (
              <div key={field} className="space-y-1">
                <Label className="text-xs capitalize">{field.replace(/([A-Z])/g, " $1")}</Label>
                <Input
                  type="password"
                  value={pwForm[field]}
                  onChange={(e) => setPwForm((p) => ({ ...p, [field]: e.target.value }))}
                  className="h-10 rounded-xl"
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPwAgent(null)}>Cancel</Button>
            <Button onClick={handleChangePassword} disabled={actionLoading}>
              {actionLoading ? "Changing..." : "Change Password"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRM */}
      <AlertDialog open={!!deleteAgent} onOpenChange={(o) => !o && setDeleteAgent(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Agent</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>{deleteAgent?.firstName} {deleteAgent?.lastName}</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {actionLoading ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
