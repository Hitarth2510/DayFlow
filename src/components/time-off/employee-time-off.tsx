'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/context/auth-context';
import { useData } from '@/context/data-context';
import { TimeOffType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function EmployeeTimeOff() {
  const { user } = useAuth();
  const { getTimeOffByUser, getTimeOffBalance, createTimeOffRequest } = useData();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    timeOffType: 'Paid' as TimeOffType,
    reason: '',
    attachment: null as File | null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeOffRequests = useMemo(() => {
    if (!user) return [];
    return getTimeOffByUser(user.id);
  }, [user, getTimeOffByUser]);

  const balance = user ? getTimeOffBalance(user.id) : undefined;

  const calculateAllocation = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const handleSubmit = async () => {
    if (!user || !formData.startDate || !formData.endDate) return;

    setIsSubmitting(true);
    try {
      createTimeOffRequest({
        userId: user.id,
        user: user,
        startDate: formData.startDate,
        endDate: formData.endDate,
        timeOffType: formData.timeOffType,
        allocation: calculateAllocation(),
        reason: formData.reason,
        attachment: formData.attachment ? formData.attachment.name : undefined,
        status: 'Pending',
      });

      setIsDialogOpen(false);
      setFormData({
        startDate: '',
        endDate: '',
        timeOffType: 'Paid',
        reason: '',
        attachment: null,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Approved</Badge>;
      case 'Rejected':
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Rejected</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Pending</Badge>;
    }
  };

  const availablePaidTimeOff = balance
    ? balance.paidTimeOff - balance.usedPaidTimeOff
    : 0;
  const availableSickTimeOff = balance
    ? balance.sickTimeOff - balance.usedSickTimeOff
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Time Off</h1>
          <p className="text-muted-foreground">Request and view your time off</p>
        </div>

        <Button onClick={() => setIsDialogOpen(true)}>+ New Request</Button>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Paid Time Off (Available)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{availablePaidTimeOff} days</div>
            <p className="text-xs text-muted-foreground mt-1">
              Used: {balance?.usedPaidTimeOff || 0} / {balance?.paidTimeOff || 0}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Sick Time Off (Available)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{availableSickTimeOff} days</div>
            <p className="text-xs text-muted-foreground mt-1">
              Used: {balance?.usedSickTimeOff || 0} / {balance?.sickTimeOff || 0}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Time Off Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Time Off Type</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {timeOffRequests.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No time off requests found
                  </TableCell>
                </TableRow>
              ) : (
                timeOffRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>{request.startDate}</TableCell>
                    <TableCell>{request.endDate}</TableCell>
                    <TableCell>{request.timeOffType}</TableCell>
                    <TableCell>{request.allocation}</TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* New Request Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>New Time Off Request</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Employee</Label>
              <Input value={user?.name || ''} disabled />
            </div>

            <div className="space-y-2">
              <Label>Time Off Type</Label>
              <Select
                value={formData.timeOffType}
                onValueChange={(value: TimeOffType) =>
                  setFormData((prev) => ({ ...prev, timeOffType: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Sick">Sick</SelectItem>
                  <SelectItem value="Unpaid">Unpaid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, startDate: e.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, endDate: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Allocation (Days)</Label>
              <Input value={calculateAllocation()} disabled />
            </div>

            <div className="space-y-2">
              <Label>Reason</Label>
              <Textarea
                value={formData.reason}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, reason: e.target.value }))
                }
                placeholder="Enter reason for time off..."
              />
            </div>

            {formData.timeOffType === 'Sick' && (
              <div className="space-y-2">
                <Label>Attachment (Required for Sick Leave)</Label>
                <Input
                  type="file"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      attachment: e.target.files?.[0] || null,
                    }))
                  }
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Discard
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={
                isSubmitting ||
                !formData.startDate ||
                !formData.endDate ||
                (formData.timeOffType === 'Sick' && !formData.attachment)
              }
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
