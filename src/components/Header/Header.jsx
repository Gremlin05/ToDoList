import style from "./style.module.css"
export const Header = ({handleFilterTask, handleSelectFilter}) =>{


    return(
        <header>
            <h1>TODO LIST</h1>
            <div className={style.container}>
                <input placeholder="Найти задачу" className={style.inputForm} type="text" onChange={(e) => {handleFilterTask(e.target.value)}}/>
                <select name="statusSelect" onChange={(e) => {handleSelectFilter(e.target.value)}}>
                    <option value="all">All</option>
                    <option value="complete">Complete</option>
                    <option value="incomplete">Incomplete</option>
                </select>
            </div>
        </header>
    );
}