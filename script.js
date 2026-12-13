
// Information about each project

const projects = [
    {
        title: "CHASE",
        image: "images/1.png",
        description: "CHASE is a short horror film about a person being watched and chased. My partner and I were inspired by the Backrooms, especially as we walked around the Arts Center and B2 looking for spaces to film. We focused on capturing different spaces, surveillance cameras, and clues to create a sense of mystery. When creating the website, I took inspiration from my favorite scene, the green hallway, and used dark green, black, and orange throughout the design.",
        link: "https://msa9029-max.github.io/project1-MozaAlMazrouei/"
    },

    {
        title: "Fitting the Mold",
        image: "images/2.png",
        description: "Fitting the Mold is an interactive web comic that explores themes of self-acceptance, identity, and the pressure to fit in. The story follows a jelly-filled donut who decides to change herself after noticing that she looks different from everyone else. Through this story, we wanted to show how the pressure to fit in can influence the way people see themselves and the decisions they make. We incorporated scrolling, illustrations, animations, and interactive elements so readers could experience the story through six panels.",
        link: "https://aljazeialkaabi.github.io/proj2-donut-final/"
    },

    {
        title: "Lost in the Desert",
        image: "images/3.png",
        description: "Lost in the Desert is an interactive sound website about two friends who go on a drive in the desert, but things don't go as planned when their car gets stuck in the sand. Since all three of us are Emirati, we wanted to create something that connected to our culture and experiences. We thought the desert would be the perfect setting because of its importance in Emirati culture and history. Through sounds like the car engine, radio, wind, and footsteps, we wanted visitors to feel like they were actually part of the journey.",
        link: "https://aaa10489.github.io/Project-3/"
    },

    {
        title: "No Way Out",
        image: "images/4.png",
        description: "No Way Out is an interactive short film that explores themes of fate, decision-making, and avoiding responsibilities. The story follows Abdulla, a university student who is trying to enjoy his day while avoiding his responsibilities for a group project with Meira. We wanted to include funny moments while also exploring how small decisions can lead to unexpected consequences. Through different storylines and interactive buttons, viewers are able to make decisions for Abdulla and explore whether their choices can actually change what happens to him.",
        link: "https://msa9029-max.github.io/NoWayOut/"
    }
];


// Open the selected project

function openProject(index) {

    const project = projects[index];

    document.getElementById("project-title").textContent =
        "About " + project.title;

    document.getElementById("project-image").src = project.image;

    document.getElementById("project-image").alt = project.title;

    document.getElementById("project-description").textContent =
        project.description;

    document.getElementById("project-link").href = project.link;

    document.getElementById("project-page").style.display = "block";

    document.getElementById("project-page").scrollTop = 0;

    document.body.style.overflow = "hidden";
}


// Close the project and return to the projects section

function closeProject() {

    document.getElementById("project-page").style.display = "none";

    document.body.style.overflow = "";

    document.getElementById("projects").scrollIntoView();
}
