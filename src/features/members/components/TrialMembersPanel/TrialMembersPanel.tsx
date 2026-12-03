import React, { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import { createTrialApi, getTrialsApi, markTrialConvertedApi } from '@/features/members/trialApi';
import { addMemberApi } from '@/features/members/memberApi';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { showSnackbar } from '@/components/GlobalSnackbar/snackbarSlice';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', border: '1px solid var(--border-color)',
  borderRadius: 8, fontSize: 14, outline: 'none', background: 'var(--bg-secondary)', color: 'var(--text-primary)',
};

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6,
};

export default function TrialMembersPanel() {
  const dispatch = useAppDispatch();
  const [trials, setTrials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ name: '', phoneNumber: '', email: '', durationInDays: 2 });

  const fetchTrials = async () => {
    try {
      setLoading(true);
      const res = await getTrialsApi();
      setTrials(res.data.trials);
    } catch (err) {
      console.error(err);
      dispatch(showSnackbar({ message: 'Failed to fetch trial members', type: 'error' }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrials();
  }, []);

  const handleAddTrial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTrialApi(addForm);
      dispatch(showSnackbar({ message: 'Trial member added successfully!', type: 'success' }));
      setShowAddModal(false);
      setAddForm({ name: '', phoneNumber: '', email: '', durationInDays: 2 });
      fetchTrials();
    } catch (err: any) {
      dispatch(showSnackbar({ message: err.response?.data?.message || 'Failed to add', type: 'error' }));
    }
  };

  const [showConvertModal, setShowConvertModal] = useState(false);
  const [convertTrial, setConvertTrial] = useState<any>(null);
  const [convertForm, setConvertForm] = useState({ planId: '', amountPaid: '', startDate: '' });
  const { plans: rawPlans } = useAppSelector((state: any) => state.plan);
  const plans: any[] = Array.isArray(rawPlans) ? rawPlans : [];

  const handleConvertClick = (trial: any) => {
    setConvertTrial(trial);
    setConvertForm({ planId: '', amountPaid: '', startDate: new Date().toISOString().split('T')[0] });
    setShowConvertModal(true);
  };

  const handleConvertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!convertTrial) return;
    try {
      // 1. Add as member
      const payload = {
        fullName: convertTrial.name,
        email: convertTrial.email || 'trial_' + Date.now() + '@example.com',
        mobileNo: convertTrial.phoneNumber,
        planId: convertForm.planId,
        amountPaid: Number(convertForm.amountPaid),
        startDate: convertForm.startDate
      };
      await addMemberApi(payload);
      // 2. Mark trial as converted
      await markTrialConvertedApi(convertTrial._id);
      
      dispatch(showSnackbar({ message: 'Successfully converted to member!', type: 'success' }));
      setShowConvertModal(false);
      fetchTrials();
    } catch (err: any) {
      dispatch(showSnackbar({ message: err.response?.data?.message || 'Failed to convert', type: 'error' }));
    }
  };

  const filteredTrials = trials.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.phoneNumber.includes(search));

  const getStatusBadge = (status: string) => {
    if (status === 'active') return <span className="py-1 px-2 [background:color-mix(in_srgb,#22c55e_14%,transparent)] text-[#166534] rounded-[20px] text-[12px] font-semibold">Active</span>;
    if (status === 'expired') return <span className="py-1 px-2 [background:color-mix(in_srgb,#ef4444_14%,transparent)] text-[#991b1b] rounded-[20px] text-[12px] font-semibold">Expired</span>;
    if (status === 'converted') return <span className="py-1 px-2 [background:color-mix(in_srgb,#6366f1_14%,transparent)] text-[#3730a3] rounded-[20px] text-[12px] font-semibold">Converted</span>;
    return null;
  };

  return (
    <div className="py-7 px-8 min-h-full [font-family:inherit] flex flex-col gap-6">
      <div className="flex justify-between items-center flex-wrap gap-4 mb-1">
        <div>
          <h2 className="text-[26px] font-extrabold text-[color:var(--text-primary)] mt-0 mr-0 mb-1 ml-0 tracking-[-0.4px]">Trial Members</h2>
          <p className="text-[13px] text-[color:var(--text-secondary)] m-0 font-medium">Track members on temporary trials</p>
        </div>
        <button className="py-2.25 px-5 [background:#4f46e5] [border:none] text-[#fff] rounded-[10px] text-[13px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_4px_14px_rgba(79,70,229,0.3)]" 
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={16} /> Add Trial Member
        </button>
      </div>

      <div className="[background:var(--bg-secondary)] rounded-2xl [border:1px_solid_var(--border-color)] p-5">
        <div className="flex items-center [background:var(--bg-primary)] py-2 px-4 rounded-lg [border:1px_solid_var(--border-color)] w-[300px] mb-5">
          <Search size={18} style={{ color: 'var(--text-muted)', marginRight: 8 }} />
          <input className="[border:none] [background:none] [outline:none] w-full text-[color:var(--text-primary)]" 
            type="text" 
            placeholder="Search trials..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="text-[color:var(--text-muted)]">Loading trials...</p>
        ) : filteredTrials.length === 0 ? (
          <p className="text-[color:var(--text-muted)]">No trial members found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full [border-collapse:collapse] text-left">
              <thead>
                <tr className="[border-bottom:1px_solid_var(--border-color)]">
                  <th className="py-3 px-4 text-[color:var(--text-secondary)] font-semibold text-[13px]">Name</th>
                  <th className="py-3 px-4 text-[color:var(--text-secondary)] font-semibold text-[13px]">Contact</th>
                  <th className="py-3 px-4 text-[color:var(--text-secondary)] font-semibold text-[13px]">Start Date</th>
                  <th className="py-3 px-4 text-[color:var(--text-secondary)] font-semibold text-[13px]">End Date</th>
                  <th className="py-3 px-4 text-[color:var(--text-secondary)] font-semibold text-[13px]">Status</th>
                  <th className="py-3 px-4 text-[color:var(--text-secondary)] font-semibold text-[13px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrials.map(t => (
                  <tr className="[border-bottom:1px_solid_var(--border-color)]" key={t._id}>
                    <td className="py-3.5 px-4 font-semibold text-[color:var(--text-primary)]">{t.name}</td>
                    <td className="py-3.5 px-4 text-[color:var(--text-secondary)] text-[14px]">
                      <div>{t.phoneNumber}</div>
                      {t.email && <div className="text-[12px] mt-0.5">{t.email}</div>}
                    </td>
                    <td className="py-3.5 px-4 text-[color:var(--text-primary)] text-[14px]">{new Date(t.startDate).toLocaleDateString('en-GB')}</td>
                    <td className="py-3.5 px-4 text-[color:var(--text-primary)] text-[14px]">{new Date(t.endDate).toLocaleDateString('en-GB')}</td>
                    <td className="py-3.5 px-4">{getStatusBadge(t.status)}</td>
                    <td className="py-3.5 px-4 text-right">
                      {t.status !== 'converted' && (
                        <button className="py-1.5 px-3 [background:none] [border:1px_solid_var(--primary)] text-[color:var(--primary)] rounded-md cursor-pointer text-[13px] font-semibold" 
                          onClick={() => handleConvertClick(t)}
                        >
                          Convert to Member
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 [background:rgba(0,0,0,0.5)] z-1000 flex items-center justify-center">
          <div className="[background:var(--bg-primary)] p-8 rounded-[20px] w-full max-w-[450px] [box-shadow:0_20px_40px_rgba(0,0,0,0.2)]">
            <h3 className="mt-0 mr-0 mb-5 ml-0 text-[20px]">Add Trial Member</h3>
            <form className="flex flex-col gap-4" onSubmit={handleAddTrial}>
              <div>
                <label style={labelStyle}>Full Name *</label>
                <input required style={inputStyle} value={addForm.name} onChange={e => setAddForm({...addForm, name: e.target.value})} placeholder="John Doe" />
              </div>
              <div>
                <label style={labelStyle}>Phone Number *</label>
                <input required style={inputStyle} value={addForm.phoneNumber} onChange={e => setAddForm({...addForm, phoneNumber: e.target.value})} placeholder="+1234567890" />
              </div>
              <div>
                <label style={labelStyle}>Email (Optional)</label>
                <input type="email" style={inputStyle} value={addForm.email} onChange={e => setAddForm({...addForm, email: e.target.value})} placeholder="john@example.com" />
              </div>
              <div>
                <label style={labelStyle}>Duration (Days) *</label>
                <input required type="number" min="1" style={inputStyle} value={addForm.durationInDays || ''} onChange={e => setAddForm({...addForm, durationInDays: Number(e.target.value)})} placeholder="e.g. 3" />
              </div>
              <div className="flex gap-3 mt-2.5">
                <button className="flex-1 p-3 [background:var(--bg-secondary)] [border:none] rounded-lg cursor-pointer font-semibold text-[color:var(--text-primary)]" type="button" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button className="flex-1 p-3 [background:var(--primary)] text-[#fff] [border:none] rounded-lg cursor-pointer font-semibold" type="submit">Save Trial</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showConvertModal && convertTrial && (
        <div className="fixed inset-0 [background:rgba(0,0,0,0.5)] z-1000 flex items-center justify-center">
          <div className="[background:var(--bg-primary)] p-8 rounded-[20px] w-full max-w-[450px] [box-shadow:0_20px_40px_rgba(0,0,0,0.2)]">
            <h3 className="mt-0 mr-0 mb-5 ml-0 text-[20px]">Convert {convertTrial.name}</h3>
            <form className="flex flex-col gap-4" onSubmit={handleConvertSubmit}>
              <div>
                <label style={labelStyle}>Select Plan *</label>
                <select required style={inputStyle} value={convertForm.planId} onChange={e => setConvertForm({...convertForm, planId: e.target.value})}>
                  <option value="">-- Choose Plan --</option>
                  {plans.map(p => (
                    <option key={p._id || p.id} value={p._id || p.id}>{p.name} - ₹{p.price}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Amount Paid *</label>
                <input required type="number" style={inputStyle} value={convertForm.amountPaid} onChange={e => setConvertForm({...convertForm, amountPaid: e.target.value})} placeholder="e.g. 5000" />
              </div>
              <div>
                <label style={labelStyle}>Start Date *</label>
                <input required type="date" style={inputStyle} value={convertForm.startDate} onChange={e => setConvertForm({...convertForm, startDate: e.target.value})} />
              </div>
              <div className="flex gap-3 mt-2.5">
                <button className="flex-1 p-3 [background:var(--bg-secondary)] [border:none] rounded-lg cursor-pointer font-semibold text-[color:var(--text-primary)]" type="button" onClick={() => setShowConvertModal(false)}>Cancel</button>
                <button className="flex-1 p-3 [background:#3730a3] text-[#fff] [border:none] rounded-lg cursor-pointer font-semibold" type="submit">Convert</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
