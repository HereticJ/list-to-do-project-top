import "./styles.css";
import { form, left, navBlock, userBlock, right,
    headlineToday, projectsRightHeader, projectEntriesList, projectListItem, 
    teamRightHeader, teamEntriesList, teamListItem
 } from "./homepage.js";
import { addTaskBtn, defaultTasks } from "./tasks.js";
import { catOrganizer, categories, subCategories } from "./category.js";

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

catOrganizer(defaultTasks)

const catsObject = Object.fromEntries(categories)
const subCatsObject = Object.fromEntries(subCategories)

function navCatAppend(cObjects, scObjects) {
    for (let i = 0; i < cObjects.length; i++) {
        const cat = document.createElement("div");
        cat.textContent = cObjects.category;
        cat.id = `${cObjects.category.replace(/\s/g, '')}`;
        left.appendChild(cat);
    
        for (let j = 0; j < scObjects.length; j++) {
            const subCat = document.createElement("a");
            subCat.textContent = scObjects[j];
            subCat.id = `${scObjects[j].replace(/\s/g, '')}`;
                if (scObjects[j].category == cat) {
                    cat.appendChild(subCat);
                }
        }
    }
}

navCatAppend(catArray, subCatArray);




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


