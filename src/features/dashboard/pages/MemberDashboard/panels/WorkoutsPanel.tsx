import { Clock, Play, Square, Loader, X, Trash2 } from "lucide-react";
import ConfirmationModal from "@/components/ConfirmationModal/ConfirmationModal";
import { showSnackbar } from "@/components/GlobalSnackbar/snackbarSlice";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function WorkoutsPanel() {
  const {
    customCategories,
    workouts,
    setShowAddCategory,
    setShowAddWorkout,
    showAddCategory,
    newCategoryName,
    setNewCategoryName,
    setCustomCategories,
    dispatch,
    activeWorkout,
    formatTime,
    elapsedSeconds,
    handleStopWorkout,
    showAddWorkout,
    newWorkout,
    setNewWorkout,
    handleCreateWorkout,
    loadingWorkouts,
    setWorkoutToDelete,
    setShowDeleteModal,
    handleStartWorkout,
    showDeleteModal,
    handleDeleteWorkout,
    workoutToDelete,
  } = useMemberDashboardContext();
  const baseCategories = ["Chest", "Shoulder", "Legs", "Forearm", "Back", "Core", "Cardio", "Other"];
  const categories = Array.from(new Set([...baseCategories, ...customCategories, ...workouts.map(w => w.bodyPart)])).filter(Boolean);
  return <div className="page-container">
        <header className="page-header flex justify-between items-center">
          <div>
            <h2 className="page-title">Your Workouts</h2>
            <p className="page-subtitle">Track your sets and reps</p>
          </div>
          <div className="flex gap-2.5">
            <button className="btn-blue-outline" onClick={() => setShowAddCategory(true)}>Add Category</button>
            <button className="btn-blue-outline" onClick={() => setShowAddWorkout(true)}>Create Custom</button>
          </div>
        </header>

        {showAddCategory && <div className="gym-card mb-6 [border:1px_dashed_var(--primary)]">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-[1.1rem]">Add New Category</h4>
              <button onClick={() => setShowAddCategory(false)} className="[background:none] [border:none] text-[color:var(--text-muted)] cursor-pointer"><X size={20} /></button>
            </div>
            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <label className="form-label">Category Name</label>
                <input type="text" className="form-input" placeholder="e.g. Plyometrics" value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} />
              </div>
            </div>
            <div className="flex gap-2.5">
              <button className="btn-blue" onClick={() => {
            if (newCategoryName.trim()) {
              setCustomCategories([...customCategories, newCategoryName.trim()]);
              setNewCategoryName("");
              setShowAddCategory(false);
              dispatch(showSnackbar({
                message: "Category added!",
                type: "success"
              }));
            }
          }}>Save Category</button>
              <button className="btn-blue-outline" onClick={() => setShowAddCategory(false)}>Cancel</button>
            </div>
          </div>}

        {activeWorkout && <div className="gym-card [background:var(--primary-light)] [border-color:var(--primary)] [border-style:solid] [border-width:1px] mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-[color:var(--primary)] mb-1 font-bold text-[1.1rem]">Active Session: {activeWorkout.name}</h4>
                <div className="text-[color:var(--primary)] text-[1.1rem] font-bold flex items-center gap-1.5">
                  <Clock size={16} /> {formatTime(elapsedSeconds)}
                </div>
              </div>
              <button className="btn-blue [background:var(--danger)] [border-color:var(--danger)] py-2.5 px-4" onClick={handleStopWorkout}>
                <Square size={16} fill="currentColor" /> Stop & Log
              </button>
            </div>
          </div>}

        {showAddWorkout && <div className="gym-card mb-6 [border:1px_dashed_var(--primary)]">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-[1.1rem]">New Custom Workout</h4>
              <button onClick={() => setShowAddWorkout(false)} className="[background:none] [border:none] text-[color:var(--text-muted)] cursor-pointer"><X size={20} /></button>
            </div>
            <div className="flex gap-4 mb-4 flex-wrap">
              <div className="[flex:2] min-w-[200px]">
                <label className="form-label">Workout Name</label>
                <input type="text" className="form-input" placeholder="e.g. Incline Dumbbell Press" value={newWorkout.name} onChange={e => setNewWorkout({
              ...newWorkout,
              name: e.target.value
            })} />
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="form-label">Category</label>
                <select className="form-input" value={newWorkout.bodyPart} onChange={e => setNewWorkout({
              ...newWorkout,
              bodyPart: e.target.value
            })}>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-2.5">
              <button className="btn-blue" onClick={handleCreateWorkout}>Save Workout</button>
              <button className="btn-blue-outline" onClick={() => setShowAddWorkout(false)}>Cancel</button>
            </div>
          </div>}

        {loadingWorkouts ? <div className="flex justify-center p-10">
            <Loader size={32} className="[animation:spin_1s_linear_infinite] text-[color:var(--primary)]" />
          </div> : <div className="grid [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))] gap-5">
            {categories.map(cat => {
          const catWorkouts = workouts.filter(w => w.bodyPart === cat);
          if (catWorkouts.length === 0) return null;
          return <div key={cat} className="gym-card p-0 overflow-hidden">
                  <div className="[background:var(--bg-secondary)] py-4 px-5 [border-bottom:1px_solid_var(--border-color)] flex justify-between items-center">
                    <h4 className="font-bold text-[color:var(--text-primary)] text-[1.1rem]">{cat}</h4>
                    <span className="text-[0.75rem] [background:var(--bg-primary)] py-0.5 px-2 rounded-xl font-semibold text-[color:var(--text-secondary)] [border:1px_solid_var(--border-color)]">{catWorkouts.length}</span>
                  </div>
                  <div className="flex flex-col">
                    {catWorkouts.map((w, idx) => <div key={w._id} style={{
                borderBottom: idx < catWorkouts.length - 1 ? "1px solid var(--border-color)" : "none"
              }} className="hover-bg-secondary flex justify-between items-center py-4 px-5 [transition:background_0.2s]">
                        <span className="text-[0.95rem] font-medium">{w.name}</span>
                        <div className="flex items-center gap-2">
                          <button className="btn-blue-outline p-2 w-[36px] h-[36px] rounded-[50%] flex items-center justify-center [border:1px_solid_var(--danger)] text-[color:var(--danger)]" onClick={() => {
                    setWorkoutToDelete(w);
                    setShowDeleteModal(true);
                  }}>
                            <Trash2 size={16} />
                          </button>
                          <button className="btn-blue p-2 w-[36px] h-[36px] rounded-[50%] flex items-center justify-center" disabled={!!activeWorkout} onClick={() => handleStartWorkout(w)} style={{
                    opacity: activeWorkout ? 0.5 : 1
                  }}>
                            <Play size={16} fill="currentColor" className="ml-0.5" />
                          </button>
                        </div>
                      </div>)}
                  </div>
                </div>;
        })}
          </div>}

        <ConfirmationModal isOpen={showDeleteModal} onClose={() => {
        setShowDeleteModal(false);
        setWorkoutToDelete(null);
      }} onConfirm={handleDeleteWorkout} title="Delete Workout" message={`Are you sure you want to delete the workout "${workoutToDelete?.name}"? This action cannot be undone.`} confirmText="Delete" isDestructive={true} />
      </div>;
}
