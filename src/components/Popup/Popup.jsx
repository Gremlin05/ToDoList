import { use, useEffect, useRef } from "react";
import style from "./style.module.css";

export const Popup = ({
  newTask,
  setNewTask,
  handleAddTask,
  popupVisibility,
  handleClosePopup,
}) => {

  const inputRef = useRef(null)
  const buttonRef = useRef(null)
  useEffect(()=>{
    if(popupVisibility)
    {
      inputRef.current.focus()
    }
  })

  const handleClickButton = (event) =>{
    if(event.key === "Enter")
      {
        buttonRef.current.click();
      } 
  } 


  return (
    <dialog className={style.modalBackground} open={popupVisibility}>
      <div className={style.popupContainer}>
        <h1>New Task</h1>
        <input
          className={style.taskInput}
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter new task"
          ref={inputRef}
          onKeyDown={handleClickButton}
        />
        <div className={style.buttonContainer}>
          <button
            className={style.button}
            onClick={() => handleClosePopup(false)}
          >
            Cancel
          </button>
          <button
            className={style.button}
            onClick={() => {
              handleAddTask();
              handleClosePopup(false);
              
            }}
            ref={buttonRef}
          >
            Add
          </button>
        </div>
      </div>
    </dialog>
  );
};
