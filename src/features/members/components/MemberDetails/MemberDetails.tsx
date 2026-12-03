import React, { useState, useEffect } from 'react';
import {
  X, User, Activity, CreditCard, Calendar, Dumbbell, Salad,
  Camera, StickyNote, QrCode, Loader2, Clock,
  Mail, AlertCircle, Droplets, Phone, TrendingUp,
  Image as ImageIcon, FileText, Zap, ChevronLeft, ChevronRight
} from 'lucide-react';
import { getMemberDetailsApi } from '@/features/members/memberApi';
import { getMemberMonthAttendanceApi } from '@/features/attendance/attendanceApi';

interface Props {
  member: any;
  onClose: () => void;
}

export const MemberDetails: React.FC<Props> = ({ member: initialMember, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [memberData, setMemberData] = useState<any>(null);

  useEffect(() => {
    if (initialMember?._id || initialMember?.id) {
      setLoading(true);
      getMemberDetailsApi(initialMember._id || initialMember.id)
        .then(res => setMemberData(res.data))
        .catch(err => console.error('Failed to fetch member details', err))
        .finally(() => setLoading(false));
    }
  }, [initialMember]);

  const tabs = [
    { id: 'overview',    label: 'Overview',        Icon: User },
    { id: 'attendance',  label: 'Attendance',       Icon: Calendar },
    { id: 'payments',    label: 'Payments',         Icon: CreditCard },
    { id: 'workout',     label: 'Workout Plan',     Icon: Dumbbell },
    { id: 'diet',        label: 'Diet Plan',        Icon: Salad },
    { id: 'body',        label: 'Measurements',     Icon: Activity },
    { id: 'photos',      label: 'Progress Photos',  Icon: Camera },
    { id: 'notes',       label: 'Notes',            Icon: StickyNote },
  ];

  let m = memberData?.member || initialMember;
  const recentAttendance = memberData?.recentAttendance || [];
  const invoices = memberData?.invoices || [];
  const memberId: string = (m?._id || m?.id || initialMember?._id || initialMember?.id || '');

  if (m && invoices.length > 0) {
    const latestInvoice = invoices[0];
    if (!m.planEndDate && latestInvoice.endDate) m = { ...m, planEndDate: latestInvoice.endDate };
    if (m.planId && typeof m.planId !== 'object') {
      const pIdStr = m.planId.toString();
      let name = latestInvoice.planName;
      if (pIdStr === '111111111111111111111111') name = 'Starter';
      else if (pIdStr === '222222222222222222222222') name = 'Plus';
      else if (pIdStr === '333333333333333333333333') name = 'Professional';
      else if (pIdStr === '444444444444444444444444') name = 'Enterprise';
      m = { ...m, planId: { _id: pIdStr, name: name || 'Custom Plan' } };
    }
  }

  const getRemainingDays = () => {
    if (!m?.planEndDate) return 0;
    const diff = new Date(m.planEndDate).getTime() - new Date().getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 3600 * 24)));
  };

  const remainingDays = getRemainingDays();
  const isActive = m?.isActive || remainingDays > 0;
  const initials = m?.fullName
    ? m.fullName.substring(0, 2).toUpperCase()
    : m?.name ? m.name.substring(0, 2).toUpperCase() : 'M';

  /* ---- shared style helpers ---- */
  const cardStyle: React.CSSProperties = {
    background: 'var(--bg-card)', borderRadius: '14px',
    border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)',
    overflow: 'hidden',
  };

  return (
    <div className="fixed inset-0 z-9999 flex justify-end [background:rgba(0,0,0,0.5)] [backdrop-filter:blur(4px)]"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-[940px] h-full flex flex-col [background:var(--bg-secondary)] [box-shadow:-8px_0_40px_rgba(0,0,0,0.25)] [animation:mdSlideIn_0.3s_cubic-bezier(0.4,0,0.2,1)] overflow-hidden">

        {/* ── HEADER ── */}
        <div className="shrink-0 [background:var(--bg-card)] [border-bottom:1px_solid_var(--border-color)] py-4.5 px-6 flex items-center justify-between [box-shadow:var(--shadow-md)]">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-[52px] h-[52px] shrink-0 rounded-[14px] [background:linear-gradient(135deg,var(--primary),#6366f1)] flex items-center justify-center text-[#fff] font-extrabold text-[18px] [box-shadow:0_4px_14px_var(--primary-glow)]">{initials}</div>

            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap mb-1">
                <h2 className="text-[19px] font-extrabold text-[color:var(--text-primary)] m-0 leading-[1.2]">
                  {m?.fullName || m?.name || 'Unknown Member'}
                </h2>
                <span className="py-0.75 px-2.5 rounded-[20px] text-[10px] font-bold tracking-[0.06em] uppercase" style={{ background: isActive ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)', color: isActive ? '#10b981' : '#ef4444', border: `1px solid ${isActive ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.25)'}` }}>
                  {isActive ? 'Active' : 'Expired'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap text-[12px] text-[color:var(--text-muted)] font-medium">
                <QrCode size={12} />
                <span>{m?.biometricId || m?.memberId || `#${(m?._id || m?.id)?.substring(0, 6)}`}</span>
                {m?.deviceUserId !== undefined && m?.deviceUserId !== null && m?.deviceUserId !== '' && (
                  <>
                    <span className="opacity-40">|</span>
                    <span>Machine ID: {m.deviceUserId}</span>
                  </>
                )}
                <span className="opacity-40">|</span>
                <span className="text-[color:var(--primary)] font-bold">{m?.planId?.name || m?.plan || 'No Plan'}</span>
                <span className="opacity-40">|</span>
                <span>Joined {m?.createdAt ? new Date(m.createdAt).toLocaleDateString('en-GB') : '—'}</span>
                <span className="opacity-40">|</span>
                <span>Expires: <span className="font-bold" style={{ color: isActive ? '#10b981' : '#ef4444' }}>
                  {m?.planEndDate ? new Date(m.planEndDate).toLocaleDateString('en-GB') : 'N/A'}
                </span></span>
              </div>
            </div>
          </div>

          <button className="shrink-0 w-[36px] h-[36px] [border:1px_solid_var(--border-color)] rounded-[10px] [background:transparent] text-[color:var(--text-muted)] cursor-pointer flex items-center justify-center [transition:all_0.15s_ease]"
            onClick={onClose}
            onMouseEnter={e => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = 'rgba(239,68,68,0.1)';
              b.style.color = '#ef4444';
              b.style.borderColor = 'rgba(239,68,68,0.3)';
            }}
            onMouseLeave={e => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = 'transparent';
              b.style.color = 'var(--text-muted)';
              b.style.borderColor = 'var(--border-color)';
            }}
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* ── BODY ── */}
        <div className="flex-1 flex overflow-hidden min-h-0">

          {/* Sidebar */}
          <div className="w-[196px] shrink-0 [background:var(--bg-card)] [border-right:1px_solid_var(--border-color)] overflow-y-auto overflow-x-hidden py-2.5 px-2 flex flex-col gap-0.5">
            {tabs.map(tab => {
              const Icon = tab.Icon;
              const active = activeTab === tab.id;
              return (
                <button className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-[10px] [border:none] cursor-pointer text-left text-[13px] [transition:all_0.15s_ease] whitespace-nowrap shrink-0"
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{ fontWeight: active ? 700 : 500, background: active ? 'var(--primary-light)' : 'transparent', color: active ? 'var(--primary)' : 'var(--text-secondary)' }}
                  onMouseEnter={e => {
                    if (!active) {
                      const b = e.currentTarget as HTMLButtonElement;
                      b.style.background = 'var(--accent-light)';
                      b.style.color = 'var(--text-primary)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      const b = e.currentTarget as HTMLButtonElement;
                      b.style.background = 'transparent';
                      b.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  <Icon size={15} strokeWidth={2.5}
                    style={{ color: active ? 'var(--primary)' : 'var(--text-muted)', flexShrink: 0 }}
                  />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 [background:var(--bg-secondary)] min-w-0">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <Loader2 size={36} style={{ color: 'var(--primary)', animation: 'mdSpin 1s linear infinite' }} />
                <p className="font-semibold text-[14px] text-[color:var(--text-muted)]">Loading member data...</p>
              </div>
            ) : (
              <div className="max-w-[660px] my-0 mx-auto flex flex-col gap-5">

                {/* OVERVIEW */}
                {activeTab === 'overview' && (<>
                  <div className="grid [grid-template-columns:1fr_1fr] gap-3.5">
                    <StatCard label="Remaining Days" value={String(remainingDays)} accent={remainingDays > 0 ? 'var(--primary)' : '#ef4444'}
                      sub={`Expires: ${m?.planEndDate ? new Date(m.planEndDate).toLocaleDateString('en-GB') : 'N/A'}`} Icon={Clock} />
                    <StatCard label="Last Visit"
                      value={recentAttendance.length > 0 ? new Date(recentAttendance[0].timestamp).toLocaleDateString('en-GB') : 'None'}
                      sub={recentAttendance.length > 0 ? new Date(recentAttendance[0].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'No visits yet'}
                      accent="#10b981" Icon={Zap} />
                    <StatCard label="Total Invoices" value={String(invoices.length)} sub="Payment history" accent="#f59e0b" Icon={CreditCard} />
                    <StatCard label="Mobile No" value={m?.mobileNo || '—'} sub="Primary contact" accent="#6366f1" Icon={Phone} />
                  </div>
                  <div style={cardStyle}>
                    <div className="py-3.25 px-5 [border-bottom:1px_solid_var(--border-color)] [background:var(--bg-secondary)] flex items-center gap-2">
                      <User size={15} style={{ color: 'var(--primary)' }} />
                      <h3 className="text-[13px] font-bold text-[color:var(--text-primary)] m-0">Personal Information</h3>
                    </div>
                    <div className="py-4.5 px-5 grid [grid-template-columns:1fr_1fr] gap-y-4.5 gap-x-6">
                      <InfoRow Icon={Mail} label="Email Address" value={m?.email || '—'} />
                      <InfoRow Icon={Droplets} label="Blood Group" value={m?.bloodGroup || '—'} iconColor="#ef4444" />
                      <InfoRow Icon={AlertCircle} label="Emergency Contact" value={m?.emergencyNumber || '—'} iconColor="#f59e0b" />
                      <InfoRow Icon={Calendar} label="Date of Birth" value={m?.dateOfBirth ? new Date(m.dateOfBirth).toLocaleDateString('en-GB') : '—'} />
                    </div>
                  </div>
                </>)}

                {/* ATTENDANCE */}
                {activeTab === 'attendance' && (<>
                  <AttendanceCalendar recentAttendance={recentAttendance} memberId={memberId} />
                </>)}

                {/* PAYMENTS */}
                {activeTab === 'payments' && (<>
                  <PageTitle Icon={CreditCard} title="Payment History" />
                  <div style={cardStyle}>
                    {invoices.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full [border-collapse:collapse] min-w-[540px]">
                          <thead>
                            <tr className="[background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
                              <Th>Invoice</Th><Th>Plan</Th><Th>Date</Th><Th>Valid Till</Th><Th>Amount</Th><Th right>Status</Th>
                            </tr>
                          </thead>
                          <tbody>
                            {invoices.map((inv: any, i: number) => (
                              <tr className="[border-bottom:1px_solid_var(--border-color)]" key={i}>
                                <Td><span className="text-[color:var(--primary)] font-bold">{inv.invoiceNumber}</span></Td>
                                <Td>{inv.planName || 'Custom Plan'}</Td>
                                <Td muted>{new Date(inv.createdAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</Td>
                                <Td>{inv.endDate ? new Date(inv.endDate).toLocaleDateString('en-GB') : 'N/A'}</Td>
                                <Td><span className="font-extrabold">Rs.{inv.amount}</span></Td>
                                <td className="py-2.75 px-4 text-right">
                                  <Badge color={inv.status?.toLowerCase() === 'paid' ? '#10b981' : '#f59e0b'}>{inv.status}</Badge>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : <EmptyState Icon={CreditCard} title="No payment history" sub="When the member purchases a plan, invoices will appear here." />}
                  </div>
                </>)}

                {/* WORKOUT */}
                {activeTab === 'workout' && (<>
                  <PageTitle Icon={Dumbbell} title="Workout Plans" />
                  {memberData?.workouts && memberData.workouts.length > 0 ? (
                    memberData.workouts.map((plan: any, i: number) => (
                      <div key={i} style={cardStyle}>
                        <div className="py-3.25 px-5 [border-bottom:1px_solid_var(--border-color)] [background:var(--bg-secondary)] flex items-center gap-2">
                          <Dumbbell size={15} style={{ color: 'var(--primary)' }} />
                          <h3 className="text-[13px] font-bold text-[color:var(--text-primary)] m-0">{plan.date || 'Assigned Plan'}</h3>
                        </div>
                        <div className="py-4 px-5">
                          {plan.exercises && plan.exercises.length > 0 ? (
                            <div className="grid [grid-template-columns:1fr_1fr] gap-2.5">
                              {plan.exercises.map((ex: any, j: number) => (
                                <div className="flex items-center justify-between py-3 px-3.5 rounded-[10px] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)]" key={j}>
                                  <div>
                                    <p className="font-bold text-[13px] text-[color:var(--text-primary)] m-0">{ex.name}</p>
                                    {ex.notes && <p className="text-[11px] text-[color:var(--text-muted)] m-0">{ex.notes}</p>}
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="[background:var(--primary-light)] text-[color:var(--primary)] text-[11px] font-bold py-0.75 px-2 rounded-md">{ex.sets}s x {ex.reps}r</span>
                                    {ex.weight && <p className="text-[10px] text-[color:var(--text-muted)] m-0">{ex.weight}</p>}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : <p className="text-[13px] text-[color:var(--text-muted)] italic">No exercises logged.</p>}
                        </div>
                      </div>
                    ))
                  ) : <div style={cardStyle}><EmptyState Icon={Dumbbell} title="No workout plans" sub="Assign a workout routine to see it here." /></div>}
                </>)}

                {/* DIET */}
                {activeTab === 'diet' && (<>
                  <PageTitle Icon={Salad} title="Diet Plans" />
                  {memberData?.diets && memberData.diets.length > 0 ? (
                    memberData.diets.map((plan: any, i: number) => (
                      <div key={i} style={cardStyle}>
                        <div className="py-3.25 px-5 [border-bottom:1px_solid_var(--border-color)] [background:var(--bg-secondary)] flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Salad size={15} style={{ color: '#10b981' }} />
                            <h3 className="text-[13px] font-bold text-[color:var(--text-primary)] m-0">{plan.date || 'Assigned Diet'}</h3>
                          </div>
                          {plan.waterIntake && <span className="[background:rgba(59,130,246,0.1)] text-[#3b82f6] py-0.75 px-2.5 rounded-[20px] text-[11px] font-bold">Water: {plan.waterIntake}L</span>}
                        </div>
                        <div className="py-4 px-5 flex flex-col gap-2">
                          {plan.meals && plan.meals.length > 0 ? plan.meals.map((meal: any, j: number) => (
                            <div className="flex items-start justify-between py-3 px-3.5 rounded-[10px] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)]" key={j}>
                              <div>
                                <span className="text-[10px] font-bold tracking-[0.06em] uppercase text-[#10b981] block mb-0.75">{meal.mealType}</span>
                                <p className="font-bold text-[13px] text-[color:var(--text-primary)] m-0">{meal.foodItems}</p>
                                {meal.notes && <p className="text-[11px] text-[color:var(--text-muted)] m-0 mt-0.5">{meal.notes}</p>}
                              </div>
                              {meal.calories && <span className="text-[11px] font-bold whitespace-nowrap [background:var(--bg-card)] [border:1px_solid_var(--border-color)] py-0.75 px-2.5 rounded-md text-[color:var(--text-secondary)]">{meal.calories} kcal</span>}
                            </div>
                          )) : <p className="text-[13px] text-[color:var(--text-muted)] italic">No meals logged.</p>}
                        </div>
                      </div>
                    ))
                  ) : <div style={cardStyle}><EmptyState Icon={Salad} title="No diet plans" sub="Assign a diet plan to see it here." /></div>}
                </>)}

                {/* MEASUREMENTS */}
                {activeTab === 'body' && (<>
                  <PageTitle Icon={Activity} title="Body Measurements" />
                  {memberData?.measurements && memberData.measurements.length > 0 ? (
                    memberData.measurements.map((meas: any, i: number) => (
                      <div key={i} style={cardStyle}>
                        <div className="py-3.25 px-5 [border-bottom:1px_solid_var(--border-color)] [background:var(--bg-secondary)] flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <TrendingUp size={15} style={{ color: 'var(--primary)' }} />
                            <h3 className="text-[13px] font-bold text-[color:var(--text-primary)] m-0">Date: {meas.date || new Date(meas.createdAt).toLocaleDateString('en-GB')}</h3>
                          </div>
                          {meas.bmi && <span className="py-0.75 px-2.5 rounded-[20px] text-[11px] font-bold" style={{ background: meas.bmi > 25 ? 'rgba(239,68,68,0.12)' : 'rgba(16,185,129,0.12)', color: meas.bmi > 25 ? '#ef4444' : '#10b981' }}>BMI: {meas.bmi}</span>}
                        </div>
                        <div className="py-4 px-5">
                          <div className="grid [grid-template-columns:repeat(4,1fr)] gap-2.5">
                            {[
                              { label: 'Weight', value: meas.weight, unit: 'kg' },
                              { label: 'Height', value: meas.height, unit: 'cm' },
                              { label: 'Body Fat', value: meas.bodyFat, unit: '%' },
                              { label: 'Chest', value: meas.chest, unit: 'cm' },
                              { label: 'Waist', value: meas.waist, unit: 'cm' },
                              { label: 'Hips', value: meas.hips, unit: 'cm' },
                              { label: 'Arms', value: meas.arms, unit: 'cm' },
                              { label: 'Thighs', value: meas.thighs, unit: 'cm' },
                            ].filter(s => s.value).map((stat, idx) => (
                              <div className="text-center py-3.5 px-2 rounded-[10px] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)]" key={idx}>
                                <p className="text-[10px] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.05em] mb-1.5">{stat.label}</p>
                                <p className="text-[20px] font-extrabold text-[color:var(--text-primary)] leading-[1] m-0">
                                  {stat.value}<span className="text-[10px] font-medium text-[color:var(--text-muted)] ml-0.5">{stat.unit}</span>
                                </p>
                              </div>
                            ))}
                          </div>
                          {meas.notes && <div className="mt-3 py-3 px-3.5 rounded-[10px] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] text-[13px] text-[color:var(--text-primary)]"><strong>Notes:</strong> {meas.notes}</div>}
                        </div>
                      </div>
                    ))
                  ) : <div style={cardStyle}><EmptyState Icon={Activity} title="No body measurements" sub="Measurements will be tracked here." /></div>}
                </>)}

                {/* PHOTOS */}
                {activeTab === 'photos' && (<>
                  <PageTitle Icon={Camera} title="Progress Photos" />
                  <div style={cardStyle}><EmptyState Icon={ImageIcon} title="No progress photos" sub="Progress photos will appear here once uploaded." /></div>
                </>)}

                {/* NOTES */}
                {activeTab === 'notes' && (<>
                  <PageTitle Icon={StickyNote} title="Notes" />
                  <div style={cardStyle}><EmptyState Icon={FileText} title="No notes yet" sub="Member notes and trainer remarks will appear here." /></div>
                </>)}

              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes mdSlideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes mdSpin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

/* ─── Helper sub-components ─── */

function StatCard({ label, value, sub, accent, Icon }: { label: string; value: string; sub: string; accent: string; Icon: any }) {
  return (
    <div className="[background:var(--bg-card)] rounded-[14px] [border:1px_solid_var(--border-color)] py-4.5 px-5 [box-shadow:var(--shadow-sm)] relative overflow-hidden">
      <div className="absolute top-3.5 right-3.5 w-[32px] h-[32px] rounded-lg flex items-center justify-center" style={{ background: `${accent}1a`, color: accent }}>
        <Icon size={16} />
      </div>
      <p className="text-[10px] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.06em] mb-2">{label}</p>
      <p className="text-[26px] font-extrabold leading-[1] mb-1.5" style={{ color: accent }}>{value}</p>
      <p className="text-[12px] text-[color:var(--text-muted)] font-medium">{sub}</p>
    </div>
  );
}

function InfoRow({ Icon, label, value, iconColor }: { Icon: any; label: string; value: string; iconColor?: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.06em] mb-1.5">{label}</p>
      <p className="text-[13px] font-semibold text-[color:var(--text-primary)] flex items-center gap-1.5 m-0">
        <Icon size={13} style={{ color: iconColor || 'var(--text-muted)', flexShrink: 0 }} /> {value}
      </p>
    </div>
  );
}

function PageTitle({ Icon, title }: { Icon: any; title: string }) {
  return (
    <div className="flex items-center gap-2 text-[color:var(--text-primary)]">
      <Icon size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
      <h2 className="text-[17px] font-extrabold m-0">{title}</h2>
    </div>
  );
}

function EmptyState({ Icon, title, sub }: { Icon: any; title: string; sub: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center gap-3">
      <div className="w-[60px] h-[60px] rounded-[50%] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] flex items-center justify-center text-[color:var(--text-muted)]">
        <Icon size={28} />
      </div>
      <p className="font-bold text-[15px] text-[color:var(--text-primary)] m-0">{title}</p>
      <p className="text-[13px] text-[color:var(--text-muted)] m-0 max-w-[260px]">{sub}</p>
    </div>
  );
}

function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', background: `${color}1a`, color }}>
      {children}
    </span>
  );
}

function Th({ children, right }: { children: React.ReactNode; right?: boolean }) {
  return (
    <th className="py-2.5 px-4 text-[10px] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.06em]" style={{ textAlign: right ? 'right' : 'left' }}>
      {children}
    </th>
  );
}

function Td({ children, muted }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <td className="py-2.75 px-4 text-[13px]" style={{ fontWeight: muted ? 500 : 600, color: muted ? 'var(--text-muted)' : 'var(--text-primary)' }}>
      {children}
    </td>
  );
}

/* ─── Attendance Calendar ─── */
function extractDateKey(rawTs: any): string | null {
  if (!rawTs) return null;
  if (typeof rawTs === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rawTs.trim())) {
    return rawTs.trim();
  }
  const d = new Date(rawTs);
  if (isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function buildPresentSet(records: any[], filterYear?: number, filterMonth?: number): Set<string> {
  const days = new Set<string>();
  records.forEach((r: any) => {
    if (String(r?.status || '').toUpperCase() === 'ABSENT') return;
    const key = extractDateKey(r?.timestamp || r?.date || r?.checkIn || r?.punchTime || r?.scanTime || r?.createdAt);
    if (!key) return;
    if (filterYear !== undefined && filterMonth !== undefined) {
      const prefix = `${filterYear}-${String(filterMonth + 1).padStart(2, '0')}-`;
      if (!key.startsWith(prefix)) return;
    }
    days.add(key);
  });
  return days;
}

function AttendanceCalendar({ recentAttendance, memberId }: { recentAttendance: any[]; memberId: string }) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth()); // 0-based
  const [monthData, setMonthData] = useState<Set<string> | null>(null);
  const [fetchingMonth, setFetchingMonth] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  // Fetch attendance for the viewed month from the API
  useEffect(() => {
    if (!memberId) return;
    setFetchingMonth(true);
    getMemberMonthAttendanceApi(memberId, viewYear, viewMonth + 1)
      .then(res => {
        const raw = res.data?.attendance || res.data?.records || res.data;
        const records: any[] = Array.isArray(raw) ? raw : [];
        setMonthData(buildPresentSet(records, viewYear, viewMonth));
      })
      .catch(() => {
        // Fallback: build from recentAttendance if API not available
        setMonthData(buildPresentSet(recentAttendance, viewYear, viewMonth));
      })
      .finally(() => setFetchingMonth(false));
  }, [memberId, viewYear, viewMonth, recentAttendance.length, refreshTick]);

  const presentDays: Set<string> = monthData ?? buildPresentSet(recentAttendance, viewYear, viewMonth);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const monthName = new Date(viewYear, viewMonth, 1).toLocaleString('en-GB', { month: 'long' });

  const isCurrentOrFuture = viewYear > now.getFullYear() || (viewYear === now.getFullYear() && viewMonth >= now.getMonth());

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (isCurrentOrFuture) return;
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  // Count up to today only
  const lastCountDay = (viewYear === now.getFullYear() && viewMonth === now.getMonth()) ? now.getDate() : daysInMonth;
  let presentCount = 0;
  for (let d = 1; d <= lastCountDay; d++) {
    const key = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    if (presentDays.has(key)) presentCount++;
  }
  const absentCount = Math.max(0, lastCountDay - presentCount);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          <h2 className="text-[17px] font-extrabold m-0 text-[color:var(--text-primary)]">Attendance</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-lg py-1.25 px-2.5 cursor-pointer flex items-center text-[color:var(--text-primary)]"
            onClick={prevMonth}
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-[14px] font-bold text-[color:var(--text-primary)] min-w-[130px] text-center">
            {monthName} {viewYear}
          </span>
          <button className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-lg py-1.25 px-2.5 flex items-center"
            onClick={nextMonth}
            disabled={isCurrentOrFuture}
            style={{ cursor: isCurrentOrFuture ? 'not-allowed' : 'pointer', color: isCurrentOrFuture ? 'var(--text-muted)' : 'var(--text-primary)', opacity: isCurrentOrFuture ? 0.4 : 1 }}
          >
            <ChevronRight size={16} />
          </button>
          <button className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-lg py-1.25 px-2.5 cursor-pointer text-[12px] font-semibold text-[color:var(--text-primary)]"
            onClick={() => setRefreshTick(t => t + 1)}
            disabled={fetchingMonth}
            title="Refresh attendance"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-2.5 mb-4">
        <div className="flex-1 py-2.5 px-3.5 rounded-[10px] [background:rgba(16,185,129,0.08)] [border:1px_solid_rgba(16,185,129,0.2)] text-center">
          <p className="text-[22px] font-extrabold text-[#10b981] m-0">{presentCount}</p>
          <p className="text-[11px] font-bold text-[#10b981] uppercase tracking-[0.06em] m-0">Present</p>
        </div>
        <div className="flex-1 py-2.5 px-3.5 rounded-[10px] [background:rgba(239,68,68,0.08)] [border:1px_solid_rgba(239,68,68,0.2)] text-center">
          <p className="text-[22px] font-extrabold text-[#ef4444] m-0">{absentCount}</p>
          <p className="text-[11px] font-bold text-[#ef4444] uppercase tracking-[0.06em] m-0">Absent</p>
        </div>
        <div className="flex-1 py-2.5 px-3.5 rounded-[10px] [background:rgba(100,116,139,0.08)] [border:1px_solid_rgba(100,116,139,0.2)] text-center">
          <p className="text-[22px] font-extrabold text-[color:var(--text-secondary)] m-0">{daysInMonth}</p>
          <p className="text-[11px] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.06em] m-0">Total Days</p>
        </div>
      </div>

      {/* Loading overlay */}
      {fetchingMonth && (
        <div className="flex justify-center py-5 px-0 text-[color:var(--text-muted)] gap-2 text-[13px]">
          <Loader2 size={16} style={{ animation: 'mdSpin 1s linear infinite' }} /> Loading attendance...
        </div>
      )}

      {/* Day grid */}
      {!fetchingMonth && (
        <div className="grid [grid-template-columns:repeat(7,1fr)] gap-1.5">
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateKey = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isPresent = presentDays.has(dateKey);
            const cellDate = new Date(viewYear, viewMonth, day);
            const isFuture = cellDate > now;
            const isToday = cellDate.toDateString() === now.toDateString();
            const dayName = cellDate.toLocaleString('en-GB', { weekday: 'short' });

            const bg = isPresent
              ? 'rgba(16,185,129,0.12)'
              : isFuture
              ? 'var(--bg-secondary)'
              : 'rgba(239,68,68,0.08)';
            const border = isToday
              ? '2px solid var(--primary)'
              : isPresent
              ? '1.5px solid rgba(16,185,129,0.4)'
              : isFuture
              ? '1px solid var(--border-color)'
              : '1px solid rgba(239,68,68,0.25)';
            const textColor = isPresent ? '#10b981' : isFuture ? 'var(--text-muted)' : '#ef4444';

            return (
              <div
                key={day}
                style={{ background: bg, border, borderRadius: 10, padding: '8px 4px', textAlign: 'center' }}
              >
                <div className="text-[9px] font-semibold text-[color:var(--text-muted)] uppercase tracking-[0.04em] mb-0.5">
                  {dayName}
                </div>
                <div className="text-[15px] font-extrabold leading-[1]" style={{ color: isToday ? 'var(--primary)' : textColor }}>
                  {day}
                </div>
                {!isFuture && (
                  <div className="text-[8px] font-bold mt-0.75 uppercase tracking-[0.04em]" style={{ color: textColor }}>
                    {isPresent ? 'Present' : 'Absent'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="flex gap-4 mt-3.5 flex-wrap">
        <span className="inline-flex items-center gap-1.25 text-[12px] text-[color:var(--text-secondary)]">
          <span className="w-[12px] h-[12px] rounded-[3px] [background:rgba(16,185,129,0.2)] [border:1.5px_solid_rgba(16,185,129,0.4)] inline-block" /> Present
        </span>
        <span className="inline-flex items-center gap-1.25 text-[12px] text-[color:var(--text-secondary)]">
          <span className="w-[12px] h-[12px] rounded-[3px] [background:rgba(239,68,68,0.1)] [border:1px_solid_rgba(239,68,68,0.3)] inline-block" /> Absent
        </span>
        <span className="inline-flex items-center gap-1.25 text-[12px] text-[color:var(--text-secondary)]">
          <span className="w-[12px] h-[12px] rounded-[3px] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] inline-block" /> Future
        </span>
      </div>
    </div>
  );
}