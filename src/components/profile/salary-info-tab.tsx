'use client';

import { useState, useEffect } from 'react';
import { SalaryInfo } from '@/types';
import { useData } from '@/context/data-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface SalaryInfoTabProps {
  userId: string;
  salaryInfo?: SalaryInfo;
  isEditable: boolean;
}

export function SalaryInfoTab({ userId, salaryInfo, isEditable }: SalaryInfoTabProps) {
  const { updateSalaryInfo } = useData();
  const [formData, setFormData] = useState<Partial<SalaryInfo>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (salaryInfo) {
      setFormData(salaryInfo);
    }
  }, [salaryInfo]);

  if (!salaryInfo) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No salary information available
      </div>
    );
  }

  const handleChange = (field: keyof SalaryInfo, value: number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      updateSalaryInfo(userId, formData);
    } finally {
      setIsSaving(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate derived values
  const monthlyWage = formData.monthlyWage || salaryInfo.monthlyWage;
  const basicSalaryPercent = formData.basicSalaryPercent || salaryInfo.basicSalaryPercent;
  const hraPercent = formData.hraPercent || salaryInfo.hraPercent;
  const standardAllowance = formData.standardAllowance || salaryInfo.standardAllowance;
  const performanceBonusPercent = formData.performanceBonusPercent || salaryInfo.performanceBonusPercent;
  const ltaPercent = formData.ltaPercent || salaryInfo.ltaPercent;
  const pfEmployeePercent = formData.pfEmployeePercent || salaryInfo.pfEmployeePercent;
  const professionalTax = formData.professionalTax || salaryInfo.professionalTax;

  const basicSalary = (monthlyWage * basicSalaryPercent) / 100;
  const hra = (basicSalary * hraPercent) / 100;
  const performanceBonus = (monthlyWage * performanceBonusPercent) / 100;
  const lta = (monthlyWage * ltaPercent) / 100;
  const componentsSum = basicSalary + hra + standardAllowance + performanceBonus + lta;
  const fixedAllowance = monthlyWage - componentsSum;
  const pfEmployee = (basicSalary * pfEmployeePercent) / 100;
  const totalDeductions = pfEmployee + professionalTax;
  const netSalary = monthlyWage - totalDeductions;

  return (
    <div className="grid gap-6">
      {/* Wage Information */}
      <Card>
        <CardHeader>
          <CardTitle>Wage Information</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Monthly Wage</Label>
            <Input
              type="number"
              value={monthlyWage}
              onChange={(e) => handleChange('monthlyWage', parseFloat(e.target.value))}
              disabled={!isEditable}
            />
          </div>
          <div className="space-y-2">
            <Label>Yearly Wage</Label>
            <Input value={formatCurrency(monthlyWage * 12)} disabled />
          </div>
          <div className="space-y-2">
            <Label>Working Days per Week</Label>
            <Input
              type="number"
              value={formData.workingDaysPerWeek || salaryInfo.workingDaysPerWeek}
              onChange={(e) => handleChange('workingDaysPerWeek', parseInt(e.target.value))}
              disabled={!isEditable}
            />
          </div>
          <div className="space-y-2">
            <Label>Break Time (minutes)</Label>
            <Input
              type="number"
              value={formData.breakTimeMinutes || salaryInfo.breakTimeMinutes}
              onChange={(e) => handleChange('breakTimeMinutes', parseInt(e.target.value))}
              disabled={!isEditable}
            />
          </div>
        </CardContent>
      </Card>

      {/* Salary Components */}
      <Card>
        <CardHeader>
          <CardTitle>Salary Components (Auto-Calculated)</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Basic Salary ({basicSalaryPercent}% of Wage)</Label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={basicSalaryPercent}
                onChange={(e) => handleChange('basicSalaryPercent', parseFloat(e.target.value))}
                disabled={!isEditable}
                className="w-20"
                placeholder="%"
              />
              <Input value={formatCurrency(basicSalary)} disabled className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>HRA ({hraPercent}% of Basic)</Label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={hraPercent}
                onChange={(e) => handleChange('hraPercent', parseFloat(e.target.value))}
                disabled={!isEditable}
                className="w-20"
                placeholder="%"
              />
              <Input value={formatCurrency(hra)} disabled className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Standard Allowance</Label>
            <Input
              type="number"
              value={standardAllowance}
              onChange={(e) => handleChange('standardAllowance', parseFloat(e.target.value))}
              disabled={!isEditable}
            />
          </div>
          <div className="space-y-2">
            <Label>Performance Bonus ({performanceBonusPercent}%)</Label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={performanceBonusPercent}
                onChange={(e) => handleChange('performanceBonusPercent', parseFloat(e.target.value))}
                disabled={!isEditable}
                className="w-20"
                placeholder="%"
              />
              <Input value={formatCurrency(performanceBonus)} disabled className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Leave Travel Allowance ({ltaPercent}%)</Label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={ltaPercent}
                onChange={(e) => handleChange('ltaPercent', parseFloat(e.target.value))}
                disabled={!isEditable}
                className="w-20"
                placeholder="%"
              />
              <Input value={formatCurrency(lta)} disabled className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Fixed Allowance (Auto-adjusted)</Label>
            <Input
              value={formatCurrency(fixedAllowance)}
              disabled
              className={fixedAllowance < 0 ? 'border-red-500' : ''}
            />
            {fixedAllowance < 0 && (
              <p className="text-xs text-red-500">
                Components exceed wage. Reduce percentages.
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Deductions */}
      <Card>
        <CardHeader>
          <CardTitle>Deductions</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>PF Employee ({pfEmployeePercent}% of Basic)</Label>
            <div className="flex gap-2">
              <Input
                type="number"
                value={pfEmployeePercent}
                onChange={(e) => handleChange('pfEmployeePercent', parseFloat(e.target.value))}
                disabled={!isEditable}
                className="w-20"
                placeholder="%"
              />
              <Input value={formatCurrency(pfEmployee)} disabled className="flex-1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>PF Employer ({salaryInfo.pfEmployerPercent}% of Basic)</Label>
            <Input value={formatCurrency((basicSalary * salaryInfo.pfEmployerPercent) / 100)} disabled />
          </div>
          <div className="space-y-2">
            <Label>Professional Tax (Fixed)</Label>
            <Input
              type="number"
              value={professionalTax}
              onChange={(e) => handleChange('professionalTax', parseFloat(e.target.value))}
              disabled={!isEditable}
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span>Gross Salary</span>
            <span className="font-medium">{formatCurrency(monthlyWage)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Total Deductions</span>
            <span>-{formatCurrency(totalDeductions)}</span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-bold">
            <span>Net Salary</span>
            <span className="text-green-600">{formatCurrency(netSalary)}</span>
          </div>
        </CardContent>
      </Card>

      {isEditable && (
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={isSaving || fixedAllowance < 0}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      )}
    </div>
  );
}
