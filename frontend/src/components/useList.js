import { useEffect, useState } from "react";

// Loads a list once. `slow` turns true after a few seconds, while the free server wakes up.
export default function useList(load, key) {
  const [state, setState] = useState({ items: [], loading: true, error: "" });
  const [slow, setSlow] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => active && setSlow(true), 4000);
    load()
      .then((data) => active && setState({ items: data[key] || [], loading: false, error: "" }))
      .catch((err) => {
        const offline = err instanceof TypeError || err instanceof SyntaxError;
        if (active) setState({ items: [], loading: false, error: offline ? "We could not reach the server." : err.message });
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [load, key, attempt]);

  function retry() {
    setState({ items: [], loading: true, error: "" });
    setSlow(false);
    setAttempt(attempt + 1);
  }

  return { ...state, slow, retry };
}
