import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { AxiosInstance } from "@/services/axiosInstance";
import { apiRoutes } from "@/services/apiRoutes";
import type { AppDispatch, RootState } from "@/app/store";
import type { PlanType } from "@/utils/constants";
import { FEATURE_MIN_PLAN, normalizePlan, type Feature } from "@/config/plans";

// ─────────────────────────────────────────────────────────────────────────────
// The gym's subscription plan and the features it unlocks (from GET /subscription).
// The backend enforces the same rules; this only drives what the UI shows.
// ─────────────────────────────────────────────────────────────────────────────

interface SubscriptionState {
  plan: PlanType | null;
  features: Feature[];
  expiresAt: string | null;
  loaded: boolean;
}

const initialState: SubscriptionState = { plan: null, features: [], expiresAt: null, loaded: false };

const subscriptionSlice = createSlice({
  name: "subscription",
  initialState,
  reducers: {
    setSubscription: (state, action: PayloadAction<{ plan: PlanType | null; features: Feature[]; expiresAt: string | null }>) => {
      state.plan = action.payload.plan;
      state.features = action.payload.features;
      state.expiresAt = action.payload.expiresAt;
      state.loaded = true;
    },
  },
});

export const { setSubscription } = subscriptionSlice.actions;
export default subscriptionSlice.reducer;

export const fetchSubscriptionAction = () => async (dispatch: AppDispatch) => {
  try {
    const res = await AxiosInstance.get(apiRoutes.subscription);
    dispatch(setSubscription({ plan: normalizePlan(res.data.plan), features: res.data.features || [], expiresAt: res.data.expiresAt ?? null }));
  } catch {
    // Plan unknown: show everything unlocked rather than hiding the app; the backend still blocks what the plan excludes.
    dispatch(setSubscription({ plan: null, features: Object.keys(FEATURE_MIN_PLAN) as Feature[], expiresAt: null }));
  }
};

/** True when the gym's plan includes the feature (also true until the plan has loaded, to avoid a flash of locks). */
export const selectHasFeature = (feature: Feature) => (state: RootState) =>
  !state.subscription.loaded || state.subscription.features.includes(feature);
