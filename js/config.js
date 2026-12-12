/* ===== EDIT THIS FILE: all of your CV content lives here. ===== */
window.CV = {
  name: "YOUR NAME",
  tagline: "Write one honest line about yourself",
  skipUrl: "about.html", // where "Skip game" sends people
  zones: [
    {
      icon: "✦", title: "About", subtitle: "Who I am",
      blocks: [
        { h: "Background", p: "TODO: where you are from, what you study, what pulled you towards IT." },
        { h: "Qualifications", p: "TODO: courses, certificates, languages, awards." },
        { h: "Activities", p: "TODO: clubs, volunteering, hobbies, anything outside this course." }
      ]
    },
    {
      icon: "✧", title: "Skills", subtitle: "What I can do",
      blocks: [
        { h: "Technical", p: "TODO: e.g. HTML, CSS, JavaScript, Git, Python." },
        { h: "Other", p: "TODO: teamwork, public speaking, design, whatever is true for you." }
      ]
    },
    {
      icon: "❖", title: "Projects", subtitle: "What I built",
      blocks: [
        { h: "Project 1", p: "TODO: title and one real sentence about what you did." },
        { h: "Project 2: Hour of Code", p: "TODO: what you made and what you learned." },
        { h: "Project 3: Robotics", p: "TODO: what the robot did and your part in it." }
      ],
      links: [{ label: "Full projects page", url: "projects.html" }]
    },
    {
      icon: "☾", title: "Contact", subtitle: "Say hello",
      blocks: [{ h: "Find me", p: "TODO: short note on how to reach you. Avoid publishing your email in plain text." }],
      links: [
        { label: "GitHub", url: "https://github.com/YOUR_USERNAME" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/YOUR_PROFILE" }
      ]
    }
  ]
};
