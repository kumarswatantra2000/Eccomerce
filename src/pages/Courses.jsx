import { Link } from "react-router";

const courses = [
  {
    id: 1,
    courseName: "MERN STACK + GEN AI",
    imageUrl: "https://admin.ducatindia.com/course/1739790191984mern-removebg-preview%20(1).png",
    price: 24999,
    duration: "6 Months",
    level: "Advanced",
    description: "Master full-stack development with MERN technologies and integrate Generative AI for real-world projects."
  },
  {
    id: 2,
    courseName: "CYBER SECURITY + GEN AI",
    imageUrl: "https://admin.ducatindia.com/course/1707561125125Cyber%20Security.png",
    price: 22999,
    duration: "5 Months",
    level: "Intermediate",
    description: "Learn ethical hacking, network security, and cyber defense while leveraging AI-powered threat detection."
  },
  {
    id: 3,
    courseName: "JAVA EXPERT",
    imageUrl: "https://admin.ducatindia.com/course/1709033901773Java.png",
    price: 19999,
    duration: "4 Months",
    level: "Advanced",
    description: "Comprehensive training in Core Java, advanced OOP, collections, multithreading, and frameworks."
  },
  {
    id: 4,
    courseName: "ADVANCE DIGITAL MARKETING",
    imageUrl: "https://admin.ducatindia.com/course/1721644964282Digital%20Marketing.png",
    price: 14999,
    duration: "3 Months",
    level: "Beginner to Advanced",
    description: "Boost your digital marketing career with SEO, SEM, PPC, social media, and AI-driven marketing strategies."
  },
  {
    id: 5,
    courseName: "UI & UX",
    imageUrl: "https://admin.ducatindia.com/course/1751706954203ChatGPT%20Image%20Jul%201%2C%202025%2C%2012_30_47%20PM.png",
    price: 15999,
    duration: "3 Months",
    level: "Beginner",
    description: "Design impactful user interfaces and experiences with Figma, Adobe XD, and usability principles."
  },
  {
    id: 6,
    courseName: ".NET",
    imageUrl: "https://admin.ducatindia.com/course/1718714811576dot-net-png.png",
    price: 18999,
    duration: "4 Months",
    level: "Intermediate",
    description: "Learn C#, ASP.NET Core, MVC, Web APIs, and build enterprise-level applications."
  },
  {
    id: 7,
    courseName: "JAVA FULL STACK DEVELOPER + GEN AI",
    imageUrl: "https://admin.ducatindia.com/course/1709033964060Java.png",
    price: 26999,
    duration: "6 Months",
    level: "Advanced",
    description: "End-to-end Java development with Spring Boot, Hibernate, React/Angular, and AI integration."
  },
  {
    id: 8,
    courseName: "DATA SCIENCE PROFESSIONAL TRAINING",
    imageUrl: "https://admin.ducatindia.com/course/1707559465273Data%20Science%20Training%20in%20Delhi.png",
    price: 29999,
    duration: "7 Months",
    level: "Advanced",
    description: "Hands-on training in data preprocessing, machine learning, AI, and visualization techniques."
  },
  {
    id: 9,
    courseName: "PYTHON TRAINING COURSE",
    imageUrl: "https://admin.ducatindia.com/course/1710312728346Python.png",
    price: 13999,
    duration: "3 Months",
    level: "Beginner",
    description: "Start your coding journey with Python covering basics to advanced OOP, libraries, and projects."
  },
  {
    id: 10,
    courseName: "BUSINESS ANALYTICS",
    imageUrl: "https://admin.ducatindia.com/course/1709621420973Business%20Analytics.png",
    price: 18999,
    duration: "4 Months",
    level: "Intermediate",
    description: "Analyze business data, create insights, and make data-driven decisions with Excel, SQL, and AI tools."
  },
  {
    id: 11,
    courseName: "AWS PROFESSIONAL TRAINING",
    imageUrl: "https://admin.ducatindia.com/course/1729665262800aws.png",
    price: 21999,
    duration: "3 Months",
    level: "Intermediate",
    description: "Get cloud-ready with AWS fundamentals, services, DevOps integration, and certification preparation."
  },
  {
    id: 12,
    courseName: "SOFTWARE TESTING COURSE",
    imageUrl: "https://admin.ducatindia.com/course/1729665153790software%20Testing.png",
    price: 14999,
    duration: "3 Months",
    level: "Beginner to Intermediate",
    description: "Manual and automated testing with Selenium, JUnit, and CI/CD practices for software quality assurance."
  },
  {
    id: 13,
    courseName: "DATA ANALYTICS USING PYTHON",
    imageUrl: "https://admin.ducatindia.com/course/1707559446250Data%20Analytics%20Using%20Python.png",
    price: 20999,
    duration: "4 Months",
    level: "Intermediate",
    description: "Learn Python for analytics, including Pandas, NumPy, data visualization, and statistical analysis."
  },
  {
    id: 14,
    courseName: "GENERATIVE AI",
    imageUrl: "https://admin.ducatindia.com/course/17337437858871712321102440Generative%20Ai(1).png",
    price: 25999,
    duration: "5 Months",
    level: "Advanced",
    description: "Build and deploy AI models, fine-tune LLMs, and create real-world generative AI applications."
  },
  {
    id: 15,
    courseName: "POWER BI",
    imageUrl: "https://admin.ducatindia.com/course/1709096257414Power%20BI.png",
    price: 16999,
    duration: "3 Months",
    level: "Beginner to Intermediate",
    description: "Learn data visualization and BI dashboards with Microsoft Power BI for business insights."
  },
  {
    id: 16,
    courseName: "AUTOCAD",
    imageUrl: "https://admin.ducatindia.com/course/1709383439715AutoCAD.png",
    price: 12999,
    duration: "2 Months",
    level: "Beginner",
    description: "Master AutoCAD for 2D & 3D design, drafting, and engineering drawings with hands-on projects."
  }
];

const Courses = () => {
  return (
    <div className="mx-52">
      <span className="border-b-2 border-b-orange-400">Explore Top Programs</span>

      <div className="grid grid-cols-4 gap-6 py-6">
        {
          courses.map((c, i) => <Course course={c} key={i} />)
        }
      </div>
    </div>
  )
}

export default Courses;

const Course = ({ course }) => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-100">
      <a href="#">
        <img className="rounded-t-lg h-52 w-full" src={course.imageUrl} alt="" />
      </a>
      <div className="p-5">
        <a href="#">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
            Noteworthy technology acquisitions 2021
          </h5>
        </a>
        <p className="mb-3 font-normal text-gray-700 ">
          Here are the biggest enterprise technology acquisitions of 2021 so far, in
          reverse chronological order.
        </p>
        <Link
          to={`/course/${course.id}`}
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Know more
          <svg
            className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </Link>
      </div>
    </div>

  )
}