import { addTaskBtn } from "./tasks.js";

export const categoryArray = [];

// Creates new task categories for todo lists.
class taskCategory {
    constructor(categoryTitle, position) {
        this.categoryTitle = categoryTitle,
        this.position = position
    }
};

// Default My Project task category.
export const myProjectsCategory = new taskCategory("My Projects", "1");
export const teamCategory = new taskCategory("Team", "2");

categoryArray.push(myProjectsCategory);
categoryArray.push(teamCategory);

export const subCategoryProjectsArray = [];
export const subCategoryTeamArray = [];

class taskSubCategory {
    constructor(category, subCategoryTitle, position) {
        this.category = category,
        this.subCategoryTitle = subCategoryTitle,
        this.position = position
    }
};

const myProjectFitnessSubCategory = new taskSubCategory(
    "My Projects", "Fitness", "1");
const myProjectAppointmentsSubCategory = new taskSubCategory(
    "My Projects", "Appointments", "2");
const myProjectGroceriesSubCategory = new taskSubCategory(
    "My Projects", "Groceries", "3");

subCategoryProjectsArray.push(myProjectFitnessSubCategory, 
    myProjectAppointmentsSubCategory, myProjectGroceriesSubCategory);

const teamBrandSubCategory = new taskSubCategory("Team", "New Brand", "1");
const teamWebSiteUpdateSubCategory = new taskSubCategory("Team", "Website Update", "2");
const teamProductRoadmapSubCategory = new taskSubCategory("Team", "Product Roadmap", "3");

subCategoryTeamArray.push(teamBrandSubCategory, teamWebSiteUpdateSubCategory, 
    teamProductRoadmapSubCategory);