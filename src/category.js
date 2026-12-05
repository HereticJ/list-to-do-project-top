import { addTaskBtn, defaultTasks } from "./tasks.js";

export const categories = new Set();
export const subCategories = new Set();

export function catOrganizer(array) {
    for (let i = 0; i < array.length; i++) {
        categories.add({"categories": `${array[i].category}`} )
        subCategories.add(array[i].subCategory)
    } 
};
