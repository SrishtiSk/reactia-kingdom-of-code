export const learningData = {
  roadmaps: {
    html: {
      name: "HTML Island",
      description: "Master the foundation of web development with HTML",
      color: "#e44d26",
      icon: "🌐",
      villages: [
        {
          id: "html-basics",
          name: "HTML Basics Village",
          description: "Learn the fundamental concepts of HTML",
          status: "unlocked",
          topics: [
            {
              id: "what-is-html",
              title: "What is HTML?",
              description: "Understanding HTML as a markup language",
              theory: "HTML (HyperText Markup Language) is the standard markup language for creating web pages.",
              completed: false
            },
            { 
              id: "html-syntax",
              title: "HTML Syntax & Structure",
              description: "Learn the basic syntax and document structure",
              theory: "HTML documents have a specific structure with DOCTYPE declaration, html element, head section, and body section. The DOCTYPE declaration defines the document type, the html element is the root element, the head contains meta information, and the body contains the visible page content. Elements are defined using opening and closing tags, and can have attributes that provide additional information.",
              completed: false
            },
            {
              id: "html-elements",
              title: "Common HTML Elements",
              description: "Explore essential HTML elements and their uses",
              theory: "Common HTML elements include headings (h1-h6) for titles and section headers, paragraphs (p) for text content, links (a) for navigation, images (img) for graphics, lists (ul for unordered, ol for ordered, li for list items), and div containers for grouping content. Each element serves a specific purpose in structuring web page content.",
              completed: false
            }
          ]
        },
        {
          id: "html-forms",
          name: "Forms & Input Village",
          description: "Master HTML forms and user input elements",
          status: "locked",
          topics: [
            {
              id: "form-basics",
              title: "Form Fundamentals",
              description: "Understanding HTML forms and form elements",
              theory: "HTML forms collect user input using the form element and various input controls. Forms include input types like text fields, email fields, password fields, radio buttons, checkboxes, and submit buttons. The form element wraps all input controls and defines how data should be submitted to a server.",
              completed: false
            },
            {
              id: "input-types",
              title: "Input Types & Attributes",
              description: "Explore different input types and their attributes",
              theory: "HTML5 introduced many specialized input types including email, tel, url, date, color, range, and number. These input types provide built-in validation and better user experience on mobile devices. Attributes like required, placeholder, min, max, and pattern add validation and improve usability.",
              completed: false
            }
          ]
        },
        {
          id: "html-semantic",
          name: "Semantic HTML Village", 
          description: "Learn semantic HTML for better structure and accessibility",
          status: "locked",
          topics: [
            {
              id: "semantic-elements",
              title: "Semantic Elements",
              description: "Understanding semantic HTML5 elements",
              theory: "Semantic HTML5 elements like header, nav, main, article, section, aside, and footer provide meaning to web page structure beyond just presentation. These elements help screen readers, search engines, and other tools understand the content structure and purpose of different page sections.",
              completed: false
            },
            {
              id: "accessibility",
              title: "HTML Accessibility",
              description: "Making HTML accessible to all users",
              theory: "Web accessibility ensures your content is usable by people with disabilities. Use proper heading hierarchy (h1-h6), provide alt text for images, use ARIA labels where needed, ensure keyboard navigation works, and use semantic elements. Good accessibility benefits all users and is required by law in many places.",
              completed: false
            }
          ]
        }
      ]
    },
    css: {
      name: "CSS Island",
      description: "Style your web pages with powerful CSS techniques",
      color: "#1572b6", 
      icon: "🎨",
      villages: [
        {
          id: "css-basics",
          name: "CSS Fundamentals Village",
          description: "Learn the core concepts of CSS styling",
          status: "locked",
          topics: [
            {
              id: "css-syntax",
              title: "CSS Syntax & Selectors",
              description: "Understanding CSS syntax and how to select elements",
              theory: "CSS uses selectors to target HTML elements and apply styles.",
              completed: false
            },
            {
              id: "box-model",
              title: "The CSS Box Model", 
              description: "Understanding how elements are rendered as boxes",
              theory: "Every HTML element is rendered as a rectangular box consisting of four areas: content, padding, border, and margin. The content area contains the element's content, padding creates space around the content, border surrounds the padding, and margin creates space around the border. Understanding the box model is crucial for layout and spacing.",
              completed: false
            },
            {
              id: "colors-typography",
              title: "Colors & Typography",
              description: "Styling text and applying colors",
              theory: "CSS provides multiple ways to specify colors: named colors (red, blue), hexadecimal (#ff0000), RGB (rgb(255,0,0)), and HSL (hsl(0,100%,50%)). Typography properties include font-family for typeface, font-size for size, font-weight for boldness, line-height for spacing, and text-align for alignment.",
              completed: false
            }
          ]
        },
        {
          id: "css-layout",
          name: "CSS Layout Village",
          description: "Master CSS layout techniques",
          status: "locked", 
          topics: [
            {
              id: "flexbox",
              title: "Flexbox Layout",
              description: "Learn flexible box layout for one-dimensional layouts",
              theory: "Flexbox is a one-dimensional layout method that makes it easy to arrange items in rows or columns. Set display: flex on a container to create a flex container. Flex items can grow, shrink, and be aligned using properties like justify-content, align-items, flex-direction, and flex-wrap. Perfect for navigation bars, card layouts, and centering content.",
              completed: false
            },
            {
              id: "grid",
              title: "CSS Grid Layout",
              description: "Master CSS Grid for two-dimensional layouts",
              theory: "CSS Grid is a two-dimensional layout system that allows you to create complex layouts with rows and columns. Define a grid container with display: grid, then use grid-template-rows, grid-template-columns, grid-gap, and grid placement properties. Grid is ideal for page layouts, card grids, and any design requiring precise two-dimensional control.",
              completed: false
            },
            {
              id: "responsive-design", 
              title: "Responsive Design",
              description: "Create layouts that work on all devices",
              theory: "Responsive design ensures your website works well on all devices and screen sizes. Use flexible grids, media queries, and relative units like percentages and em/rem. Media queries apply different styles based on device characteristics like screen width. Mobile-first approach starts with mobile styles and enhances for larger screens.",
              completed: false
            }
          ]
        },
        {
          id: "css-advanced",
          name: "Advanced CSS Village",
          description: "Explore advanced CSS features and techniques",
          status: "locked",
          topics: [
            {
              id: "animations",
              title: "CSS Animations", 
              description: "Create smooth animations and transitions",
              theory: "CSS animations bring life to your designs without JavaScript. Transitions smooth changes between states using the transition property. Keyframe animations use @keyframes to define complex animations with multiple steps. Properties like animation-duration, animation-timing-function, and animation-iteration-count control animation behavior.",
              completed: false
            },
            {
              id: "custom-properties",
              title: "CSS Custom Properties",
              description: "Use CSS variables for maintainable stylesheets", 
              theory: "CSS custom properties (variables) allow you to store values that can be reused throughout your stylesheet. Define variables with -- prefix in a scope (often :root), then use them with var() function. Variables make stylesheets more maintainable, enable theming, and allow dynamic value changes with JavaScript.",
              completed: false
            }
          ]
        }
      ]
    },
    javascript: {
      name: "JavaScript Island",
      description: "Bring interactivity to your web pages with JavaScript",
      color: "#f7df1e",
      icon: "⚡", 
      villages: [
        {
          id: "js-fundamentals",
          name: "JavaScript Fundamentals Village",
          description: "Learn the core concepts of JavaScript programming",
          status: "locked",
          topics: [
            {
              id: "variables-data-types",
              title: "Variables & Data Types",
              description: "Understanding JavaScript variables and data types",
              theory: "JavaScript has variables and different data types.",
              completed: false
            },
            {    
              id: "functions",
              title: "Functions",
              description: "Creating and using functions in JavaScript", 
              theory: "Functions are reusable blocks of code that perform specific tasks. Create functions with function declarations, function expressions, or arrow functions. Functions can accept parameters, return values, and have their own scope. Understanding closures, the 'this' keyword, and function hoisting is important for mastering JavaScript functions.",
              completed: false
            },
            {
              id: "control-flow",
              title: "Control Flow",
              description: "Controlling program execution with conditionals and loops",
              theory: "Control flow structures determine the order of code execution. Conditionals (if/else, switch) execute code based on conditions. Loops (for, while, do-while, for...in, for...of) repeat code blocks. Break and continue statements control loop execution. Understanding truthy/falsy values and short-circuit evaluation is crucial.",
              completed: false
            }
          ]
        },
        {
          id: "dom-manipulation", 
          name: "DOM Manipulation Village",
          description: "Interact with web pages using the DOM",
          status: "locked",
          topics: [
            {
              id: "selecting-elements",
              title: "Selecting DOM Elements",
              description: "Learn how to select and access HTML elements",
              theory: "The Document Object Model (DOM) represents the HTML document as a tree of objects. Select elements using getElementById() for IDs, querySelector() for CSS selectors, getElementsByClassName() for classes, and getElementsByTagName() for tags. Modern approach favors querySelector() and querySelectorAll() for their flexibility and CSS selector support.",
              completed: false
            },
            {
              id: "event-handling",
              title: "Event Handling", 
              description: "Respond to user interactions with events",
              theory: "Events allow JavaScript to respond to user interactions like clicks, form submissions, keyboard input, and mouse movements. Add event listeners with addEventListener() method. Events bubble up through the DOM tree by default. Use preventDefault() to stop default behavior and stopPropagation() to stop event bubbling.",
              completed: false
            },
            {
              id: "dynamic-content",
              title: "Dynamic Content",
              description: "Create and modify content dynamically",
              theory: "JavaScript can dynamically create, modify, and remove HTML elements. Use createElement() to create elements, appendChild() to add them to the DOM, innerHTML to set content, and remove() to delete elements. This enables building interactive web applications that respond to user input without page reloads.",
              completed: false
            }
          ]
        },
        {
          id: "async-javascript",
          name: "Asynchronous JavaScript Village",
          description: "Handle asynchronous operations in JavaScript",
          status: "locked",
          topics: [
            {
              id: "promises",
              title: "Promises",
              description: "Understanding and using JavaScript Promises", 
              theory: "Promises represent the eventual completion (or failure) of an asynchronous operation. A promise is in one of three states: pending, fulfilled, or rejected. Use .then() to handle success, .catch() to handle errors, and .finally() to run code regardless of outcome. Promises solve callback hell by providing a cleaner way to handle async operations.",
              completed: false
            },
            {
              id: "async-await",
              title: "Async/Await",
              description: "Modern asynchronous JavaScript with async/await",
              theory: "Async/await is syntactic sugar over promises that makes asynchronous code look synchronous. Mark functions with 'async' to use 'await' inside them. Await pauses function execution until the promise resolves. Use try/catch blocks to handle errors in async functions. This approach makes async code more readable and easier to debug.",
              completed: false
            },
            {
              id: "fetch-api",
              title: "Fetch API", 
              description: "Making HTTP requests with the Fetch API",
              theory: "The Fetch API provides a modern way to make HTTP requests and handle responses. It returns promises and supports various request methods (GET, POST, PUT, DELETE). The response object provides methods like .json(), .text(), and .blob() to extract data. Fetch is more powerful and flexible than older XMLHttpRequest.",
              completed: false
            }
          ]
        }
      ]
    },
    react: {
      name: "React Island",
      description: "Build modern user interfaces with React",
      color: "#61dafb",
      icon: "⚛️",
      villages: [
        {
          id: "react-basics", 
          name: "React Fundamentals Village",
          description: "Learn the core concepts of React",
          status: "locked",
          topics: [
            {
              id: "components-jsx",
              title: "Components & JSX",
              description: "Understanding React components and JSX syntax",
              theory: "React components are the building blocks of React applications.",
              completed: false
            },
            {
              id: "props",
              title: "Props",
              description: "Passing data between components with props",
              theory: "Props (properties) are how you pass data from parent components to child components in React. Props are read-only and help make components reusable. You can pass any JavaScript value as props including strings, numbers, objects, arrays, and functions. Props enable component composition and data flow in React applications.",
              completed: false
            },
            {
              id: "state-events",
              title: "State & Events", 
              description: "Managing component state and handling events",
              theory: "State allows React components to have dynamic data that can change over time. When state changes, React automatically re-renders the component. Event handlers respond to user interactions like clicks, form inputs, and mouse movements. In functional components, use the useState hook to manage state and create event handler functions.",
              completed: false
            }
          ]
        },
        {
          id: "react-hooks",
          name: "React Hooks Village",
          description: "Master React Hooks for functional components",
          status: "locked",
          topics: [
            {
              id: "usestate-useeffect", 
              title: "useState & useEffect",
              description: "Managing state and side effects with hooks",
              theory: "useState is a hook that lets you add state to functional components. It returns an array with the current state value and a setter function. useEffect lets you perform side effects like data fetching, subscriptions, or DOM manipulation. It runs after render and can be configured to run on specific dependencies or only once.",
              completed: false
            },
            {
              id: "custom-hooks",
              title: "Custom Hooks",
              description: "Creating reusable logic with custom hooks",
              theory: "Custom hooks are JavaScript functions that use other hooks and allow you to extract component logic into reusable functions. They must start with 'use' and can be shared between components. Custom hooks enable code reuse, separation of concerns, and cleaner component code by abstracting complex logic into reusable functions.",
              completed: false
            },
            {
              id: "context-api", 
              title: "Context API",
              description: "Sharing state across components with Context",
              theory: "The Context API provides a way to pass data through the component tree without having to pass props down manually at every level. It's designed to share data that can be considered 'global' for a tree of React components, such as current authenticated user, theme, or preferred language. Use createContext(), Provider, and useContext hook.",
              completed: false
            }
          ]
        },
        {
          id: "react-ecosystem",
          name: "React Ecosystem Village",
          description: "Explore the React ecosystem and tooling",
          status: "locked",
          topics: [
            {
              id: "react-router",
              title: "React Router",
              description: "Navigation and routing in React applications",
              theory: "React Router enables navigation and routing in single-page React applications. It allows you to create different views for different URLs without page reloads. Key components include BrowserRouter for the router, Routes for defining routes, Route for individual routes, and Link/NavLink for navigation. This creates smooth, app-like user experiences.",
              completed: false
            },
            {
              id: "state-management", 
              title: "State Management",
              description: "Managing application state with Redux or Zustand",
              theory: "For complex applications with shared state across many components, dedicated state management libraries help. Redux uses actions, reducers, and a single store to manage state predictably. Zustand provides a simpler alternative with less boilerplate. These tools help manage complex state, enable time-travel debugging, and make state changes predictable.",
              completed: false
            },
            {
              id: "testing",
              title: "Testing React",
              description: "Testing React components and applications",
              theory: "Testing ensures your React components work correctly and don't break when changes are made. React Testing Library focuses on testing behavior rather than implementation details. Jest provides the testing framework and assertion library. Write tests that verify component rendering, user interactions, and state changes to build reliable applications.",
              completed: false
            }
          ]
        }
      ]
    }
  },
  userProfile: {
    name: "Frontend Explorer",
    level: 1,
    totalTopicsCompleted: 0,
    totalTopics: 4,
    currentStreak: 0,
    islandsProgress: {
      html: { completed: 0, total: 1 },
      css: { completed: 0, total: 1 },
      javascript: { completed: 0, total: 1 },
      react: { completed: 0, total: 1 }
    }
  }
};
