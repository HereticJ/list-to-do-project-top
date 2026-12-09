import { addTaskBtn, defaultTasks } from "./tasks.js";

export const categories = new Set();
export const subCategories = new Set();

/*
export const categoriesTest = {
    category: `${array[i].category}`,
    subcategory: `${array[i].subCategory}`,

}
*/
export function catOrganizer(array) {
    for (let i = 0; i < array.length; i++) {
        categories.add(array[i].category)
        subCategories.add(array[i].subCategory)
    } 
};
