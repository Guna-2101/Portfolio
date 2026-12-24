const repo = 'https://github.com/Guna-2101/Milestone-project/tree/main/';
// Put screenshots in public/screenshots with these file names.
// Add a "live" URL to any project and its Live Demo button appears.
export const projects = [
  { title: 'Income and Expense Tracker', image: '/screenshots/tracker.png',
    text: 'A personal finance management application designed to help users record income, monitor expenses and manage financial transactions.',
    tech: [], code: repo + 'Income%20and%20expense%20tracker', live: 'https://income-expense-tracker-virid-five.vercel.app' },
  { title: 'ShopEase – E-Commerce Storefront', image: '/screenshots/shopease.png',
    text: 'An online shopping storefront designed to provide users with a convenient product browsing and shopping experience.',
    tech: [], code: repo + 'Ecommerce%20shop', live: 'https://ecommerceshop-xi.vercel.app' },
  { title: 'Task Management System', image: '/screenshots/tasks.png',
    text: 'A task management application designed to help users organize tasks, manage activities and monitor their progress.',
    tech: [], code: repo + 'Task%20Management%20system/Task%20Management%20system', live: '' },
];
export const capstone = {
  title: 'StudyFlow – Smart Study Planner',
  text: 'A full-stack study planning application designed to help students organize study sessions, manage their study activities, track learning progress and improve productivity.',
  tech: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'CSS'],
  features: ['User registration and login', 'Study session management', 'Add, edit and delete study sessions', 'Study progress tracking', 'Dashboard with study statistics', 'Study planning and organization'],
  shots: ['/screenshots/studyflow-1.png', '/screenshots/studyflow-2.png', '/screenshots/studyflow-3.png'],
  code: 'https://github.com/Guna-2101/StudyFlow', live: 'https://studyflow-owvkwh8ci-vgp7.vercel.app/',
};
