import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { seed } from './data';
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);
const KEY = 'aashiyana-demo';
const load = () => { try { return { ...seed, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return seed; } };
export function StoreProvider({ children }) {
  const [data, setData] = useState(load);
  const [auth, setAuth] = useState(null);
  const [toasts, setToasts] = useState([]);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage blocked */ } }, [data]);
  const update = useCallback((fn) => setData((d) => ({ ...d, ...fn(d) })), []);
  const toast = useCallback((text, undo) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, undo }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  }, []);
  const dismiss = (id) => setToasts((t) => t.filter((x) => x.id !== id));
  /* run action now if signed in, otherwise show the Log In popup */
  const guard = (action) => (data.user ? action?.() : setAuth('login'));
  const toggleSave = (id) => guard(() => {
    const had = data.saved.includes(id);
    update((d) => ({ saved: had ? d.saved.filter((x) => x !== id) : [...d.saved, id] }));
    if (had) toast('Removed from saved.', () => update((d) => ({ saved: [...d.saved, id] })));
    else toast('Saved to your list.');
  });
  return <Ctx.Provider value={{ ...data, update, toast, toasts, dismiss, auth, setAuth, guard, toggleSave }}>{children}</Ctx.Provider>;
}
