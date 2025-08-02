const database = require('../database/connection');
const User = require('../models/User');
const Blog = require('../models/Blog');

const seedData = async () => {
  try {
    console.log('🌱 Starting database seed...');
    
    // Initialize database
    await database.initialize();
    console.log('✅ Database initialized');

    // Create sample users
    console.log('👥 Creating sample users...');
    
    const user1 = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });
    console.log(`✅ Created user: ${user1.name} (${user1.email})`);

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123'
    });
    console.log(`✅ Created user: ${user2.name} (${user2.email})`);

    const user3 = await User.create({
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: 'password123'
    });
    console.log(`✅ Created user: ${user3.name} (${user3.email})`);

    // Create sample blog posts
    console.log('📝 Creating sample blog posts...');

    // Published blogs
    const blog1 = await Blog.create({
      title: 'Getting Started with React',
      content: `React is a powerful JavaScript library for building user interfaces. In this post, we'll explore the basics of React and how to get started with your first React application.

React uses a component-based architecture, which makes it easy to build complex UIs by breaking them down into smaller, reusable pieces. Each component manages its own state and can be composed to create more complex interfaces.

One of the key features of React is the Virtual DOM, which provides a way to efficiently update the UI by minimizing direct manipulations of the actual DOM. This results in better performance and a smoother user experience.

To get started with React, you'll need Node.js installed on your machine. Then you can use Create React App to quickly set up a new React project with all the necessary build tools and configurations.

Here's a simple example of a React component:

function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

This component takes a 'name' prop and renders a greeting message. You can use this component anywhere in your application by writing <Welcome name="World" />.

React also provides hooks, which allow you to use state and other React features in functional components. The useState hook is one of the most commonly used hooks for managing component state.

Whether you're building a simple blog or a complex web application, React provides the tools and flexibility you need to create amazing user experiences.`,
      tags: 'react, javascript, frontend, web development',
      status: 'published',
      author_id: user1.id
    });
    console.log(`✅ Created blog: ${blog1.title}`);

    const blog2 = await Blog.create({
      title: 'The Future of Web Development',
      content: `Web development is constantly evolving, with new technologies and frameworks emerging regularly. In this post, we'll explore some of the trends that are shaping the future of web development.

One of the biggest trends is the move towards full-stack JavaScript development. With Node.js on the backend and frameworks like React, Vue, or Angular on the frontend, developers can use JavaScript throughout the entire stack.

Another significant trend is the rise of JAMstack (JavaScript, APIs, and Markup) architecture. This approach focuses on pre-building markup, enhancing with JavaScript, and powering dynamic functionality via APIs. This results in faster, more secure, and more scalable websites.

Progressive Web Apps (PWAs) are becoming increasingly popular as they combine the best of web and mobile apps. PWAs provide native app-like experiences in the browser, including offline functionality, push notifications, and home screen installation.

Serverless architecture is also gaining traction, allowing developers to build and run applications without managing servers. This approach can reduce costs and complexity while improving scalability.

Machine learning and AI are starting to make their way into web development, with tools for automated testing, code generation, and performance optimization.

The focus on performance and user experience continues to grow, with Core Web Vitals becoming important ranking factors for search engines. Developers are paying more attention to metrics like loading speed, interactivity, and visual stability.

As we look to the future, web development will continue to evolve, bringing new opportunities and challenges for developers worldwide.`,
      tags: 'web development, future, technology, trends',
      status: 'published',
      author_id: user2.id
    });
    console.log(`✅ Created blog: ${blog2.title}`);

    const blog3 = await Blog.create({
      title: 'Building Secure Web Applications',
      content: `Security is a critical aspect of web development that should never be overlooked. In this comprehensive guide, we'll explore the essential security practices every web developer should implement.

Authentication and authorization are fundamental security concepts. Always use strong password policies, implement proper session management, and consider multi-factor authentication for sensitive applications. Never store passwords in plain text – always use proper hashing algorithms like bcrypt.

Input validation is crucial for preventing common attacks like SQL injection and cross-site scripting (XSS). Always validate and sanitize user input on both the client and server sides. Use parameterized queries for database operations and escape output when rendering user-generated content.

HTTPS is no longer optional – it's a requirement. Ensure all data transmission between the client and server is encrypted using TLS. This protects sensitive information from being intercepted by malicious actors.

Cross-Site Request Forgery (CSRF) protection should be implemented for any application that performs state-changing operations. Use CSRF tokens to ensure that requests are legitimate and originate from your application.

Keep your dependencies up to date. Regularly audit your packages for known vulnerabilities and update them promptly. Tools like npm audit can help identify security issues in your dependencies.

Implement proper error handling that doesn't expose sensitive information. Generic error messages for users, detailed logs for developers – this approach helps maintain security while providing useful debugging information.

Regular security audits and penetration testing can help identify vulnerabilities before they're exploited. Consider using automated security scanning tools as part of your CI/CD pipeline.

Remember, security is not a one-time implementation but an ongoing process that requires constant attention and updates.`,
      tags: 'security, web development, authentication, best practices',
      status: 'published',
      author_id: user3.id
    });
    console.log(`✅ Created blog: ${blog3.title}`);

    // Draft blogs
    const draftBlog1 = await Blog.create({
      title: 'Advanced React Patterns (Draft)',
      content: `This is a draft post about advanced React patterns including render props, higher-order components, and custom hooks. 

This content is still being written and will cover:
- Compound Components
- Render Props Pattern
- Higher-Order Components (HOCs)
- Custom Hooks
- Context API patterns
- State management patterns

More content to be added...`,
      tags: 'react, advanced, patterns, hooks',
      status: 'draft',
      author_id: user1.id
    });
    console.log(`✅ Created draft blog: ${draftBlog1.title}`);

    const draftBlog2 = await Blog.create({
      title: 'My Coding Journey (Draft)',
      content: `This will be a personal post about my journey learning to code. Currently working on the content...

Topics to cover:
- How I got started
- Challenges I faced
- Resources that helped me
- Advice for beginners

This is still a work in progress.`,
      tags: 'personal, coding, journey, beginner',
      status: 'draft',
      author_id: user2.id
    });
    console.log(`✅ Created draft blog: ${draftBlog2.title}`);

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`👥 Users created: 3`);
    console.log(`📝 Published blogs: 3`);
    console.log(`📄 Draft blogs: 2`);
    console.log('\n🔐 Login credentials:');
    console.log('john@example.com / password123');
    console.log('jane@example.com / password123');
    console.log('alice@example.com / password123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await database.close();
    process.exit(0);
  }
};

// Run the seed script
seedData();