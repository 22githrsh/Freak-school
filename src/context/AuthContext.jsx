import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackCtaClick } from '../data/siteConfig';

const ACCOUNTS_KEY = 'freak_school_accounts_v1';
const SESSION_KEY = 'freak_school_session_email_v1';
const PROGRESS_KEY = 'freak_school_progress_v1';
const ENQUIRIES_KEY = 'freak_school_enquiries_v1';

const AuthContext = createContext(null);

function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [accounts, setAccounts] = useState(() => safeReadJson(ACCOUNTS_KEY, {}));
  const [sessionEmail, setSessionEmail] = useState(() => safeReadJson(SESSION_KEY, null));
  const [allProgress, setAllProgress] = useState(() => safeReadJson(PROGRESS_KEY, {}));

  const [authModal, setAuthModal] = useState({
    open: false,
    mode: 'signup',
    redirectToolId: null,
    reason: 'general',
  });

  const user = useMemo(() => {
    if (!sessionEmail) return null;
    return accounts[sessionEmail.toLowerCase()] || null;
  }, [accounts, sessionEmail]);

  const userProgress = useMemo(() => {
    if (!user) return null;
    return (
      allProgress[user.email.toLowerCase()] || {
        lastActiveTool: null,
        lastRoute: null,
        completedActivities: [],
        toolStates: {},
      }
    );
  }, [allProgress, user]);

  useEffect(() => {
    safeWriteJson(ACCOUNTS_KEY, accounts);
  }, [accounts]);

  useEffect(() => {
    safeWriteJson(SESSION_KEY, sessionEmail);
  }, [sessionEmail]);

  useEffect(() => {
    safeWriteJson(PROGRESS_KEY, allProgress);
  }, [allProgress]);

  const openAuthModal = useCallback(({ mode = 'signup', redirectToolId = null, reason = 'general' } = {}) => {
    setAuthModal({
      open: true,
      mode,
      redirectToolId,
      reason,
    });
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModal((prev) => ({ ...prev, open: false }));
  }, []);

  const registerUser = useCallback(
    (formData) => {
      const normalizedEmail = formData.email.trim().toLowerCase();
      const newUser = {
        fullName: formData.fullName.trim(),
        email: normalizedEmail,
        mobile: formData.mobile.trim(),
        college: formData.college.trim(),
        educationLevel: formData.educationLevel,
        course: formData.course.trim(),
        city: formData.city.trim(),
        marketingConsent: Boolean(formData.marketingConsent),
        createdAt: new Date().toISOString(),
      };

      setAccounts((prev) => ({
        ...prev,
        [normalizedEmail]: newUser,
      }));
      setSessionEmail(normalizedEmail);
      trackCtaClick('auth_signup_complete', { reason: authModal.reason, redirectToolId: authModal.redirectToolId });

      const targetTool = authModal.redirectToolId;
      setAuthModal({ open: false, mode: 'signup', redirectToolId: null, reason: 'general' });

      if (targetTool) {
        navigate(`/toolkit/${targetTool}`);
      }
      return { ok: true, user: newUser };
    },
    [authModal.reason, authModal.redirectToolId, navigate],
  );

  const loginUser = useCallback(
    (emailInput) => {
      const normalizedEmail = emailInput.trim().toLowerCase();
      const existing = accounts[normalizedEmail];
      if (!existing) {
        return {
          ok: false,
          error: 'No account found with that email yet. Please sign up first—it takes under a minute and is completely free.',
        };
      }

      setSessionEmail(normalizedEmail);
      trackCtaClick('auth_login_complete', { redirectToolId: authModal.redirectToolId });

      const targetTool = authModal.redirectToolId;
      const savedProgress = allProgress[normalizedEmail];
      setAuthModal({ open: false, mode: 'login', redirectToolId: null, reason: 'general' });

      if (targetTool) {
        navigate(`/toolkit/${targetTool}`);
      } else if (savedProgress?.lastRoute) {
        // Returning user with saved location
        navigate(savedProgress.lastRoute);
      }

      return { ok: true, user: existing };
    },
    [accounts, allProgress, authModal.redirectToolId, navigate],
  );

  const logoutUser = useCallback(() => {
    setSessionEmail(null);
  }, []);

  const saveToolProgress = useCallback(
    (toolId, patch, { route, completedLabel } = {}) => {
      if (!user) return;
      const key = user.email.toLowerCase();
      setAllProgress((prev) => {
        const currentUserProg = prev[key] || {
          lastActiveTool: null,
          lastRoute: null,
          completedActivities: [],
          toolStates: {},
        };

        const currentToolState = currentUserProg.toolStates?.[toolId] || {};
        const nextCompleted = [...(currentUserProg.completedActivities || [])];

        if (completedLabel && !nextCompleted.some((item) => item.label === completedLabel && item.toolId === toolId)) {
          nextCompleted.unshift({
            toolId,
            label: completedLabel,
            savedAt: new Date().toISOString(),
          });
        }

        return {
          ...prev,
          [key]: {
            ...currentUserProg,
            lastActiveTool: toolId,
            lastRoute: route || `/toolkit/${toolId}`,
            updatedAt: new Date().toISOString(),
            completedActivities: nextCompleted.slice(0, 20),
            toolStates: {
              ...(currentUserProg.toolStates || {}),
              [toolId]: {
                ...currentToolState,
                ...patch,
                updatedAt: new Date().toISOString(),
              },
            },
          },
        };
      });
    },
    [user],
  );

  const getToolState = useCallback(
    (toolId) => {
      if (!userProgress || !userProgress.toolStates) return null;
      return userProgress.toolStates[toolId] || null;
    },
    [userProgress],
  );

  const launchTool = useCallback(
    (toolId) => {
      trackCtaClick('toolkit_explore_tool', { toolId, loggedIn: Boolean(user) });
      if (!user) {
        openAuthModal({ mode: 'signup', redirectToolId: toolId, reason: 'toolkit_gate' });
        return;
      }
      navigate(`/toolkit/${toolId}`);
    },
    [navigate, openAuthModal, user],
  );

  const saveEnquirySubmission = useCallback((record) => {
    const existing = safeReadJson(ENQUIRIES_KEY, []);
    const next = [{ ...record, id: `enq_${Date.now()}`, submittedAt: new Date().toISOString() }, ...existing];
    safeWriteJson(ENQUIRIES_KEY, next);
  }, []);

  const value = useMemo(
    () => ({
      user,
      userProgress,
      authModal,
      openAuthModal,
      closeAuthModal,
      registerUser,
      loginUser,
      logoutUser,
      saveToolProgress,
      getToolState,
      launchTool,
      saveEnquirySubmission,
    }),
    [
      user,
      userProgress,
      authModal,
      openAuthModal,
      closeAuthModal,
      registerUser,
      loginUser,
      logoutUser,
      saveToolProgress,
      getToolState,
      launchTool,
      saveEnquirySubmission,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
