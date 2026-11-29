import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Concept from '../models/Concept.js';
import Progress from '../models/Progress.js';

const concepts = [
  {
    title: 'REST API',
    category: 'Backend Development',
    shortDescription:
      'An architectural style for designing networked web services around resources, standard HTTP methods, and stateless communication.',
    whatIsIt: `REST (Representational State Transfer) is an architectural style for building web APIs that expose data and operations as resources identified by URLs. Instead of inventing custom protocol verbs for every action, a REST API uses standard HTTP methods—GET, POST, PUT, PATCH, and DELETE—to interact with those resources.

Each request from a client to a REST API contains all the information the server needs to understand and process it. The server does not store client session state between requests, which makes services easier to scale horizontally across multiple servers or containers.`,
    whyUsed: `REST APIs are used because they provide a predictable, uniform interface between clients (web browsers, mobile apps, other services) and backend servers. Any developer familiar with HTTP can quickly understand how to consume a well-designed REST endpoint without needing specialized client SDKs.

Because REST relies on standard HTTP semantics, it works seamlessly with existing web infrastructure such as CDNs, reverse proxies, load balancers, and browser caching. It also decouples the frontend from the backend so teams can evolve each independently.`,
    howItWorks: `In a RESTful system, nouns in the URL represent resources (for example, /api/concepts or /api/concepts/42), while HTTP methods specify the action: GET retrieves a resource, POST creates a new one, PUT/PATCH updates an existing one, and DELETE removes it.

The server responds with standard HTTP status codes (such as 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found) and typically serializes the resource representation as JSON. Because requests are stateless, authentication tokens (like JWTs) are sent on every protected request via the Authorization header.`,
    implementation: `To implement a REST API in Express.js, group endpoints by resource using express.Router(). Define route handlers for each HTTP method, validate incoming request bodies and parameters, interact with your database layer, and return consistent JSON envelopes with appropriate status codes.

Keep route handlers thin by delegating business logic or error handling to middleware. Use plural nouns for collection endpoints (/api/concepts) and consistent error responses so clients can reliably parse failures.`,
    codeExample: `import express from 'express';

const router = express.Router();
const concepts = [{ id: 1, title: 'REST API', category: 'Backend Development' }];

// GET /api/concepts - List all resources
router.get('/concepts', (req, res) => {
  res.status(200).json({ success: true, data: concepts });
});

// POST /api/concepts - Create a new resource
router.post('/concepts', (req, res) => {
  const { title, category } = req.body;
  if (!title || !category) {
    return res.status(400).json({ success: false, message: 'Title and category are required' });
  }
  const newConcept = { id: concepts.length + 1, title, category };
  concepts.push(newConcept);
  res.status(201).json({ success: true, data: newConcept });
});

export default router;`,
    realWorldApplication: `Public developer APIs such as GitHub's REST API, Stripe's Payments API, and Twilio's Messaging API use REST conventions so millions of developers can integrate with them using standard HTTP clients like curl, fetch, or Axios.

Inside microservices architectures, REST APIs also serve as the communication boundary between independent services—for example, an order service calling an inventory service over HTTP/JSON.`,
    relatedConcepts: ['HTTP', 'Middleware', 'JWT - JSON Web Tokens'],
  },
  {
    title: 'Middleware',
    category: 'Backend Development',
    shortDescription:
      'Functions in a server request-response pipeline that inspect, transform, authenticate, or short-circuit requests before reaching route handlers.',
    whatIsIt: `Middleware is a function that sits between an incoming HTTP request and the final route handler (and optionally the outgoing response). In frameworks like Express.js, a middleware function receives three arguments: req (the request), res (the response), and next (a callback that passes control to the next middleware in the stack).

Rather than repeating cross-cutting logic—such as parsing JSON bodies, logging requests, checking authentication tokens, or handling errors—inside every single route, middleware lets you compose these behaviors cleanly as a sequential pipeline.`,
    whyUsed: `Without middleware, every endpoint would duplicate authentication checks, input sanitization, CORS headers, and error formatting. That duplication creates security gaps when a developer forgets a check on a new route.

Middleware centralizes cross-cutting concerns in one testable place, keeps route handlers focused purely on domain logic, and makes it trivial to apply rules globally, per-router, or per-route.`,
    howItWorks: `When a request arrives, Express executes registered middleware in the exact order they were mounted with app.use() or router.use(). Each middleware can read or mutate req and res (for example, attaching req.user after verifying a JWT).

If a middleware calls next(), execution continues to the next function in the pipeline. If it sends a response (e.g., res.status(401).json(...)) without calling next(), the pipeline stops early. Error-handling middleware takes four parameters (err, req, res, next) and is invoked whenever next(err) is called.`,
    implementation: `Write middleware as focused, single-purpose functions. Always wrap async operations in try/catch and forward unexpected errors to next(err) so the centralized error handler catches them.

Mount global middleware (CORS, JSON body parsing, request logging) at the top of app.js, route-specific middleware (authenticate, requireAdmin) on protected routers, and error-handling middleware as the very last app.use() call.`,
    codeExample: `// Authentication middleware
export const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }

  try {
    const token = authHeader.split(' ')[1];
    req.user = verifyToken(token); // attach decoded user to request
    next(); // pass control to next middleware or route handler
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

// Usage on a protected route
app.get('/api/profile', authenticate, (req, res) => {
  res.json({ success: true, data: req.user });
});`,
    realWorldApplication: `Production Node.js servers rely on middleware chains for rate limiting (express-rate-limit), security headers (helmet), compression (gzip), request ID tracing, and role-based access control.

API gateways like NGINX, Kong, and AWS API Gateway apply the exact same middleware concept at the infrastructure level—terminating TLS, validating JWTs, and throttling traffic before requests ever reach your application servers.`,
    relatedConcepts: ['REST API', 'JWT - JSON Web Tokens', 'HTTP'],
  },
  {
    title: 'HTTP',
    category: 'Networking',
    shortDescription:
      'The foundational application-layer protocol of the web that defines how clients and servers exchange structured request and response messages.',
    whatIsIt: `HTTP (Hypertext Transfer Protocol) is a stateless, text-based (or binary-framed in HTTP/2 and HTTP/3) application-layer protocol used to transfer data across the web. It follows a client-server model where a client—such as a browser or mobile app—opens a connection and sends a request, and a server returns a response.

Every HTTP message consists of a start line (method + target URL + version for requests, or status code + reason for responses), key-value headers carrying metadata, and an optional body containing the payload such as HTML or JSON.`,
    whyUsed: `HTTP provides a universal, platform-independent contract for communication on the internet. Because every browser, operating system, and programming language speaks HTTP, disparate systems can interoperate without custom binary protocols.

Features built directly into HTTP—like content negotiation (Accept / Content-Type), caching directives (Cache-Control, ETag), and compression (Accept-Encoding)—enable the web to scale to billions of devices efficiently.`,
    howItWorks: `In HTTP/1.1, a client typically establishes a TCP connection (and TLS handshake for HTTPS) to the server's port (80 or 443). The client sends a request like "GET /api/concepts HTTP/1.1" with headers such as Host and Authorization.

The server processes the request and replies with a status code grouped by hundred: 2xx indicates success, 3xx redirection, 4xx client error, and 5xx server error. HTTP/2 multiplexes multiple requests over a single TCP connection, while HTTP/3 runs over QUIC (UDP) to eliminate head-of-line blocking.`,
    implementation: `On the client side, you interact with HTTP using browser fetch() or libraries like Axios, setting the method, headers, and JSON body. On the server side, frameworks like Express parse incoming HTTP requests into req and help you construct responses with res.status().json().

Always use appropriate status codes (201 when creating a resource, 400 for validation errors, 401 when unauthenticated, 403 when unauthorized) and set Content-Type and Cache-Control headers deliberately.`,
    codeExample: `// Raw HTTP request message sent over TCP:
// POST /api/auth/login HTTP/1.1
// Host: localhost:5001
// Content-Type: application/json
//
// {"email":"student@study.com","password":"student123"}

// Making the same request in JavaScript with fetch:
const response = await fetch('http://localhost:5001/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'student@study.com',
    password: 'student123',
  }),
});

const result = await response.json();
console.log(response.status, result);`,
    realWorldApplication: `Every time you load a webpage, stream video chunks, submit a form, or call a microservice, HTTP is the transport envelope carrying that interaction.

Reverse proxies (NGINX, Cloudflare) inspect HTTP headers like Host, X-Forwarded-For, and Authorization to route traffic, block malicious requests, and cache static assets close to users.`,
    relatedConcepts: ['REST API', 'TCP', 'DNS'],
  },
  {
    title: 'JWT - JSON Web Tokens',
    category: 'Backend Development',
    shortDescription:
      'A compact, URL-safe, cryptographically signed token format used to securely transmit claims between parties for stateless authentication.',
    whatIsIt: `A JSON Web Token (JWT) is an open standard (RFC 7519) for representing claims securely between two parties as a compact string consisting of three Base64Url-encoded parts separated by dots: header.payload.signature.

The header specifies the signing algorithm (such as HS256) and token type. The payload contains claims—statements about an entity like user ID, role, and expiration time (exp). The signature is computed over the header and payload using a secret key (or private key), allowing the server to verify that the token has not been tampered with.`,
    whyUsed: `Traditional session-based authentication requires the server to store a session ID in memory or a database and look it up on every request. In distributed systems with multiple backend instances, sharing session state adds database load and complexity.

JWTs are self-contained: any server with the signing secret or public key can verify the token's authenticity and read the user's ID and role without querying a session store on every API call.`,
    howItWorks: `When a user logs in with valid credentials, the server creates a JWT containing claims like { id, role }, signs it with JWT_SECRET, and returns it to the client. The client stores the token and sends it on subsequent requests in the Authorization: Bearer <token> header.

On each protected request, authentication middleware splits and verifies the signature using jwt.verify(). If the signature is valid and the token is not expired, the server trusts the payload and attaches req.user. Note that JWTs are signed, not encrypted—anyone can decode the payload, so never store secrets or passwords inside a JWT.`,
    implementation: `Use the jsonwebtoken library in Node.js. Sign tokens on login/register with a strong JWT_SECRET from environment variables and a reasonable expiration (e.g., 7d or 15m).

In your authentication middleware, extract the Bearer token, verify it with jwt.verify(token, process.env.JWT_SECRET), and handle TokenExpiredError or JsonWebTokenError by returning 401 Unauthorized.`,
    codeExample: `import jwt from 'jsonwebtoken';

// Sign a token after verifying user credentials
export function generateToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Verify a token in middleware
export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}`,
    realWorldApplication: `Single-page applications (React, Vue) and mobile apps routinely use JWTs to authenticate against REST APIs without relying on server-side sticky sessions.

Identity providers like Auth0, Firebase Authentication, and AWS Cognito issue signed JWTs (ID tokens and access tokens) so backend microservices can independently verify user identity and permissions.`,
    relatedConcepts: ['Middleware', 'REST API', 'HTTP'],
  },
  {
    title: 'TCP',
    category: 'Networking',
    shortDescription:
      'A reliable, connection-oriented transport-layer protocol that guarantees ordered, error-checked delivery of byte streams between applications.',
    whatIsIt: `TCP (Transmission Control Protocol) is one of the core protocols of the Internet Protocol suite. Operating at the transport layer, it sits between the application layer (HTTP, SSH, SMTP) and the network layer (IP).

Unlike IP, which only makes a best-effort attempt to deliver individual packets, TCP provides applications with the abstraction of a reliable, ordered, bidirectional byte stream—even over an unreliable underlying network where packets can be dropped, duplicated, or arrive out of order.`,
    whyUsed: `Most applications—such as web servers, databases, and file transfers—cannot tolerate missing or scrambled bytes. If a single byte of a JSON payload or database query is lost or reordered, the entire message becomes corrupt.

TCP handles packet loss detection, retransmission, ordering, and congestion control automatically inside the operating system kernel so application developers do not have to reinvent reliability logic.`,
    howItWorks: `Before exchanging data, TCP establishes a connection using a three-way handshake: the client sends a SYN packet, the server replies with SYN-ACK, and the client responds with ACK. This synchronizes initial sequence numbers on both sides.

As data is sent in segments, each byte has a sequence number. The receiver sends back acknowledgments (ACKs) for bytes received. If an ACK doesn't arrive before a timeout, the sender retransmits the segment. TCP also uses sliding windows for flow control (so a fast sender doesn't overwhelm a slow receiver) and congestion control algorithms to avoid saturating the network.`,
    implementation: `Most developers use TCP indirectly through HTTP, WebSockets, or database drivers. However, in Node.js you can create raw TCP servers and clients directly using the built-in node:net module.

When working with long-lived TCP connections (like database connection pools), configure keep-alive packets and connection timeouts so half-open sockets after network drops are cleaned up promptly.`,
    codeExample: `import net from 'node:net';

// Minimal TCP echo server using Node's built-in net module
const server = net.createServer((socket) => {
  console.log('Client connected:', socket.remoteAddress);

  socket.on('data', (chunk) => {
    socket.write(\`Echo: \${chunk.toString()}\`);
  });

  socket.on('end', () => {
    console.log('Client disconnected');
  });
});

server.listen(4000, '127.0.0.1', () => {
  console.log('TCP server listening on port 4000');
});`,
    realWorldApplication: `HTTP/1.1, HTTP/2, TLS, SSH, PostgreSQL, Redis, and MongoDB wire protocols all run over TCP connections because they require guaranteed, in-order delivery of commands and responses.

Understanding TCP's three-way handshake and slow-start behavior is essential when debugging high-latency API calls or tuning connection pooling between backend servers and databases.`,
    relatedConcepts: ['HTTP', 'DNS', 'Process vs Thread'],
  },
  {
    title: 'DNS',
    category: 'Networking',
    shortDescription:
      'The hierarchical, distributed naming system that translates human-readable domain names into IP addresses.',
    whatIsIt: `DNS (Domain Name System) is often described as the phonebook of the internet. It translates human-friendly domain names like api.study.com into machine-routable IP addresses like 93.184.216.34 (IPv4) or 2606:2800:220:1:248:1893:25c8:1946 (IPv6).

DNS is a globally distributed, hierarchical database. Instead of a single central server holding every domain on Earth, authority is delegated from root servers down to Top-Level Domain (TLD) servers (.com, .org) and finally to authoritative nameservers for individual domains.`,
    whyUsed: `Humans remember names far better than numeric IP addresses, and servers frequently change IP addresses when infrastructure scales, migrates, or fails over.

DNS decouples a service's public identity from its underlying server IP. By updating a DNS record, operators can shift traffic to a new cloud region or CDN without requiring users to change bookmarks or update hardcoded addresses.`,
    howItWorks: `When your browser needs the IP for example.com, it checks its local cache and OS resolver. If not cached, it queries a recursive DNS resolver (often run by your ISP, Cloudflare 1.1.1.1, or Google 8.8.8.8).

The recursive resolver walks the hierarchy: it asks a root nameserver for the .com TLD server, asks the .com server for example.com's authoritative nameserver, and finally fetches the A (IPv4), AAAA (IPv6), CNAME (alias), or MX (mail) record. The result is cached according to its TTL (Time To Live) to keep subsequent lookups fast.`,
    implementation: `In Node.js, the built-in node:dns module lets you perform DNS lookups programmatically. When deploying web applications, you configure DNS records at your domain registrar or DNS provider (Cloudflare, Route 53).

Use low TTLs (e.g., 60–300 seconds) before planned migrations so cached records expire quickly, and higher TTLs during normal operation to reduce lookup latency.`,
    codeExample: `import dns from 'node:dns/promises';

async function inspectDomain(domain) {
  const addresses = await dns.resolve4(domain);
  const mxRecords = await dns.resolveMx(domain);

  console.log(\`\${domain} IPv4:\`, addresses);
  console.log(\`\${domain} Mail Servers:\`, mxRecords);
}

inspectDomain('example.com').catch(console.error);`,
    realWorldApplication: `Every web request, email delivery, and API call begins with DNS resolution. Content Delivery Networks (CDNs) use DNS to route users to the geographically closest edge server by returning different IP addresses based on the requester's location.

Cloud platforms also use DNS SRV and CNAME records for service discovery, zero-downtime blue/green deployments, and custom domain verification.`,
    relatedConcepts: ['HTTP', 'TCP'],
  },
  {
    title: 'SQL Indexing',
    category: 'Database',
    shortDescription:
      'Data structures (typically B-trees) maintained by a database to locate rows quickly without scanning an entire table.',
    whatIsIt: `A SQL index is an auxiliary data structure—most commonly a balanced B-tree or B+tree—built on one or more columns of a database table. Just like the index at the back of a textbook lets you jump directly to the page discussing a topic, a database index lets the query engine locate matching rows in logarithmic time.

Without an index, a query filtering on a column (WHERE email = 'a@b.com') forces the database to perform a full table scan, reading every row from disk or memory to check whether it matches.`,
    whyUsed: `As tables grow from thousands to millions of rows, full table scans degrade from milliseconds to seconds or minutes, causing API timeouts and high CPU/disk I/O.

Indexes dramatically speed up SELECT queries, WHERE filters, JOIN conditions, ORDER BY sorting, and UNIQUE constraint enforcement. On a 10-million-row table, a B-tree lookup takes roughly 20–25 comparisons instead of 10 million.`,
    howItWorks: `A B-tree index stores sorted key values from the indexed column(s) alongside pointers (row IDs or primary keys) to the actual table rows. Because the keys are sorted in a shallow tree, the database traverses from root to leaf in O(log n) steps.

For composite indexes (e.g., INDEX(user_id, created_at)), column order matters: the leftmost prefix rule means the index helps queries filtering by user_id alone or (user_id, created_at), but generally not created_at alone. However, indexes are not free—every INSERT, UPDATE, or DELETE must also update the index, and indexes consume disk and memory.`,
    implementation: `Create indexes on columns frequently used in WHERE clauses, JOIN keys, and unique lookups. In SQL, use CREATE INDEX; in Mongoose/MongoDB, use schema.index({ userId: 1, conceptId: 1 }, { unique: true }).

Always verify whether your query actually uses an index by running EXPLAIN or EXPLAIN ANALYZE on slow queries rather than guessing.`,
    codeExample: `-- Create an index on users.email for fast login lookups
CREATE UNIQUE INDEX idx_users_email ON users (email);

-- Composite index for fetching a user's recent progress
CREATE INDEX idx_progress_user_date ON progress (user_id, completed_at DESC);

-- Verify index usage with EXPLAIN
EXPLAIN SELECT id, name FROM users WHERE email = 'student@study.com';`,
    realWorldApplication: `Every high-traffic web application relies on database indexing for sub-10ms login lookups (unique index on email), timeline feeds (composite index on user_id + created_at), and e-commerce product filtering.

In MongoDB (used by this Study app), compound unique indexes on { userId: 1, conceptId: 1 } simultaneously speed up per-user progress queries and prevent duplicate completion records at the database level.`,
    relatedConcepts: ['REST API', 'Process vs Thread'],
  },
  {
    title: 'Promises',
    category: 'JavaScript',
    shortDescription:
      'Objects representing the eventual completion or failure of an asynchronous operation, enabling clean composition without callback nesting.',
    whatIsIt: `A Promise in JavaScript is an object that represents the eventual result of an asynchronous operation—such as a network request, file read, or database query. A Promise is always in one of three states: pending (in progress), fulfilled (completed with a value), or rejected (failed with an error).

Once a Promise settles (becomes fulfilled or rejected), its state is immutable and cannot change again. You attach callbacks via .then() for success, .catch() for errors, and .finally() for cleanup, or await the Promise inside an async function.`,
    whyUsed: `JavaScript executes on a single main thread, so I/O operations cannot block execution while waiting for a server or disk. Before Promises, chaining multiple asynchronous steps required deeply nested callbacks ("callback hell"), making error handling brittle and code hard to read.

Promises standardize asynchronous control flow, propagate errors cleanly down a chain (or through try/catch with async/await), and provide combinators like Promise.all() to run independent operations concurrently.`,
    howItWorks: `When you call an async function or construct new Promise((resolve, reject) => ...), the asynchronous work starts immediately and returns a pending Promise. When the work finishes, calling resolve(value) transitions the Promise to fulfilled; calling reject(err) transitions it to rejected.

Callbacks registered with .then() or resumed after await are scheduled on the JavaScript microtask queue, meaning they run after the current synchronous call stack finishes and before the next macrotask (like setTimeout).`,
    implementation: `Prefer async/await syntax with try/catch for sequential asynchronous steps—it reads like synchronous code while remaining non-blocking. When two or more independent async calls don't depend on each other (like fetching concepts and user progress on a dashboard), run them concurrently with Promise.all() instead of awaiting them one by one.`,
    codeExample: `// Concurrent fetching with Promise.all + async/await
async function loadDashboardData(api) {
  try {
    const [conceptsRes, progressRes] = await Promise.all([
      api.get('/concepts'),
      api.get('/progress/me'),
    ]);

    return {
      concepts: conceptsRes.data.data.concepts,
      progress: progressRes.data.data.progress,
    };
  } catch (error) {
    console.error('Failed to load dashboard:', error.message);
    throw error;
  }
}`,
    realWorldApplication: `Every modern web frontend uses Promises for Axios/fetch API calls, React data loading, and form submissions. On the backend, Mongoose queries, bcrypt password hashing, and file system operations in Node.js all return Promises.

Using Promise.all() on dashboards and API aggregators routinely cuts page load latency in half by executing independent database or HTTP requests in parallel.`,
    relatedConcepts: ['REST API', 'Middleware', 'Process vs Thread'],
  },
  {
    title: 'Process vs Thread',
    category: 'Computer Fundamentals',
    shortDescription:
      'A process is an isolated program instance with its own memory space, while a thread is a lightweight execution unit sharing memory inside a process.',
    whatIsIt: `A process is an independent running instance of a program managed by the operating system. Each process has its own isolated virtual address space (code, heap, stack), file descriptors, and security context. One process cannot directly read or corrupt another process's memory.

A thread is the smallest unit of CPU execution within a process. A single process can contain multiple threads that share the same heap memory and open files, while each thread maintains its own call stack and CPU registers.`,
    whyUsed: `Processes provide fault isolation and security: if one browser tab or microservice process crashes, the OS reclaims its memory without taking down the entire system.

Threads provide low-overhead concurrency and parallelism: because threads share memory, creating a thread and sharing data between threads is much faster than spawning a new process or serializing messages over inter-process communication (IPC).`,
    howItWorks: `The OS kernel schedules threads onto CPU cores using preemptive multitasking. When switching between two threads of the same process, the CPU saves registers and swaps stacks while keeping the same virtual memory page tables.

Switching between two different processes (a full context switch) is more expensive because the OS must also switch memory mappings and flush CPU caches/TLB entries. However, shared memory in multithreaded programs introduces race conditions, requiring synchronization primitives like mutexes, locks, or atomic operations.`,
    implementation: `In Node.js, your JavaScript code runs on a single main event-loop thread, while libuv uses a background thread pool for blocking tasks like file I/O and crypto (including bcrypt). For CPU-heavy work, you can spawn worker_threads (shared-process threads) or child_process / cluster workers (separate processes).

In backend deployments, you typically run multiple Node.js processes (one per CPU core) behind a load balancer for isolation and throughput.`,
    codeExample: `import { Worker, isMainThread, parentPort } from 'node:worker_threads';

if (isMainThread) {
  // Spawn a worker thread inside the same Node.js process
  const worker = new Worker(new URL(import.meta.url));
  worker.on('message', (result) => {
    console.log('Result from worker thread:', result);
  });
} else {
  // CPU-intensive calculation runs off the main event-loop thread
  let sum = 0;
  for (let i = 0; i < 1e7; i++) sum += i;
  parentPort.postMessage(sum);
}`,
    realWorldApplication: `Modern web browsers like Chrome use a multi-process architecture—isolating each tab in its own OS process so a crashed webpage doesn't crash the browser—while using multiple threads inside each process for rendering, networking, and JavaScript execution.

Database engines like PostgreSQL spawn a separate process per connection, whereas MySQL and Go services use lightweight threads or goroutines within a single process.`,
    relatedConcepts: ['Promises', 'TCP'],
  },
  {
    title: 'Git',
    category: 'Computer Fundamentals',
    shortDescription:
      'A distributed version control system that tracks snapshots of source code over time and enables safe parallel collaboration via branches.',
    whatIsIt: `Git is a distributed version control system (DVCS) designed to track changes in source code and coordinate work among multiple developers. Unlike centralized systems where only one server holds the history, every developer's local clone contains the complete repository history, commits, and branches.

Git models project history as a directed acyclic graph (DAG) of immutable snapshots called commits. Each commit records the state of tracked files, author metadata, a commit message, and a cryptographic SHA-1/SHA-256 hash pointing to its parent commit(s).`,
    whyUsed: `Without version control, teams overwrite each other's edits, lose working code, and cannot tell when or why a bug was introduced.

Git lets developers experiment safely on isolated branches, review changes via pull requests before merging, revert faulty releases instantly, and inspect the exact line-by-line history of any file.`,
    howItWorks: `Git organizes changes across three areas: the working directory (files you edit on disk), the staging area / index (changes marked for the next commit with git add), and the local repository (.git directory storing committed snapshots).

A branch in Git is simply a lightweight movable pointer to a specific commit. Creating a branch takes microseconds because it only writes a 40-byte commit hash to a file. Merging combines two branch histories either via a fast-forward (moving the pointer ahead) or a three-way merge commit.`,
    implementation: `Follow a consistent daily workflow: pull latest changes from main, create a descriptive feature branch (git checkout -b feat/concept-search), stage specific changes with git add, write clear commit messages explaining why the change was made, and push to your remote repository.

Keep a .gitignore file at the repository root so dependencies (node_modules/), environment secrets (.env), and build outputs (dist/) are never committed.`,
    codeExample: `# Create a new feature branch from main
git checkout -b feat/add-progress-tracking

# Inspect modified files and stage changes
git status
git add server/src/controllers/progressController.js

# Record a snapshot with a clear message
git commit -m "Add progress completion and ownership checks"

# Push branch to remote origin
git push -u origin feat/add-progress-tracking`,
    realWorldApplication: `Virtually every modern software engineering team uses Git with platforms like GitHub, GitLab, or Bitbucket for code review, CI/CD automation, and release management.

Features like git bisect automate binary search across hundreds of commits to pinpoint the exact commit that introduced a regression.`,
    relatedConcepts: ['REST API', 'Process vs Thread'],
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Promise.all([
      User.deleteMany({}),
      Concept.deleteMany({}),
      Progress.deleteMany({}),
    ]);
    console.log('Cleared existing users, concepts, and progress');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@study.com',
      password: 'admin123',
      role: 'admin',
    });

    const student = await User.create({
      name: 'Test Student',
      email: 'student@study.com',
      password: 'student123',
      role: 'student',
    });
    console.log(`Created users: ${admin.email} (admin), ${student.email} (student)`);

    const createdConcepts = [];
    for (const item of concepts) {
      const concept = await Concept.create(item);
      createdConcepts.push(concept);
    }
    console.log(`Seeded ${createdConcepts.length} technical concepts`);

    await mongoose.disconnect();
    console.log('Seed completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
