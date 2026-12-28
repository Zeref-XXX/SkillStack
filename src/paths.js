import { problems as dsaProblems, stages as dsaStages, videoSearch } from './data.js';

const webTopics = [
  ['Internet & HTTP', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics', ['Explain how DNS and the web work', 'Inspect an HTTP request in browser developer tools', 'Compare HTTP methods and status codes']],
  ['HTML', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content', ['Build a semantic personal profile page', 'Create an accessible form with validation', 'Structure a multi-page website with navigation']],
  ['CSS', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics', ['Style a responsive profile card', 'Build a layout with Flexbox and Grid', 'Create responsive styles for mobile and desktop']],
  ['JavaScript Fundamentals', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting', ['Practice variables, functions and arrays', 'Manipulate the DOM with events', 'Build a form with client-side validation']],
  ['Git & GitHub', 'https://docs.github.com/en/get-started/start-your-journey', ['Initialize a repository and make commits', 'Create a branch and merge a change', 'Open and review a pull request']],
  ['Accessibility', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility', ['Navigate your page using only a keyboard', 'Add accessible labels and meaningful headings', 'Audit and fix contrast and accessibility issues']],
  ['Async & APIs', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS', ['Use promises and async/await', 'Fetch and display data from a public API', 'Handle loading, empty and error states']],
  ['TypeScript', 'https://www.typescriptlang.org/docs/handbook/intro.html', ['Add types to functions and objects', 'Model a response using interfaces and unions', 'Convert a small JavaScript project to TypeScript']],
  ['React', 'https://react.dev/learn', ['Build reusable components with props', 'Create a stateful interactive application', 'Fetch API data and manage loading and errors']],
  ['Routing & State', 'https://react.dev/learn/managing-state', ['Design state ownership for an application', 'Build navigation between application views', 'Persist user preferences across reloads']],
  ['Node.js', 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs', ['Run a simple Node.js program', 'Build a JSON HTTP endpoint', 'Organize server code into modules']],
  ['Databases & SQL', 'https://www.postgresql.org/docs/current/tutorial.html', ['Design tables and relationships', 'Write SQL queries with joins', 'Add constraints and indexes to a schema']],
  ['Backend APIs', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps', ['Design a REST API for a small app', 'Validate input and return clear error responses', 'Implement CRUD operations backed by a database']],
  ['Authentication & Security', 'https://developer.mozilla.org/en-US/docs/Web/Security', ['Explain sessions, cookies and authentication', 'Implement sign-in with an established provider', 'Review authorization and common web security risks']],
  ['Testing', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing', ['Write a unit test for a utility function', 'Test a component interaction', 'Add an end-to-end test for a key user flow']],
  ['Performance & Deployment', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance', ['Measure and improve page performance', 'Deploy a frontend application', 'Configure production environment variables safely']],
  ['Full-stack Project', 'https://developer.mozilla.org/en-US/docs/Learn_web_development', ['Plan and build a full-stack application', 'Add authentication, tests and error handling', 'Deploy and document your finished project']]
];

const frontendPractice = [
  ['contact-form', 'Build a contact form', 'HTML', 'Easy', 'https://www.greatfrontend.com/questions/user-interface/contact-form', 'GreatFrontEnd · Free + paid'],
  ['holy-grail', 'Build a three-column page layout', 'CSS', 'Medium', 'https://www.greatfrontend.com/questions/user-interface/holy-grail', 'GreatFrontEnd · Free + paid'],
  ['counter', 'Implement a counter closure', 'JavaScript Fundamentals', 'Easy', 'https://leetcode.com/problems/counter/', 'LeetCode'],
  ['array-map', 'Transform an array with a callback', 'JavaScript Fundamentals', 'Easy', 'https://leetcode.com/problems/apply-transform-over-each-element-in-array/', 'LeetCode'],
  ['array-filter', 'Filter an array with a callback', 'JavaScript Fundamentals', 'Easy', 'https://leetcode.com/problems/filter-elements-from-array/', 'LeetCode'],
  ['array-reduce', 'Implement an array reduction', 'JavaScript Fundamentals', 'Easy', 'https://leetcode.com/problems/array-reduce-transformation/', 'LeetCode'],
  ['function-composition', 'Compose a sequence of functions', 'JavaScript Fundamentals', 'Medium', 'https://leetcode.com/problems/function-composition/', 'LeetCode'],
  ['debounce', 'Implement debounce for repeated calls', 'Async & APIs', 'Medium', 'https://leetcode.com/problems/debounce/', 'LeetCode'],
  ['promise-timeout', 'Apply a time limit to a promise', 'Async & APIs', 'Medium', 'https://leetcode.com/problems/promise-time-limit/', 'LeetCode'],
  ['api-search', 'Build a debounced API search with cancellation and stale-response handling', 'Async & APIs', 'Hard', 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController', 'MDN · Self-guided'],
  ['accordion', 'Build an interactive accordion', 'React', 'Easy', 'https://www.greatfrontend.com/questions/user-interface/accordion', 'GreatFrontEnd · Free + paid'],
  ['todo-list', 'Build a todo list', 'React', 'Easy', 'https://www.greatfrontend.com/questions/user-interface/todo-list', 'GreatFrontEnd · Free + paid'],
  ['tabs', 'Build independently controlled tabs', 'React', 'Medium', 'https://www.greatfrontend.com/questions/user-interface/tabs', 'GreatFrontEnd · Free + paid'],
  ['traffic-light', 'Build a timed traffic light', 'React', 'Medium', 'https://www.greatfrontend.com/questions/user-interface/traffic-light', 'GreatFrontEnd · Free + paid'],
  ['star-rating', 'Build an interactive star rating', 'React', 'Medium', 'https://www.greatfrontend.com/questions/user-interface/star-rating', 'GreatFrontEnd · Free + paid'],
  ['carousel', 'Build an image carousel with navigation', 'React', 'Medium', 'https://www.greatfrontend.com/questions/user-interface/image-carousel', 'GreatFrontEnd · Free + paid'],
  ['tic-tac-toe', 'Build tic-tac-toe with reset and winner detection', 'React', 'Medium', 'https://www.greatfrontend.com/questions/user-interface/tic-tac-toe', 'GreatFrontEnd · Free + paid'],
  ['data-table', 'Build a paginated data table', 'React', 'Medium', 'https://www.greatfrontend.com/questions/user-interface/data-table', 'GreatFrontEnd · Free + paid'],
  ['transfer-list', 'Build a keyboard-accessible transfer list', 'React', 'Hard', 'https://www.greatfrontend.com/questions/user-interface/transfer-list', 'GreatFrontEnd · Free + paid'],
  ['react-directory', 'Build a searchable directory with loading and error states', 'React', 'Hard', 'https://react.dev/learn', 'React · Self-guided'],
  ['react-dashboard', 'Build a dashboard with filters, pagination and URL-synced state', 'Routing & State', 'Hard', 'https://react.dev/learn/managing-state', 'React · Self-guided'],
  ['accessible-dialog', 'Build a dialog with focus management and keyboard controls', 'Accessibility', 'Hard', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog', 'MDN · Self-guided'],
  ['ui-tests', 'Test an async search flow, errors and keyboard interactions', 'Testing', 'Hard', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing', 'MDN · Self-guided']
].map(([slug, title, topic, difficulty, url, source]) => ({
  id: `web:frontend-practice:${slug}`, title, topic, difficulty, url, source, platform: 'docs'
}));

const devopsTopics = [
  ['Linux Fundamentals', 'https://ubuntu.com/tutorials/command-line-for-beginners', ['Navigate files and directories in a terminal', 'Manage files, permissions and processes', 'Inspect logs and troubleshoot a service']],
  ['Networking', 'https://www.cloudflare.com/learning/network-layer/what-is-a-computer-network/', ['Explain IP addresses, DNS and ports', 'Inspect DNS and HTTP connectivity', 'Explain TLS, proxies and load balancers']],
  ['Shell Scripting', 'https://www.gnu.org/software/bash/manual/bash.html', ['Write a script using variables and arguments', 'Automate a task with conditionals and loops', 'Handle failures and exit codes in a script']],
  ['Git & Collaboration', 'https://docs.github.com/en/get-started/start-your-journey', ['Create a repository and commit changes', 'Use branches and resolve a merge conflict', 'Review changes in a pull request']],
  ['Cloud Fundamentals', 'https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/', ['Explain regions, virtual machines and storage', 'Compare IaaS, PaaS and SaaS', 'Review cloud pricing and budget alerts']],
  ['Containers', 'https://docs.docker.com/get-started/', ['Run and inspect a container', 'Build an image for a sample application', 'Use volumes and a multi-container setup']],
  ['CI/CD', 'https://docs.github.com/en/actions/get-started/understand-github-actions', ['Create a workflow that runs tests', 'Build and publish a container image in CI', 'Add a deployment pipeline with approvals']],
  ['Infrastructure as Code', 'https://developer.hashicorp.com/terraform/tutorials/aws-get-started', ['Explain declarative infrastructure', 'Create a Terraform configuration and review a plan', 'Manage state safely and clean up resources']],
  ['Configuration Management', 'https://docs.ansible.com/projects/ansible/latest/getting_started/index.html', ['Explain idempotent configuration', 'Write an Ansible inventory and playbook', 'Automate configuration of a test machine']],
  ['Kubernetes', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', ['Explain pods, deployments and services', 'Deploy a sample application to a local cluster', 'Configure health checks and scale a deployment']],
  ['Observability', 'https://opentelemetry.io/docs/concepts/observability-primer/', ['Distinguish logs, metrics and traces', 'Create a basic dashboard and alert', 'Investigate a simulated service failure']],
  ['Security & Secrets', 'https://docs.github.com/en/code-security/getting-started', ['Apply least privilege to a test project', 'Move secrets out of code into a secret store', 'Add dependency and image scanning to CI']],
  ['Reliability & Operations', 'https://sre.google/sre-book/table-of-contents/', ['Define an SLI, SLO and error budget', 'Write an incident response runbook', 'Practice rollback and recovery for a deployment']],
  ['DevOps Project', 'https://docs.docker.com/get-started/', ['Containerize and test an application', 'Provision infrastructure and deploy with CI/CD', 'Add monitoring, documentation and a rollback plan']]
];

const designTopics = [
  ['Requirements & Estimation', 'https://github.com/donnemartin/system-design-primer#system-design-topics-start-here', ['Separate functional and non-functional requirements', 'Estimate traffic, storage and bandwidth for a URL shortener', 'Write an interview plan with constraints and explicit trade-offs']],
  ['Networking & API Design', 'https://www.cloudflare.com/learning/', ['Explain DNS, HTTP, TLS and request lifecycles', 'Design a versioned API with pagination and idempotency', 'Compare REST, gRPC and WebSockets for a chat application']],
  ['Data Modeling & Indexes', 'https://www.postgresql.org/docs/current/indexes.html', ['Model users, posts and comments with relationships', 'Choose indexes for common feed queries', 'Compare relational and document storage for changing access patterns']],
  ['Load Balancing', 'https://github.com/donnemartin/system-design-primer#load-balancer', ['Explain horizontal and vertical scaling', 'Compare layer 4 and layer 7 load balancing', 'Design health checks and routing for a multi-instance service']],
  ['Caching & CDNs', 'https://redis.io/docs/latest/develop/use/', ['Explain cache hits, misses and TTLs', 'Compare cache-aside and write-through patterns', 'Handle stale data, cache stampedes and hot keys']],
  ['Replication & Consistency', 'https://github.com/donnemartin/system-design-primer#consistency-patterns', ['Explain replication and leader-follower databases', 'Compare strong and eventual consistency using user-visible examples', 'Discuss CAP trade-offs during a network partition']],
  ['Partitioning & Sharding', 'https://github.com/donnemartin/system-design-primer#sharding', ['Explain partition keys and shard routing', 'Choose a shard key for a multi-tenant application', 'Plan resharding and handle skewed traffic without losing availability']],
  ['Queues & Event-driven Systems', 'https://kafka.apache.org/documentation/', ['Explain producers, consumers and message queues', 'Design retries, dead-letter queues and idempotent consumers', 'Compare delivery guarantees and ordering requirements']],
  ['Rate Limiting', 'https://redis.io/learn/howtos/ratelimiting', ['Explain why services need rate limits', 'Compare token bucket and sliding window algorithms', 'Design a distributed rate limiter with fairness and failure behavior']],
  ['Storage & Search', 'https://github.com/donnemartin/system-design-primer#storage', ['Compare object storage, block storage and databases', 'Design an upload flow using object storage and metadata', 'Explain search indexes, ranking and freshness trade-offs']],
  ['Reliability & Observability', 'https://sre.google/sre-book/table-of-contents/', ['Define availability, latency percentiles and an SLO', 'Design timeouts, retries, backoff and circuit breakers', 'Plan failover, disaster recovery and an incident investigation']],
  ['Design a URL Shortener', 'https://github.com/donnemartin/system-design-primer#design-pastebincom-or-bitlycom', ['Define URL shortener APIs and a data model', 'Estimate scale and choose an ID generation approach', 'Address hot links, caching, expiration and abuse']],
  ['Design Chat & Notifications', 'https://github.com/donnemartin/system-design-primer#system-design-interview-questions-with-solutions', ['Define chat requirements and message storage', 'Design online delivery, offline sync and push notifications', 'Discuss ordering, duplicate delivery and multi-device consistency']],
  ['Design a News Feed', 'https://github.com/donnemartin/system-design-primer#design-the-twitter-timeline-and-search', ['Define feed APIs and key access patterns', 'Compare fan-out-on-write and fan-out-on-read', 'Handle celebrity users, ranking, pagination and freshness']],
  ['Frontend System Design', 'https://www.greatfrontend.com/front-end-system-design', ['Break down a large UI into components and data flows', 'Design client state, API contracts and caching for an autocomplete', 'Review accessibility, performance and failure states for a large frontend']]
];

function makePath(id, name, topics, split, educators, resources) {
  const sourceNames = {
    'developer.mozilla.org': 'MDN', 'docs.github.com': 'GitHub', 'typescriptlang.org': 'TypeScript',
    'react.dev': 'React', 'nodejs.org': 'Node.js', 'postgresql.org': 'PostgreSQL',
    'ubuntu.com': 'Ubuntu', 'cloudflare.com': 'Cloudflare', 'gnu.org': 'GNU',
    'learn.microsoft.com': 'Microsoft', 'docs.docker.com': 'Docker', 'developer.hashicorp.com': 'HashiCorp',
    'docs.ansible.com': 'Ansible', 'kubernetes.io': 'Kubernetes', 'opentelemetry.io': 'OpenTelemetry',
    'sre.google': 'Google SRE', 'github.com': 'GitHub', 'redis.io': 'Redis',
    'kafka.apache.org': 'Apache Kafka', 'greatfrontend.com': 'GreatFrontEnd'
  };
  const stages = [
    { id: 'foundations', name: 'Foundations', subtitle: 'Build your base', description: 'Learn the essentials and practice the fundamentals.', color: 'purple', icon: '✳', topics: topics.slice(0, split[0]).map(([topic]) => topic) },
    { id: 'intermediate', name: 'Core skills', subtitle: 'Build your skills', description: 'Connect the tools and concepts through practical work.', color: 'peach', icon: '⌁', topics: topics.slice(split[0], split[1]).map(([topic]) => topic) },
    { id: 'advanced', name: 'Going further', subtitle: 'Put it together', description: 'Apply your knowledge to production-minded projects.', color: 'green', icon: '◈', topics: topics.slice(split[1]).map(([topic]) => topic) }
  ];
  const problems = topics.flatMap(([topic, url, tasks]) => tasks.map((title, index) => ({
    id: `${id}:${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}:${index + 1}`,
    title, topic, url, difficulty: ['Easy', 'Medium', 'Hard'][index],
    platform: 'docs', source: sourceNames[new URL(url).hostname.replace(/^www\./, '')] || new URL(url).hostname
  })));
  return { id, name, stages, problems, educators, resources };
}

export const paths = {
  dsa: {
    id: 'dsa', name: 'DSA', stages: dsaStages, problems: dsaProblems,
    educators: ['Striver', 'Rohit Negi', 'Abdul Bari', 'NeetCode'],
    resources: [
      ['Coder Army', 'Rohit Negi / Coder Army channel for programming and DSA learning.', 'Coder Army · YouTube', 'https://www.youtube.com/@CoderArmy9'],
      ['Dev. Shivansh Vasu', 'Programming, DSA and software-engineering preparation.', 'Shivansh Vasu · YouTube', 'https://www.youtube.com/@shivanshvasu'],
      ['DSA fundamentals', 'Learn concepts and revisit the basics.', 'GeeksforGeeks', 'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/'],
      ['Visual roadmap', 'Explore patterns and how they connect.', 'NeetCode', 'https://neetcode.io/roadmap'],
      ['More practice', 'Find more challenges when you are ready.', 'LeetCode', 'https://leetcode.com/problemset/']
    ]
  },
  web: makePath('web', 'Web Development', webTopics, [6, 12], ['freeCodeCamp', 'Traversy Media', 'The Net Ninja', 'CodeWithHarry'], [
    ['Frontend interview practice', 'JavaScript, UI and React practice. Some questions and solutions require a paid plan.', 'GreatFrontEnd · Free + paid', 'https://www.greatfrontend.com/questions'],
    ['30 Days of JavaScript', 'A hands-on JavaScript problem set covering functions, arrays and async code.', 'LeetCode · Study plan', 'https://leetcode.com/studyplan/30-days-of-javascript/'],
    ['Namaste React', 'Akshay Saini’s project-based React course. Paid course; free alternatives are listed here too.', 'NamasteDev · Paid', 'https://namastedev.com/learn/namaste-react'],
    ['Namaste React playlist', 'Public videos from Akshay Saini; course content may require enrollment.', 'Namaste React · YouTube', 'https://www.youtube.com/playlist?list=PLlasXeu85E9dg5N37gDfclwzTqtoW7h5j'],
    ['Frontend system design', 'Architecture and interview preparation; some material may require a subscription.', 'GreatFrontEnd · Free + paid', 'https://www.greatfrontend.com/front-end-system-design'],
    ['Web development guides', 'Learn the web from the ground up.', 'MDN', 'https://developer.mozilla.org/en-US/docs/Learn_web_development'],
    ['Hands-on curriculum', 'Practice frontend and backend development.', 'freeCodeCamp', 'https://www.freecodecamp.org/learn/'],
    ['React documentation', 'Learn to build user interfaces.', 'React', 'https://react.dev/learn'],
    ['Project-based curriculum', 'A free curriculum with practical full-stack projects.', 'The Odin Project', 'https://www.theodinproject.com/paths'],
    ['Chai aur Code', 'Hindi coding and web-development lessons.', 'Chai aur Code · YouTube', 'https://www.youtube.com/@chaiaurcode'],
    ['Dev. Shivansh Vasu', 'Full-stack development and software-engineering preparation.', 'Shivansh Vasu · YouTube', 'https://www.youtube.com/@shivanshvasu'],
    ['Sriniously', 'Backend engineering explanations to complement the server-side topics.', 'Sriniously · YouTube', 'https://www.youtube.com/@sriniously'],
    ['Coder Army', 'Programming and web-development learning alongside the official documentation.', 'Coder Army · YouTube', 'https://www.youtube.com/@CoderArmy9']
  ]),
  devops: makePath('devops', 'DevOps', devopsTopics, [5, 10], ['Harkirat Singh', 'TechWorld with Nana', 'Abhishek Veeramalla', 'freeCodeCamp'], [
    ['Harkirat public videos', 'Public videos on development, deployments and DevOps. Use topic searches above for focused lessons.', 'Harkirat Singh · YouTube', 'https://www.youtube.com/@harkirat1'],
    ['100xDevs cohorts', 'Optional structured cohorts from Harkirat; paid offerings are not required for this roadmap.', '100xDevs · Paid options', 'https://100xdevs.com/'],
    ['DevOps learning path', 'A broader checklist of tools and operational concepts.', 'roadmap.sh', 'https://roadmap.sh/devops'],
    ['Linux command line', 'Practice working in the terminal.', 'Ubuntu', 'https://ubuntu.com/tutorials/command-line-for-beginners'],
    ['Containers', 'Learn to build and run containers.', 'Docker', 'https://docs.docker.com/get-started/'],
    ['Kubernetes basics', 'Explore container orchestration.', 'Kubernetes', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/']
  ]),
  system: makePath('system', 'System Design', designTopics, [5, 10], ['Gaurav Sen', 'Hussein Nasser', 'ByteByteGo', 'Jordan has no life'], [
    ['System Design Primer', 'Free explanations, trade-offs and example interview designs.', 'GitHub · Free', 'https://github.com/donnemartin/system-design-primer'],
    ['System design articles', 'Visual explanations and architecture articles; some content is paid.', 'ByteByteGo · Free + paid', 'https://blog.bytebytego.com/'],
    ['Site reliability engineering', 'Free books on designing and operating reliable systems.', 'Google SRE · Free', 'https://sre.google/books/'],
    ['Architecture patterns', 'Reference patterns for distributed and cloud applications.', 'Microsoft · Free', 'https://learn.microsoft.com/en-us/azure/architecture/patterns/'],
    ['Backend perspectives', 'Explore backend engineering explanations alongside the architecture roadmap.', 'Sriniously · YouTube', 'https://www.youtube.com/@sriniously'],
    ['Frontend system design', 'Frontend-focused architecture preparation; optional paid material.', 'GreatFrontEnd · Free + paid', 'https://www.greatfrontend.com/front-end-system-design'],
    ['System design roadmap', 'A complementary roadmap for reviewing distributed-system concepts.', 'roadmap.sh', 'https://roadmap.sh/system-design']
  ])
};
paths.web.problems.push(...frontendPractice);

export function topicResources(path, topic) {
  const links = [];
  function channel(name, handle) {
    links.push({ name: `${name} channel search`, url: `https://www.youtube.com/@${handle}/search?query=${encodeURIComponent(topic)}` });
  }
  if (path.id === 'dsa') {
    channel('Coder Army', 'CoderArmy9');
    channel('Shivansh Vasu', 'shivanshvasu');
  }
  if (path.id === 'web') {
    channel('Chai aur Code', 'chaiaurcode');
    channel('Shivansh Vasu', 'shivanshvasu');
    if (['HTML', 'CSS', 'JavaScript Fundamentals', 'React', 'Full-stack Project'].includes(topic)) channel('Coder Army', 'CoderArmy9');
    if (['Async & APIs', 'Node.js', 'Databases & SQL', 'Backend APIs', 'Authentication & Security', 'Performance & Deployment', 'Full-stack Project'].includes(topic)) channel('Sriniously', 'sriniously');
  }
  if (path.id === 'system' && ['Networking & API Design', 'Data Modeling & Indexes', 'Caching & CDNs', 'Queues & Event-driven Systems'].includes(topic)) channel('Sriniously', 'sriniously');
  if (path.id === 'web' && ['HTML', 'CSS', 'JavaScript Fundamentals', 'Async & APIs', 'React', 'Routing & State', 'Accessibility', 'Testing'].includes(topic)) {
    links.push({ name: 'GreatFrontEnd practice (free + paid)', url: 'https://www.greatfrontend.com/questions' });
  }
  if (path.id === 'web' && ['JavaScript Fundamentals', 'Async & APIs'].includes(topic)) {
    links.push({ name: 'LeetCode JavaScript study plan', url: 'https://leetcode.com/studyplan/30-days-of-javascript/' });
  }
  if (path.id === 'web' && ['React', 'Routing & State'].includes(topic)) {
    links.push({ name: 'Namaste React course (paid)', url: 'https://namastedev.com/learn/namaste-react' });
  }
  if (path.id === 'system' && topic === 'Frontend System Design') {
    links.push({ name: 'Free alternative: web.dev', url: 'https://web.dev/learn' });
  }
  return links;
}

export function topicVideo(path, topic, educator) {
  return path.id === 'dsa' ? videoSearch(topic, educator) : `https://www.youtube.com/results?search_query=${encodeURIComponent(`${educator} ${topic} ${path.name} tutorial`)}`;
}
