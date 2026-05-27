// =========================
// ARRAYS
// =========================

let techSkills = [];
let softSkills = [];

let educations = [];
let experiences = [];

let hobbies = [];
let activities = [];

let certifications = [];
let achievements = [];
let seminars = [];

let projects = [];


// =========================
// IMAGE PREVIEW
// =========================

function loadImage(event){

    const image =
    document.getElementById(
        "profilePreview"
    );

    image.src =
    URL.createObjectURL(
        event.target.files[0]
    );
}


// =========================
// GENERIC DISPLAY FUNCTION
// =========================

function displayList(
    array,
    listId,
    removeFunction,
    className = "skill-tag"
){

    const list =
    document.getElementById(
        listId
    );

    list.innerHTML = "";

    array.forEach((item,index)=>{

        list.innerHTML += `

        <div class="${className}">

            ${item}

            <button
            class="remove-btn"
            onclick="${removeFunction}(${index})">

            ×

            </button>

        </div>
        `;
    });
}


// =========================
// TECHNICAL SKILLS
// =========================

function addTechSkill(){

    const input =
    document.getElementById(
        "techSkillInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    techSkills.push(value);

    displayList(
        techSkills,
        "techSkillsList",
        "removeTechSkill"
    );

    input.value = "";
}

function removeTechSkill(index){

    techSkills.splice(index,1);

    displayList(
        techSkills,
        "techSkillsList",
        "removeTechSkill"
    );
}


// =========================
// SOFT SKILLS
// =========================

function addSoftSkill(){

    const input =
    document.getElementById(
        "softSkillInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    softSkills.push(value);

    displayList(
        softSkills,
        "softSkillsList",
        "removeSoftSkill"
    );

    input.value = "";
}

function removeSoftSkill(index){

    softSkills.splice(index,1);

    displayList(
        softSkills,
        "softSkillsList",
        "removeSoftSkill"
    );
}


// =========================
// EDUCATION
// =========================

function addEducation(){

    const input =
    document.getElementById(
        "educationInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    educations.push(value);

    displayList(
        educations,
        "educationList",
        "removeEducation",
        "education-card"
    );

    input.value = "";
}

function removeEducation(index){

    educations.splice(index,1);

    displayList(
        educations,
        "educationList",
        "removeEducation",
        "education-card"
    );
}


// =========================
// EXPERIENCE
// =========================

function addExperience(){

    const input =
    document.getElementById(
        "experienceInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    experiences.push(value);

    displayList(
        experiences,
        "experienceList",
        "removeExperience",
        "experience-card"
    );

    input.value = "";
}

function removeExperience(index){

    experiences.splice(index,1);

    displayList(
        experiences,
        "experienceList",
        "removeExperience",
        "experience-card"
    );
}


// =========================
// HOBBIES
// =========================

function addHobby(){

    const input =
    document.getElementById(
        "hobbyInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    hobbies.push(value);

    displayList(
        hobbies,
        "hobbyList",
        "removeHobby"
    );

    input.value = "";
}

function removeHobby(index){

    hobbies.splice(index,1);

    displayList(
        hobbies,
        "hobbyList",
        "removeHobby"
    );
}


// =========================
// ACTIVITIES
// =========================

function addActivity(){

    const input =
    document.getElementById(
        "activityInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    activities.push(value);

    displayList(
        activities,
        "activityList",
        "removeActivity"
    );

    input.value = "";
}

function removeActivity(index){

    activities.splice(index,1);

    displayList(
        activities,
        "activityList",
        "removeActivity"
    );
}


// =========================
// CERTIFICATIONS
// =========================

function addCertification(){

    const input =
    document.getElementById(
        "certificationInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    certifications.push(value);

    displayList(
        certifications,
        "certificationList",
        "removeCertification"
    );

    input.value = "";
}

function removeCertification(index){

    certifications.splice(index,1);

    displayList(
        certifications,
        "certificationList",
        "removeCertification"
    );
}


// =========================
// ACHIEVEMENTS
// =========================

function addAchievement(){

    const input =
    document.getElementById(
        "achievementInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    achievements.push(value);

    displayList(
        achievements,
        "achievementList",
        "removeAchievement"
    );

    input.value = "";
}

function removeAchievement(index){

    achievements.splice(index,1);

    displayList(
        achievements,
        "achievementList",
        "removeAchievement"
    );
}


// =========================
// SEMINARS
// =========================

function addSeminar(){

    const input =
    document.getElementById(
        "seminarInput"
    );

    const value =
    input.value.trim();

    if(value === "") return;

    seminars.push(value);

    displayList(
        seminars,
        "seminarList",
        "removeSeminar"
    );

    input.value = "";
}

function removeSeminar(index){

    seminars.splice(index,1);

    displayList(
        seminars,
        "seminarList",
        "removeSeminar"
    );
}


// =========================
// PROJECTS
// =========================

function addProject(){

    const title =
    document.getElementById(
        "projectTitle"
    ).value.trim();

    const tech =
    document.getElementById(
        "projectTech"
    ).value.trim();

    const description =
    document.getElementById(
        "projectDescription"
    ).value.trim();

    if(
        title === "" ||
        tech === "" ||
        description === ""
    ) return;

    projects.push({

        title:title,

        tech:tech,

        description:description
    });

    displayProjects();

    document.getElementById(
        "projectTitle"
    ).value = "";

    document.getElementById(
        "projectTech"
    ).value = "";

    document.getElementById(
        "projectDescription"
    ).value = "";
}


function displayProjects(){

    const list =
    document.getElementById(
        "projectList"
    );

    list.innerHTML = "";

    projects.forEach((project,index)=>{

        list.innerHTML += `

        <div class="education-card">

            <div>

                <strong>
                    ${project.title}
                </strong>

                <br>

                ${project.tech}

            </div>

            <button
            class="remove-btn"
            onclick="removeProject(${index})">

            ×

            </button>

        </div>
        `;
    });
}


function removeProject(index){

    projects.splice(index,1);

    displayProjects();
}


// =========================
// GENERATE RESUME
// =========================

function generateResume(){

    // BASIC INFO

    document.getElementById(
        "rName"
    ).innerText =
    document.getElementById(
        "name"
    ).value;

    document.getElementById(
        "rEmail"
    ).innerText =
    document.getElementById(
        "email"
    ).value;

    document.getElementById(
        "rPhone"
    ).innerText =
    document.getElementById(
        "phone"
    ).value;

    document.getElementById(
        "rAbout"
    ).innerText =
    document.getElementById(
        "about"
    ).value;


    // LINKEDIN

    const linkedin =
    document.getElementById(
        "linkedin"
    ).value;

    document.getElementById(
        "rLinkedin"
    ).href = linkedin;

    document.getElementById(
        "rLinkedin"
    ).innerText = linkedin;


    // GITHUB

    const github =
    document.getElementById(
        "github"
    ).value;

    document.getElementById(
        "rGithub"
    ).href = github;

    document.getElementById(
        "rGithub"
    ).innerText = github;


    // TECH SKILLS

    document.getElementById(
        "rTechSkills"
    ).innerHTML =
    techSkills.map(skill=>
    `<li>${skill}</li>`
    ).join("");


    // SOFT SKILLS

    document.getElementById(
        "rSoftSkills"
    ).innerHTML =
    softSkills.map(skill=>
    `<li>${skill}</li>`
    ).join("");


    // EDUCATION

    document.getElementById(
        "rEducation"
    ).innerHTML =
    educations.map(item=>
    `<li>${item}</li>`
    ).join("");


    // EXPERIENCE

    document.getElementById(
        "rExperience"
    ).innerHTML =
    experiences.map(item=>
    `<li>${item}</li>`
    ).join("");


    // HOBBIES

    document.getElementById(
        "rHobbies"
    ).innerHTML =
    hobbies.map(item=>
    `<li>${item}</li>`
    ).join("");


    // ACTIVITIES

    document.getElementById(
        "rActivities"
    ).innerHTML =
    activities.map(item=>
    `<li>${item}</li>`
    ).join("");


    // CERTIFICATIONS

    document.getElementById(
        "rCertifications"
    ).innerHTML =
    certifications.map(item=>
    `<li>${item}</li>`
    ).join("");


    // ACHIEVEMENTS

    document.getElementById(
        "rAchievements"
    ).innerHTML =
    achievements.map(item=>
    `<li>${item}</li>`
    ).join("");


    // SEMINARS

    document.getElementById(
        "rSeminars"
    ).innerHTML =
    seminars.map(item=>
    `<li>${item}</li>`
    ).join("");


    // PROJECTS

    document.getElementById(
        "rProjects"
    ).innerHTML =
    projects.map(project=>`

    <div class="project-box">

        <h3>${project.title}</h3>

        <p>

            <strong>
                Technologies:
            </strong>

            ${project.tech}

        </p>

        <p>

            <strong>
                Description:
            </strong>

            ${project.description}

        </p>

    </div>

    `).join("");
}


// =========================
// PRINT
// =========================

function printResume(){

    window.print();
}


// =========================
// DARK MODE
// =========================

function toggleTheme(){

    document.body.classList.toggle(
        "dark-mode"
    );
}


// =========================
// TEMPLATE SWITCH
// =========================

function changeTemplate(){

    const template =
    document.getElementById(
        "templateSelect"
    ).value;

    const resume =
    document.querySelector(
        ".resume-section"
    );

    resume.classList.remove(
        "default-template",
        "modern-template",
        "dark-template"
    );

    resume.classList.add(
        template + "-template"
    );
}


// =========================
// WINDOW LOAD
// =========================

window.onload = function(){

    document.querySelector(
        ".resume-section"
    ).classList.add(
        "default-template"
    );
};