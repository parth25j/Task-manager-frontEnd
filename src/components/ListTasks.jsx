import React, { memo, useCallback, useState } from "react";
import List from "./List";

function ListTasks({
  userTodos,
  handleDelete,
  handleCompletedToggle,
  saveEdit,
}) {
  const [editId, setEditId] = useState(null);
  const cancelEdit = useCallback(() => setEditId(null), []);

  return (
    <div className="list-main-container">
      {userTodos.map((el) => {
        return (
          <List
            key={el?.id}
            data={el}
            handleDelete={handleDelete}
            handleCompletedToggle={handleCompletedToggle}
            handleEdit={setEditId}
            handleCancel={cancelEdit}
            isEdit={el.id === editId}
            saveEdit={saveEdit}
          />
        );
      })}
    </div>
  );
}

export default memo(ListTasks);
