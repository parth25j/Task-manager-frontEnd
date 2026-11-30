import React from "react";

function TaskCreation({
  error,
  setSearch,
  searchValue,
  handleFormInput,
  setNewTask,
  formVal,
}) {
 
  return (
    <div className="task-creation-main-container">
      <div className="create-task-container">
        <input
          type="text"
          placeholder="Add a new task"
          onChange={setNewTask}
          value={formVal}
        />
        <button onClick={handleFormInput}>Add</button>
      </div>
      {error ? (
        <span className="err">Something went wrong !! {error}</span>
      ) : null}
      <input
        type="text"
        placeholder="Search for tasks"
        onChange={(e) => setSearch(e)}
        value={searchValue}
      />
    </div>
  );
}

export default TaskCreation;
