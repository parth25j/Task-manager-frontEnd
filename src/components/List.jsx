import React, { memo, useState } from "react";

function List({
  data,
  handleDelete,
  handleEdit,
  handleCompletedToggle,
  isEdit = false,
  handleCancel,
  saveEdit,
}) {
  const [draft, setDraft] = useState(data.title);

  function handleSave() {
    const text = draft.trim();
    if (!text) {
      alert("Kindly dont leave the field empty to save !");
      return;
    }
    saveEdit(data.id, text);
    handleCancel();
  }


  return (
    <div className="ind-list-container">
      {isEdit ? (
        <>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div>
            <button onClick={handleSave}>Save</button>
            <button
              onClick={() => {
                handleCancel();
                setDraft(data.title);
              }}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div>
            <input
              type="checkbox"
              name="completed"
              onChange={(e) => handleCompletedToggle(e, data.id)}
              checked={data.completed}
            />
            <span>{data?.title}</span>
          </div>
          <div className="edit-list-btn-container">
            <button className="" onClick={() => handleEdit(data.id)}>
              Edit
            </button>
            <button className="" onClick={() => handleDelete(data.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default memo(List);
