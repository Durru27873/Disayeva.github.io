const portfolio = {
  name: "Durru Isayeva",
  degree: "First-year Information Technologies student · BSIT Class of 2030",
  hometown: "Western Azerbaijan",
  repository: "https://github.com/disayeva/Disayeva.github.io",
  about: "I’m a first-year Information Technologies student at ADA University, originally from Western Azerbaijan. I’m interested in artificial intelligence and esports, and I’m building confidence in coding through hands-on coursework.",
  interests: ["Artificial intelligence", "Esports"],
  achievements: [
    { id: "sat", title: "SAT 1520", description: "A personal academic achievement." },
    { id: "ielts", title: "IELTS 7.5", description: "English language proficiency." },
    { id: "olympiad", title: "STEM Olympiad participation", description: "Participation in a STEM Olympiad." }
  ],
  languages: ["English", "Turkish", "Azerbaijani", "Russian"],
  skills: [
    "Digital logic and breadboard testing",
    "Initial LEGO Mindstorms EV3 programming and testing",
    "Video production and editing",
    "TypeScript in an EV3 project"
  ],
  projects: [
    {
      id: "logic",
      stop: "Logic Lab",
      title: "Logic Gates · SITE 1101",
      theme: "amber",
      category: "DIGITAL LOGIC",
      summary: "Our team built and verified NOT, AND, and OR logic gate circuits.",
      team: "Our team built and verified NOT, AND, and OR logic gate circuits.",
      contribution: "I helped assemble and verify all three circuits with my team.",
      tools: ["Breadboard", "Jumper wires", "LED indicators"],
      clue: "From ADA Gardens, follow the north path west toward Building E’s large E125 auditorium.",
      gallery: [],
      video: "https://youtu.be/n3rLILv75p8?si=Eqn-AUlAXz5Tca6e",
      prizeId: "sat",
      art: "assets/logic.jpg",
      caption: "Original digital-logic illustration; a project photograph was not included in the supplied assets."
    },
    {
      id: "code",
      stop: "Teaching Studio",
      title: "Hour of AI / Hour of Code",
      theme: "rose",
      category: "COMPUTATIONAL THINKING",
      summary: "Our team ran a paper-based coding session for 21 sixth- and seventh-grade students at School No. 101 in Surakhani, Baku.",
      team: "Our team ran an Hour of AI / Hour of Code session for 21 sixth- and seventh-grade students at School No. 101 in Surakhani, Baku.",
      contribution: "I explained the paper exercise, filmed and edited the project video, and created the Kahoot game that closed the session.",
      tools: ["Paper coding exercise", "Kahoot", "Video production"],
      clue: "From the south gate path, head north to Building C’s south entrance.",
      gallery: [],
      video: "https://www.youtube.com/watch?v=VHGVe7tmvZs",
      backupVideo: "https://vimeo.com/1252929899",
      prizeId: "ielts",
      art: "assets/code.jpg",
      caption: "Original illustration of a paper coding activity; a classroom photograph was not included in the supplied assets."
    },
    {
      id: "ev3",
      stop: "Robotics Lab",
      title: "EV3 Robotics",
      theme: "teal",
      category: "ROBOTICS",
      summary: "Our team programmed an EV3 robot to follow a tape track using color and gyro sensors.",
      team: "Our team programmed an EV3 robot to follow a tape track. A color sensor distinguished tape from floor, and a gyro sensor helped the robot recover the line.",
      contribution: "I wrote and tested the initial EV3 program, added the robot’s beep, and filmed and edited footage of the build and test process.",
      tools: ["LEGO Mindstorms EV3", "Color sensor", "Gyro sensor", "TypeScript", "Video production"],
      clue: "From the southwest entrance, follow the main path east toward Building A’s test track.",
      gallery: [],
      video: "https://youtu.be/R9nPVPyVmLs?si=r9k7FWToKORA2_wu",
      backupVideo: "https://vimeo.com/1250790385?activityReferer=1",
      prizeId: "olympiad",
      art: "assets/ev3.jpg",
      caption: "Original EV3 robotics illustration; a robot-track photograph was not included in the supplied assets."
    }
  ]
};
