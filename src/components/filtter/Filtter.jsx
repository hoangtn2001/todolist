import { FaSearch } from "react-icons/fa";
import Select from "react-select";
import {useState} from "react";
import styles from "./styles.module.scss";
import { useDispatch } from "react-redux";
import {searchFilterChange, statusFilterChange, priorFilterChange} from "../filtter/fillterSlice"
const options = [
  { value: "Hight", label: "Hight" },
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
];
function Filtter() {
    const {container, search, selecte,filByPri, conInput, divIn, lblSe} = styles;
     const [selected, setSelected] = useState([]);
     const [searchText, setSearchText] = useState("");
     const [checkRaComplete, setCheckRaComplete] = useState("All");
     const dispatch = useDispatch();
     const handleOnchangeSearch = (e) => {
        setSearchText(e.target.value);
     }
     const handleOnclick = () =>{
         dispatch(searchFilterChange(searchText));
     dispatch(statusFilterChange(checkRaComplete));
     dispatch(priorFilterChange(selected));
     }
    return ( 
    <div className={container}>
        <div className={search}>
            <h3>Search</h3>
            <div className={conInput}>
               <div className={divIn}><input type="text" placeholder="input search text" onChange={(e)=>{handleOnchangeSearch(e)}}/></div>
                <button onClick={()=>{handleOnclick()}}><FaSearch style={{backgroundColor: "white", color: "#d9d9d9"}}/></button>
            </div>
        </div>
        <div className={selecte}>
            <h3>Filter By Status</h3>
            <div className={lblSe}>
            <label >
                <input type="radio" name="status" value = "All"  checked={checkRaComplete === "All"} onChange={(e) => setCheckRaComplete(e.target.value)}/>
                All
            </label>
            <label ><input type="radio" name="status" value="complete" onChange={(e) => setCheckRaComplete(e.target.value)}/> Complete</label>
            <label ><input type="radio" name="status" value="todo" onChange={(e) => setCheckRaComplete(e.target.value)}/> To do</label>
            </div>
        </div>
        <div className={filByPri}>
            <h3>Filter By Priority</h3>
             <Select
      options={options}
      isMulti
      value={selected}
      onChange={setSelected}
      placeholder="Tùy chọn trạng thái..."
    />
        </div>

    </div> );
}

export default Filtter;