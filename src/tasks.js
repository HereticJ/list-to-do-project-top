import { myProjectsCat, teamCat } from "./category.js";

// Creates task button.
export const addTaskBtn = document.createElement("button");
addTaskBtn.id = "addTaskBtn";
    addTaskBtn.textContent = "Add Task";

function generateUUID() {
    const id = `${ crypto.randomUUID() }`
    return id;
};

class toDo {
    // class methods
    constructor(description, dueDate, priority, notes, checklist, category, 
        subCategory, id) {
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.checklist = checklist;
        this.category = category;
        this.subCategory = subCategory;
        this.id = generateUUID(id);
    }
};

export const defaultMyProjectsTasks = [];

// Default My Project todo items.
const dProjectTask1 = new toDo("Do 30 mins of yoga", "7:30 AM", "high", 
    "", false, "My Projects", "Fitness");
const dProjectTask2 = new toDo("Dentist appointment", "10:00 AM", "high",
     "", false, "My Projects", "Appointments");
const dProjectTask3 = new toDo("Buy bread", "", "low", false, "", false,
     "My Projects", "Groceries");

defaultMyProjectsTasks.push(dProjectTask1);
defaultMyProjectsTasks.push(dProjectTask2);
defaultMyProjectsTasks.push(dProjectTask3);

export const defaultTeamTasks = [];

// Default Team todo items.
const dTeamTask = new toDo("Plan user resarch sessions", "2:00 PM", "high", 
    "", false, "Team", "Website Update");

defaultTeamTasks.push(dTeamTask);