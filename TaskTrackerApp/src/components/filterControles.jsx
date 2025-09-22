import { useCallback } from "react";
import '../assets/FilterControls.css'

function FilterButton({ label, value, setFilter, isActive }) {
    const handleClick = useCallback(() => setFilter(value), [setFilter, value]);

    return (
        <button
            type="button"
            onClick={handleClick}
            style={{ fontWeight: isActive ? "bold" : "normal" }} // Used to hilight the active filter
            id={label.toLowerCase()}
        >
            {label}
        </button>
    );
}

function FilterControls({ filter, setFilter }) {
    return (
        <div id="filterControlsContainer">
            <h1 id="fheading">Filters</h1>
            <div id='mainFilterDiv'>
                <FilterButton
                    label="All"
                    value="all"
                    setFilter={setFilter}
                    isActive={filter === "all"}
                />
                <FilterButton
                    label="Completed"
                    value="completed"
                    setFilter={setFilter}
                    isActive={filter === "completed"}
                />
                <FilterButton
                    label="Pending"
                    value="pending"
                    setFilter={setFilter}
                    isActive={filter === "pending"}
                />
            </div>
        </div>
    );
}

export default FilterControls;
