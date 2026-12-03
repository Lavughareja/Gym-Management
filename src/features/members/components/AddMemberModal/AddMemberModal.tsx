import React, { useState, useEffect } from 'react';
import { X, Loader2, CheckCircle2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { addMemberAction } from '@/features/members/memberActions';
import { fetchDevicesAction } from '@/features/devices/deviceActions';
import { selectHasFeature } from '@/features/subscription/subscriptionSlice';

interface Props {
  onClose: () => void;
  onSave: (data: any) => void;
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 16px',
  border: '1.5px solid var(--border-color)',
  borderRadius: 10,
  fontSize: 15,
  color: 'var(--text-primary)',
  background: 'var(--bg-card)',
  outline: 'none',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 14,
  fontWeight: 700,
  color: 'var(--text-primary)',
  marginBottom: 8,
};

export const AddMemberModal: React.FC<Props> = ({ onClose, onSave }) => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [createdResult, setCreatedResult] = useState<any>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobileNo: '',
    dateOfBirth: '',
    secondaryPhone: '',
    emergencyNumber: '',
    bloodGroup: '',
    planId: '',
    startDate: '',
    amountPaid: '',
    extraDays: '',
    deviceUserId: '',
    biometricDeviceId: '',
  });

  const { plans: rawPlans } = useAppSelector((state: any) => state.plan);
  const { devices: rawDevices } = useAppSelector((state: any) => state.device);
  const plans: any[] = Array.isArray(rawPlans) ? rawPlans : [];
  const devices: any[] = Array.isArray(rawDevices) ? rawDevices : [];

  // Device fields only on plans with biometric integration
  const hasBiometric = useAppSelector(selectHasFeature('biometric'));
  const planLoaded = useAppSelector((state: any) => state.subscription.loaded);

  useEffect(() => {
    if (planLoaded && hasBiometric && devices.length === 0) {
      dispatch(fetchDevicesAction());
    }
  }, [dispatch, devices.length, planLoaded, hasBiometric]);

  // Default website plans to show if user hasn't created any yet
  const defaultPlans = [
    { _id: '111111111111111111111111', name: 'Starter', durationMonths: 1, basePrice: 1999 },
    { _id: '222222222222222222222222', name: 'Plus', durationMonths: 3, basePrice: 2999 },
    { _id: '333333333333333333333333', name: 'Professional', durationMonths: 6, basePrice: 4999 },
    { _id: '444444444444444444444444', name: 'Enterprise', durationMonths: 12, basePrice: 9999 },
  ];
  const displayPlans = plans.length > 0 ? plans : defaultPlans;

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }));

  // Auto-calculate end date from startDate + plan duration + extraDays
  const calcEndDate = (): string => {
    if (!form.startDate || !form.planId) return '';
    const selectedPlan = displayPlans.find(p => (p._id || p.id) === form.planId);
    if (!selectedPlan) return '';
    
    const d = new Date(form.startDate);
    d.setMonth(d.getMonth() + Number(selectedPlan.durationMonths || 1));
    if (form.extraDays) d.setDate(d.getDate() + Number(form.extraDays));
    return d.toISOString().split('T')[0];
  };
  const endDate = calcEndDate();

  const handleSubmit = async () => {
    setError('');
    if (!form.fullName.trim()) { setError('Full Name is required.'); return; }
    if (!form.email.trim()) { setError('Email is required.'); return; }
    if (!form.mobileNo.trim()) { setError('Mobile number is required.'); return; }

    setLoading(true);
    try {
      const payload: any = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        mobileNo: form.mobileNo.trim(),
      };
      if (form.dateOfBirth) payload.dateOfBirth = form.dateOfBirth;
      if (form.secondaryPhone.trim()) payload.secondaryPhone = form.secondaryPhone.trim();
      if (form.emergencyNumber.trim()) payload.emergencyNumber = form.emergencyNumber.trim();
      if (form.bloodGroup) payload.bloodGroup = form.bloodGroup;
      if (form.planId) payload.planId = form.planId;
      if (form.extraDays) payload.extraDays = Number(form.extraDays);
      if (form.startDate) payload.startDate = form.startDate;
      if (form.amountPaid) payload.amountPaid = Number(form.amountPaid);
      if (form.deviceUserId.trim()) payload.deviceUserId = Number(form.deviceUserId);
      if (form.biometricDeviceId) payload.biometricDeviceId = form.biometricDeviceId;

      const result = await dispatch(addMemberAction(payload));
      if (result) {
        if (typeof result === 'object' && (result.user || result.machineSync)) {
          setCreatedResult(result);
        } else {
          onSave(payload);
        }
      }
    } catch {
      setError('Failed to add member. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 [background:rgba(0,0,0,0.45)] z-1000 flex items-center justify-center p-4">
      <div className="[background:var(--bg-card)] rounded-[18px] w-full max-w-[520px] max-h-[90vh] flex flex-col overflow-hidden [box-shadow:0_8px_40px_rgba(0,0,0,0.18)]">
        {/* Header */}
        <div className="pt-6 pr-7 pb-0 pl-7 flex items-center justify-between">
          <h2 className="text-[20px] font-extrabold text-[color:var(--text-primary)] m-0">Add New Member</h2>
          <button className="[background:none] [border:none] cursor-pointer text-[color:var(--text-muted)] p-1 flex items-center"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto py-5 px-7">

          {/* Full Name */}
          <div className="mb-4.5">
            <label style={labelStyle}>Full Name</label>
            <input
              style={inputStyle}
              placeholder="Member Name"
              value={form.fullName}
              onChange={set('fullName')}
            />
          </div>

          {/* Email */}
          <div className="mb-4.5">
            <label style={labelStyle}>Email Address</label>
            <input
              style={inputStyle}
              type="email"
              placeholder="member@example.com"
              value={form.email}
              onChange={set('email')}
            />
          </div>

          {/* Mobile */}
          <div className="mb-4.5">
            <label style={labelStyle}>Mobile Number</label>
            <input
              style={inputStyle}
              type="tel"
              placeholder="9876543210"
              value={form.mobileNo}
              onChange={set('mobileNo')}
            />
          </div>

          {/* Date of Birth */}
          <div className="mb-4.5">
            <label style={labelStyle}>Date of Birth</label>
            <input
              style={inputStyle}
              type="date"
              value={form.dateOfBirth}
              onChange={set('dateOfBirth')}
            />
          </div>

          {/* Blood Group */}
          <div className="mb-4.5">
            <label style={labelStyle}>Blood Group</label>
            <select style={inputStyle} value={form.bloodGroup} onChange={set('bloodGroup')}>
              <option value="">Select Blood Group</option>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          {/* Emergency Contact */}
          <div className="mb-4.5">
            <label style={labelStyle}>Emergency Contact</label>
            <input
              style={inputStyle}
              type="tel"
              placeholder="Emergency number (optional)"
              value={form.emergencyNumber}
              onChange={set('emergencyNumber')}
            />
          </div>

          {/* Plan Selection */}
          <div className="mb-4.5">
            <label style={labelStyle}>Membership Plan</label>
            <select
              style={inputStyle}
              value={form.planId}
              onChange={(e) => {
                set('planId')(e);
                const p = displayPlans.find(plan => (plan._id || plan.id) === e.target.value);
                if (p) {
                  setForm(f => ({ ...f, amountPaid: String(p.basePrice || 0) }));
                }
              }}
            >
              <option value="">-- Choose a Plan --</option>
              {displayPlans.map(p => (
                <option key={p._id || p.id} value={p._id || p.id}>
                  {p.name} - {p.durationMonths} Months (₹{p.basePrice})
                </option>
              ))}
            </select>
          </div>

          {/* Start Date + Extra Days in one row */}
          <div className="grid [grid-template-columns:1fr_1fr] gap-3.5 mb-4.5">
            <div>
              <label style={labelStyle}>Start Date</label>
              <input
                style={inputStyle}
                type="date"
                value={form.startDate}
                onChange={set('startDate')}
              />
            </div>
            <div>
              <label style={labelStyle}>Extra Days</label>
              <input
                style={inputStyle}
                type="number"
                min="0"
                placeholder="0"
                value={form.extraDays}
                onChange={set('extraDays')}
              />
            </div>
          </div>

          {/* Auto-calculated End Date */}
          <div className="mb-4.5">
            <label style={labelStyle}>End Date (Auto Calculated)</label>
            <input
              style={{ ...inputStyle, background: 'color-mix(in srgb, #22c55e 8%, transparent)', border: '1.5px solid color-mix(in srgb, #22c55e 28%, transparent)', color: '#15803d', fontWeight: 700, cursor: 'not-allowed' }}
              type={endDate ? "date" : "text"}
              placeholder="Select a plan to see end date"
              value={endDate || ''}
              readOnly
            />
          </div>

          {/* Amount Paid */}
          <div className="mb-4.5">
            <label style={labelStyle}>Amount Paid (₹)</label>
            <input
              style={inputStyle}
              type="number"
              min="0"
              placeholder="0"
              value={form.amountPaid}
              onChange={set('amountPaid')}
            />
          </div>

          {/* Biometric Device User ID + Device */}
          {hasBiometric && <div className="grid [grid-template-columns:1fr_1fr] gap-3.5 mb-2">
            <div>
              <label style={labelStyle}>Device User ID</label>
              <input
                style={inputStyle}
                type="number"
                min="1"
                placeholder="Auto-generated if empty"
                value={form.deviceUserId}
                onChange={set('deviceUserId')}
              />
            </div>
            <div>
              <label style={labelStyle}>Biometric Device</label>
              <select
                style={inputStyle}
                value={form.biometricDeviceId}
                onChange={set('biometricDeviceId')}
              >
                <option value="">-- Optional --</option>
                {devices.map((d: any) => (
                  <option key={d._id || d.id} value={d._id || d.id}>
                    {d.name} ({d.provider})
                  </option>
                ))}
              </select>
            </div>
          </div>}

          {/* Created Result */}
          {createdResult && (
            <div className="mt-3.5 py-3 px-3.5 [background:color-mix(in_srgb,#22c55e_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#22c55e_28%,transparent)] rounded-[10px] text-[#166534] text-[13px]">
              <div className="flex items-center gap-1.5 font-bold mb-1">
                <CheckCircle2 size={16} /> Member Created
              </div>
              {createdResult.user?.deviceUserId !== undefined && (
                <div>Device User ID: <strong>{createdResult.user.deviceUserId}</strong></div>
              )}
              {createdResult.machineSync && (
                <div className="mt-0.5">
                  Machine Sync: <strong>{typeof createdResult.machineSync === 'string' ? createdResult.machineSync : createdResult.machineSync.status || (createdResult.machineSync.success ? 'Synced' : 'Failed')}</strong>
                  {createdResult.machineSync.message ? ` — ${createdResult.machineSync.message}` : ''}
                </div>
              )}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-3 py-2.5 px-3.5 [background:color-mix(in_srgb,#ef4444_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#ef4444_28%,transparent)] rounded-lg text-[#dc2626] text-[13px] font-medium">
              {error}
            </div>
          )}
        </div>

        {/* Footer buttons */}
        <div className="pt-4 pr-7 pb-6 pl-7 flex gap-3">
          {createdResult ? (
            <button className="flex-1 py-3.25 px-0 [background:#16a34a] text-[#fff] [border:none] rounded-[10px] text-[15px] font-bold cursor-pointer"
              onClick={() => onSave(createdResult)}
            >
              Done
            </button>
          ) : (
            <>
              <button className="flex-1 py-3.25 px-0 text-[#fff] [border:none] rounded-[10px] text-[15px] font-bold flex items-center justify-center gap-2"
                onClick={handleSubmit}
                disabled={loading}
                style={{ background: loading ? "color-mix(in srgb, var(--primary) 45%, white)" : "var(--primary)", cursor: loading ? 'not-allowed' : 'pointer' }}
              >
                {loading && <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />}
                {loading ? 'Adding...' : 'Add Member'}
              </button>
              <button className="flex-1 py-3.25 px-0 [background:var(--bg-card)] text-primary [border:1.5px_solid_var(--primary)] rounded-[10px] text-[15px] font-bold cursor-pointer"
                onClick={onClose}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
