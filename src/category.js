import { addTaskBtn, defaultTasks } from "./tasks.js";

export const categories = new Set();
export const subCategories = new Set();

export function catOrganizer(object) {
    for (let i = 0; i < object.length; i++) {
        categories.add(object.category)
        subCategories.add(object.subCategory)
    } 
};
