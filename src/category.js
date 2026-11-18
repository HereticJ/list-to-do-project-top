import { addTaskBtn, defaultMyProjectsTasks, defaultTeamTasks } from "./tasks.js";

export const categoryArray = [];

// Creates new task categories for todo lists.
class taskCategory {
    constructor(category, position, subCategories) {
        this.categoryTitle = category,
        this.position = position,
        this.subCategories = subCategories
    }
};

// Default My Project task category.
export const myProjectsCat = new taskCategory("My Projects", "1", []);
export const teamCat = new taskCategory("Team", "2", []) ;

function pushSubCats(array) {
    for (i = 0; i < array.length; i++) {
        array[i].subCategory
    }
}

categoryArray.push(myProjectsCat);
categoryArray.push(teamCat);
