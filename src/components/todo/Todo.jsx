import styles from './styles.module.scss';
import Filtter from '../filtter/Filtter';
import cls from 'classnames';
import {todoListLast} from "../store/selector";
import { useSelector } from 'react-redux';
import {addTodo, toggleTodoStatus} from "./todoSlice";
import { useDispatch } from 'react-redux';
import { useState } from 'react';
function Todo() {
    const {container,listTodo , line, inAdd,inTodo,btnAdd,itemTodo,stateLow, stateHight, stateMedium, checkedTodo} = styles;
    const todoTheLast = useSelector(todoListLast);
    const [nameTodo, setNameTodo] = useState('');
    const [prio, setPriority] = useState("Hight");
    const dispatch = useDispatch();
    const handleToggle = (id) =>{
        dispatch(toggleTodoStatus(id));
    }
    const handleAddTodo = () =>{
        const todo  = {
            id: todoTheLast[(todoTheLast.length-1)].id + 1,
            name: nameTodo,
            completed: false,
            priority: prio
        }
        dispatch(addTodo(todo));
        setNameTodo("");
        setPriority("Hight")
    }

    return ( 
        <div className={container}>
            <h1>TODO APP with REDUX</h1>
            <Filtter />
            <div className={line}></div>
            <div className={listTodo}>
                {
                    todoTheLast.map((todo)=>{
                        return (
                    <div className={itemTodo} key={todo.id}>
                    <label className={todo.completed === true ? checkedTodo : ""} htmlFor=""><input type="checkbox" checked = {todo.completed} onChange={() => {handleToggle(todo.id)}}/>{todo.name}</label>
                    <div className={cls({[stateHight]: todo.priority === "Hight", [stateLow] :todo.priority === "Low",[stateMedium] :todo.priority === "Medium",[checkedTodo]: todo.completed === true})}>{todo.priority}</div>
                </div>
                        )
                    })
                }

                

            </div>
            <div className={inTodo}>
                <div className={inAdd}><input type="text" value={nameTodo} onChange={(e) => setNameTodo(e.target.value)} /></div>
                <select name="" id="" value={prio} onChange={(e) => setPriority(e.target.value)}>
                    <option value="Hight" style={{color: "red", backgroundColor: "#ffbcc1ff"}}>Hight</option>
                    <option value="Low" style={{color: "grey", backgroundColor: "#bababaff"}}>Low</option>
                    <option value="Medium" style={{color: "blue", backgroundColor: "#bcf2ffff"}}>Medium</option>
                </select>
                <div className={btnAdd}><button onClick={()=>{handleAddTodo()}}>ADD</button></div>
            </div>
        </div>
     );
}

export default Todo;