import Projects from "@/components/home/Projects";

export const metadata = {
  title: "Our Projects",
  description: "Recent waterproofing projects by AK Clear Coating & Construction across Delhi, Gurgaon, Noida, Ghaziabad and Faridabad.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() { return <Projects asPage />; }
