// data.js - Enhanced project data structure
const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Full Stack",
    year: "2024",
    description: "A fully functional e-commerce website with user authentication, product management, and payment integration.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    features: [
      "User registration & login",
      "Product search & filters",
      "Shopping cart functionality",
      "Secure payment gateway",
      "Order tracking system"
    ],
    challenges: "Integrating payment gateway and implementing real-time inventory management was challenging but helped me understand secure transactions better.",
    githubUrl: "https://github.com/yourusername/ecommerce-app",
    deployUrl: "https://ecommerce-demo.com"
  },
  {
    id: 2,
    title: "Task Management App",
    category: "Frontend",
    year: "2024",
    description: "A beautiful and intuitive task management application to boost productivity.",
    technologies: ["React", "Redux", "Tailwind CSS", "LocalStorage"],
    features: [
      "Create, edit, delete tasks",
      "Drag & drop task ordering",
      "Dark mode support",
      "Task categories & priorities",
      "Data persistence"
    ],
    challenges: "Managing state across the app and implementing drag-and-drop functionality.",
    githubUrl: "https://github.com/yourusername/task-manager",
    deployUrl: null // No live demo yet
  }
  // ... more projects
];

export default projects;