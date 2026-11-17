import "./styles.css";
import { form, left, navBlock, userBlock, right,
    headlineToday, projectsRightHeader, projectEntriesList, projectListItem, 
    teamRightHeader, teamEntriesList, teamListItem
 } from "./homepage.js";
import { addTaskBtn, defaultMyProjects } from "./tasks.js";
import { myProjectsCategory, teamCategory, categoryArray } from 
"./category.js";

// LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT LEFT 

// Default User name declaration.
export const defaultUser = document.createElement("h3");
    defaultUser.textContent = "DefaultUser";

// Initializes left hand structure for first visit.
left.appendChild(userBlock);
    userBlock.appendChild(defaultUser);

// Array with left-hand navigation links.
export const leftNavLinks = [];
leftNavLinks.id = "leftNavLinks";

// Left-hand Navigation buttons.
const todayLink = document.createElement("a");
    todayLink.textContent = "Today";
const upcomingLink = document.createElement("a");
    upcomingLink.textContent = "Upcoming";

// Adds left-hand navigation buttons to leftBtns array.
leftNavLinks.push(addTaskBtn, todayLink, upcomingLink);

// Appends navBlock to left-hand side and appends leftBtns array items.
left.appendChild(navBlock);
    navBlock.appendChild(leftNavLinks[0]);
    navBlock.appendChild(leftNavLinks[1]);
    navBlock.appendChild(leftNavLinks[2]);

function addNavCategories(array) {
    for (let i = 0; i < array.length; i++) {

        const categoryNav = document.createElement("div")
        categoryNav.id = `${array[i].categoryTitle}`
        categoryNav.textContent = `${array[i].categoryTitle}`
        left.appendChild(categoryNav);
    }
};

addNavCategories(categoryArray);

export const subCategories = [];

// Default My Projects tasks.
function addNavSubCategories(array) {
    for (let i = 0; i < array.length; i++) {

        const subCategoryListItem = document.createElement("a")
        subCategoryListItem.id = `${array[i].subCategoryListItem}`
        subCategoryListItem.href = `#${array[i].subCategory}}`
        subCategoryListItem.textContent = `${array[i].subCategory}`
        subCategories.push(subCategoryListItem)
    }
};

addNavSubCategories(myProjectsCategory);
addNavSubCategories(teamCategory);

function appendNavLinks(array) {
    for (let i = 0; i < array.length; i++) {

        if (array[i].category == `#${category1}`) {
            category1.appendChild(array[i])
        } else if (array[i].category == `#${category2}`) {
            category2.appendChild(array[i])
        }
    }
};

appendNavLinks(myProjectsCategory);
appendNavLinks(teamCategory);

// RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT RIGHT

headlineToday.textContent = "Today";
    right.appendChild(headlineToday);

projectsRightHeader.textContent = "My Projects";
    right.appendChild(projectsRightHeader);

right.appendChild(projectEntriesList);
    projectEntriesList.appendChild(projectListItem);

teamRightHeader.textContent = "Team";
right.appendChild(teamRightHeader);

right.appendChild(teamEntriesList);

// Add Task button function to open form so users can add todos.
addTaskBtn.addEventListener("click", addTaskForm);
    function addTaskForm() {
        document.querySelector("addTask").style.display = "block";
};

// Hides form until user clicks add task button.
const hideForm = function hideForm() {
    form.style.display = "none";
};

hideForm();


