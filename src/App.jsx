import style from "./style.module.css";
import "./assets/fonts/JostFont.css";
import { Header } from "./components/Header/Header";
import { Task } from "./components/Task/Task";
import { Popup } from "./components/Popup/Popup";
import { TaskList} from "./data/taskData";
import { useEffect, useState } from "react";

const App = () => {
  const [tasks, setTasks] = useState(()=>{
    const saved = localStorage.getItem("task")
    return saved ? JSON.parse(saved) : TaskList;
  });
  const [newTask, setNewTask] = useState("");
  const [popupVisibility, setPopupVisibility] = useState(false);
  const [filterValue, setFilterValue] = useState("")
  const [selectfilterValue, setSelectfilterValue] = useState("all")
  
  useEffect(()=>{
    localStorage.setItem("task",JSON.stringify(tasks))
  },[tasks])
  

  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    setTasks(prevTasks=> [...prevTasks, {id: prevTasks.length + 1, title: newTask, status: false}]);
    setNewTask("");
  };

  const handleDeleteTask = (id) => {
    const deletedTask = [...tasks]
    deletedTask.splice(id, 1)
    setTasks(deletedTask)
  }

  const handleShowPopup = (condition) => {
    setPopupVisibility(condition);
  };

  const handleFilterTask = (value) =>{
    setFilterValue(value.toLowerCase())
  }

  const handleSelectFilter = (value) =>{
    setSelectfilterValue(value)
    console.log(tasks, value)
  }

  const statusfilteretTasks = tasks.filter((task) => {
    if(selectfilterValue === "all"){
      return true
    }
    else if (selectfilterValue === "complete")
    {
      return task.status === true
    }
    else if (selectfilterValue === "incomplete")
    {
      return task.status === false
    }

    return true
  }) 



  const visibleTasks =  statusfilteretTasks.filter(task => task.title.toLowerCase().includes(filterValue.toLowerCase()))


  return (
    <div className={style.wrapper}>
      <Header handleFilterTask = {handleFilterTask}
      handleSelectFilter={handleSelectFilter} />
      <Task tasks={visibleTasks} 
      setTasks = {setTasks}
      handleDeleteTask = {handleDeleteTask} 
      />
      <Popup
        handleClosePopup={handleShowPopup}
        popupVisibility={popupVisibility}
        newTask={newTask}
        setNewTask={setNewTask}
        handleAddTask={handleAddTask}
        
      />
      <button className={style.addButton} onClick={() => handleShowPopup(true)}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
          <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
        </svg>
      </button>
    </div>
  );
};

export default App;
