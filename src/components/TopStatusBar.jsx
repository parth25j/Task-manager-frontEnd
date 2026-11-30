import React, { useRef } from "react";

const TopStatusBar = ({
  loading,
  pendingTodos,
  totalTodos,
  completedTodos,
  theme,
  handleTheme,
}) => {
  const dialogRef = useRef(null);

  const openModal = () => dialogRef.current?.showModal();
  const closeModal = () => dialogRef.current?.close();

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  };
  return (
    <div className="top-container">
      <div className="top">
        <dialog
          ref={dialogRef}
          className="about-dialog"
          onClick={handleBackdropClick}
          aria-labelledby="about-title"
        >
          <div className="about-dialog-inner">
            <button
              className="about-close-x"
              onClick={closeModal}
              aria-label="Close dialog"
            >
              ×
            </button>

            <div className="about-kicker">Personal project · React fundamentals</div>
            <h2 id="about-title">Welcome to my Task Manager</h2>
            <p className="about-lead">
              I built this to practise React fundamentals. It&apos;s a small
              app, so the <em>code</em> is the interesting part.
            </p>

            <div className="about-grid">
              <section>
                <h3>What it covers</h3>
                <ul>
                  <li>Fetching data through a service file, with loading, error and empty states</li>
                  <li>Controlled inputs, form validation, and inline editing</li>
                  <li>Immutable state updates (map, filter, updater functions)</li>
                  <li>
                    <code>useEffect</code> with cleanup, <code>useMemo</code>, <code>useCallback</code>, <code>memo</code> and{" "}
                    <code>useDeferredValue</code>
                  </li>
                  <li>Light and dark theme that remembers your choice</li>
                </ul>
              </section>

              <section>
                <h3>How I used AI</h3>
                <p>
                  I used AI as a mentor, not a code generator. It explained
                  concepts, gave hints, and reviewed my code, and I wrote the
                  code myself. When its suggestions were wrong or overkill, I
                  questioned them and kept what made sense.
                </p>
              </section>

              <section>
                <h3>What&apos;s next</h3>
                <p>TypeScript, TanStack Query, testing, and a larger dashboard project.</p>
              </section>
            </div>

            <button className="about-close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </dialog>

        <div className="top-sub">
          <h3>Task Manager</h3>
          <div className="top-actions">
            <button className="about-trigger" onClick={openModal}>
              <span aria-hidden>✦</span> About
            </button>
            <button
              onClick={handleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              <span aria-hidden>{theme === "light" ? "◐" : "◑"}</span>{" "}
              {theme === "light" ? "Dark" : "Light"}
            </button>
          </div>
        </div>
      </div>
      <div className="bottom-task-status">
        <span>
          {loading ? "-" : pendingTodos} pending | {loading ? "-" : totalTodos}{" "}
          total | {loading ? "-" : completedTodos} done
        </span>
      </div>
    </div>
  );
};

export default TopStatusBar;
