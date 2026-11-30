import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import TopStatusBar from "./components/TopStatusBar";
import "./App.css";
import TaskCreation from "./components/TaskCreation";
import ListTasks from "./components/ListTasks";
import { getUserNotes } from "./services/getNotes";

const BASEURL =
  import.meta.env.VITE_BASE_URL ??
  "https://jsonplaceholder.typicode.com/todos?_limit=20";

const App = () => {
  const [userTodos, setUserTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [second, setSeconds] = useState(0);

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("tm-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  const [newTask, setNewTask] = useState("");

  const deferredSearch = useDeferredValue(searchInput);

  const filteredTodos = useMemo(
    () =>
      userTodos.filter((el) =>
        el.title.toLowerCase().includes(deferredSearch.toLowerCase()),
      ),
    [userTodos, deferredSearch],
  );

  // const pendingTodos = userTodos.filter((el) => {
  //   return !el.completed;
  // }).length;
  // const totalTodos = userTodos?.length;

  // const completedTodos = totalTodos - pendingTodos;

  const { pendingTodos, totalTodos, completedTodos } = useMemo(() => {
    const total = userTodos.length;
    const pending = userTodos.filter((el) => !el.completed).length;
    return {
      pendingTodos: pending,
      totalTodos: total,
      completedTodos: total - pending,
    };
  }, [userTodos]);

  const handleDelete = useCallback((id) => {
    setUserTodos((prev) => prev.filter((el) => el.id !== id));
  }, []);

  const handleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tm-theme", theme);
  }, [theme]);

  function setSearch(e) {
    const { value } = e.target;
    setSearchInput(value);
  }

  const handleCompletedToggle = useCallback((e, id) => {
    const { checked } = e.target;
    setUserTodos((prev) => {
      return prev.map((el) => {
        return el.id === id ? { ...el, completed: checked } : el;
      });
    });
  }, []);

  function handleFormInput() {
    const task = newTask.trim();
    if (!task) {
      alert("Empty field can not be added");
      return;
    }

    setUserTodos((prev) => [
      { userId: 1, id: Date.now(), title: task, completed: false },
      ...prev,
    ]);

    setNewTask("");
  }

  const saveEdit = useCallback((id, newTitle) => {
    setUserTodos((prev) => {
      return prev.map((el) => {
        return el.id === id ? { ...el, title: newTitle } : el;
      });
    });
  }, []);

  const handleAddThree = () => {

    const now = Date.now();
    const newTasks = ["Task A", "Task B", "Task C"].map((title, i) => ({
      userId: 1,
      id: now + i,
      title,
      completed: false,
    }));
  
    setUserTodos((prev) => [...newTasks, ...prev]);
  };

  useEffect(() => {
    getUserNotes(BASEURL)
      .then((data) => setUserTodos(data))
      .catch((err) => {
        setError(err?.message);
        console.log("There was some error", err?.message);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const intervaId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(intervaId);
  }, []);
  useEffect(() => {
    document.title = `${pendingTodos} pending`;
  }, [pendingTodos]);
  return (
    <>
      <div className="main-container">
        <TopStatusBar
          loading={loading}
          pendingTodos={pendingTodos}
          totalTodos={totalTodos}
          completedTodos={completedTodos}
          theme={theme}
          handleTheme={handleTheme}
        />
        <div className="sepration"></div>
        {loading ? (
          "Loading ....."
        ) : (
          <>
            <TaskCreation
              error={error}
              setSearch={setSearch}
              searchValue={searchInput}
              handleFormInput={handleFormInput}
              setNewTask={(e) => setNewTask(e.target.value)}
              formVal={newTask}
            />
            <div className="sepration"></div>
            <ListTasks
              userTodos={filteredTodos}
              handleDelete={handleDelete}
              handleCompletedToggle={handleCompletedToggle}
              saveEdit={saveEdit}
            />

            <div className="sepration"></div>
            <div className="bottom-container">
              <button onClick={handleAddThree}>Add 3 tasks</button>
              <span>Last Synced {second}s ago</span>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default App;
