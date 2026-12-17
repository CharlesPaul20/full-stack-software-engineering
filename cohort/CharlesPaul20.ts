// Week 0: Join the PLP cohort
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Charles Paul",
  location: "Nairobi, Kenya",
  goals: [
    "Learn TypeScript and JavaScript",
    "Become a full-stack software engineer",
    "Build real-world web applications"
  ],
  githubUrl: "https://github.com/CharlesPaul20"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
