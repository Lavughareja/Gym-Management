import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/auth/authSlice";
import paymentReducer from "@/features/payments/paymentSlice";
import snackbarReducer from "@/components/GlobalSnackbar/snackbarSlice";
import superAdminReducer from "@/features/super-admin/superAdminSlice";
import memberReducer from "@/features/members/memberSlice";
import trainerReducer from "@/features/trainers/trainerSlice";
import managerReducer from "@/features/managers/managerSlice";
import planReducer from "@/features/plans/planSlice";
import healthReducer from "@/features/health/healthSlice";
import attendanceReducer from "@/features/attendance/attendanceSlice";
import deviceReducer from "@/features/devices/deviceSlice";
import ptReducer from "@/features/pt/ptSlice";
import crmReducer from "@/features/crm/crmSlice";
import whiteLabelReducer from "@/features/branding/whiteLabelSlice";
import subscriptionReducer from "@/features/subscription/subscriptionSlice";

// ─────────────────────────────────────────────────────────────────────────────
// Redux Store
// ─────────────────────────────────────────────────────────────────────────────

export const store = configureStore({
  reducer: {
    auth:       authReducer,
    payment:    paymentReducer,
    snackbar:   snackbarReducer,
    superAdmin: superAdminReducer,
    member:     memberReducer,
    trainer:    trainerReducer,
    manager:    managerReducer,
    plan:       planReducer,
    health:     healthReducer,
    attendance: attendanceReducer,
    device:     deviceReducer,
    pt:         ptReducer,
    crm:        crmReducer,
    whiteLabel: whiteLabelReducer,
    subscription: subscriptionReducer,
  },
});

export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

