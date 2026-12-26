// Starter question bank. Add questions here using the same shape to build each subject/level up to 20.
export const starterQuestions = [
  { subject:'C', level:'Beginner', question:'Which function is the starting point of a C program?', options:['start()','main()','run()','init()'], answer:'main()', explanation:'Execution of a standard C program begins in main().' },
  { subject:'C', level:'Intermediate', question:'Which operator gives the remainder after integer division in C?', options:['/','%','//','&'], answer:'%', explanation:'The modulo operator % returns the remainder.' },
  { subject:'C', level:'Expert', question:'What does a pointer store?', options:['A memory address','Only a character','A loop count','A file name'], answer:'A memory address', explanation:'A pointer variable stores the address of another object.' },
  { subject:'Python', level:'Beginner', question:'Which keyword is used to define a function in Python?', options:['func','define','def','function'], answer:'def', explanation:'Python uses def to start a function definition.' },
  { subject:'Python', level:'Intermediate', question:'Which Python structure stores unique values?', options:['List','Tuple','Set','String'], answer:'Set', explanation:'A set contains distinct hashable elements.' },
  { subject:'Python', level:'Expert', question:'What does a Python decorator primarily do?', options:['Wrap or modify a callable','Delete a class','Create a package','Stop iteration'], answer:'Wrap or modify a callable', explanation:'Decorators add or alter callable behaviour without changing its core source.' },
  { subject:'Java', level:'Beginner', question:'Which keyword creates an object in Java?', options:['class','new','this','void'], answer:'new', explanation:'The new keyword creates an object.' },
  { subject:'Java', level:'Intermediate', question:'Which collection does not allow duplicate elements?', options:['ArrayList','LinkedList','HashSet','Vector'], answer:'HashSet', explanation:'A Set collection stores unique elements.' },
  { subject:'Java', level:'Expert', question:'Which keyword prevents a method from being overridden?', options:['static','final','abstract','volatile'], answer:'final', explanation:'A final method cannot be overridden by subclasses.' },
  { subject:'Web Programming', level:'Beginner', question:'Which HTML element creates a hyperlink?', options:['<link>','<a>','<href>','<url>'], answer:'<a>', explanation:'The anchor element creates hyperlinks.' },
  { subject:'Web Programming', level:'Intermediate', question:'Which CSS layout system is designed for one-dimensional layouts?', options:['Grid','Flexbox','Float','Position'], answer:'Flexbox', explanation:'Flexbox is designed to lay out items along one axis.' },
  { subject:'Web Programming', level:'Expert', question:'What does the HTTP status code 304 indicate?', options:['Created','Not Modified','Forbidden','Bad Gateway'], answer:'Not Modified', explanation:'304 tells the client its cached representation can be reused.' },
  { subject:'Fundamentals of Digital Computer', level:'Beginner', question:'Which number system uses only 0 and 1?', options:['Decimal','Octal','Binary','Hexadecimal'], answer:'Binary', explanation:'Binary is a base-2 number system.' },
  { subject:'Fundamentals of Digital Computer', level:'Intermediate', question:'How many bits are in one byte?', options:['4','8','16','32'], answer:'8', explanation:'One byte consists of eight bits.' },
  { subject:'Fundamentals of Digital Computer', level:'Expert', question:'Which logic gate outputs 1 only when its inputs differ?', options:['AND','OR','XNOR','XOR'], answer:'XOR', explanation:'XOR is true when the two binary inputs are different.' },
  { subject:'Operating System', level:'Beginner', question:'Which component manages running processes?', options:['Compiler','Operating system','Browser','Text editor'], answer:'Operating system', explanation:'The OS schedules and manages processes.' },
  { subject:'Operating System', level:'Intermediate', question:'What is a context switch?', options:['Changing a process execution context','Formatting a disk','Installing a driver','Renaming a file'], answer:'Changing a process execution context', explanation:'The CPU switches from one process or thread context to another.' },
  { subject:'Operating System', level:'Expert', question:'Which condition is necessary for deadlock?', options:['Mutual exclusion','Fast paging','High clock speed','File compression'], answer:'Mutual exclusion', explanation:'Mutual exclusion is one of the four Coffman conditions.' },
  { subject:'Software Engineering', level:'Beginner', question:'What does SDLC stand for?', options:['Software Design Level Code','Software Development Life Cycle','System Data Link Control','Software Debugging Logic Cycle'], answer:'Software Development Life Cycle', explanation:'SDLC describes phases used to develop software.' },
  { subject:'Software Engineering', level:'Intermediate', question:'Which testing technique checks internal code structure?', options:['Black-box testing','White-box testing','Acceptance testing','Usability testing'], answer:'White-box testing', explanation:'White-box testing uses knowledge of internal implementation.' },
  { subject:'Software Engineering', level:'Expert', question:'What is the main purpose of regression testing?', options:['Check existing features after changes','Measure network speed','Design database tables','Replace unit testing'], answer:'Check existing features after changes', explanation:'Regression tests detect unintended effects of modifications.' },
  { subject:'Computer Networks', level:'Beginner', question:'Which device forwards packets between networks?', options:['Switch','Router','Repeater','Hub'], answer:'Router', explanation:'Routers forward packets between IP networks.' },
  { subject:'Computer Networks', level:'Intermediate', question:'Which transport protocol is connection-oriented?', options:['UDP','IP','TCP','ICMP'], answer:'TCP', explanation:'TCP establishes a connection and provides reliable ordered delivery.' },
  { subject:'Computer Networks', level:'Expert', question:'What does CIDR notation /24 represent?', options:['24 host bits','24 network-prefix bits','24 routers','24 subnets'], answer:'24 network-prefix bits', explanation:'The prefix length indicates the number of network bits.' },
  { subject:'Data Mining', level:'Beginner', question:'What is the process of grouping similar data points called?', options:['Classification','Clustering','Regression','Encryption'], answer:'Clustering', explanation:'Clustering groups data points based on similarity.' },
  { subject:'Data Mining', level:'Intermediate', question:'Which task predicts a continuous numeric value?', options:['Classification','Regression','Association','Clustering'], answer:'Regression', explanation:'Regression models predict continuous values.' },
  { subject:'Data Mining', level:'Expert', question:'In association-rule mining, what does support measure?', options:['Rule confidence','Frequency of itemset occurrence','Model accuracy','Cluster distance'], answer:'Frequency of itemset occurrence', explanation:'Support is the proportion of transactions containing an itemset.' },
  { subject:'Software Testing', level:'Beginner', question:'What is the purpose of software testing?', options:['Find defects','Write requirements','Replace design','Increase screen size'], answer:'Find defects', explanation:'Testing evaluates software to reveal defects and assess quality.' },
  { subject:'Software Testing', level:'Intermediate', question:'Boundary Value Analysis focuses on values at the...', options:['Middle of a range','Edges of input ranges','Random file names','Database keys only'], answer:'Edges of input ranges', explanation:'Boundary defects commonly occur near input limits.' },
  { subject:'Software Testing', level:'Expert', question:'Which technique derives tests from state transitions?', options:['Decision table testing','State transition testing','Pairwise testing','Statement coverage'], answer:'State transition testing', explanation:'It checks states and the transitions triggered by events.' },
  { subject:'Cyber Security', level:'Beginner', question:'What does phishing attempt to do?', options:['Improve Wi-Fi','Trick users into revealing information','Compress files','Update software'], answer:'Trick users into revealing information', explanation:'Phishing uses deceptive messages to obtain sensitive information.' },
  { subject:'Cyber Security', level:'Intermediate', question:'What does MFA add to account security?', options:['Multiple verification factors','More usernames','Public access','Faster downloads'], answer:'Multiple verification factors', explanation:'MFA requires more than one type of proof of identity.' },
  { subject:'Cyber Security', level:'Expert', question:'What is the principle of least privilege?', options:['Give every user admin rights','Grant only permissions needed for a task','Share all passwords','Disable access logs'], answer:'Grant only permissions needed for a task', explanation:'Least privilege limits access to what is necessary.' },
  { subject:'IoT', level:'Beginner', question:'What does IoT stand for?', options:['Internet of Things','Input of Technology','Interface over Transfer','Internet of Tools'], answer:'Internet of Things', explanation:'IoT refers to connected physical devices that exchange data.' },
  { subject:'IoT', level:'Intermediate', question:'Which protocol is commonly used for lightweight publish/subscribe messaging?', options:['MQTT','FTP','SMTP','SSH'], answer:'MQTT', explanation:'MQTT is a lightweight publish/subscribe messaging protocol.' },
  { subject:'IoT', level:'Expert', question:'What is edge computing in IoT?', options:['Processing data near its source','Sending all data to distant servers','Removing sensors','Using only wired networks'], answer:'Processing data near its source', explanation:'Edge computing processes data close to where it is generated.' },
  { subject:'PHP', level:'Beginner', question:'Which symbol starts a PHP variable?', options:['#','$','@','&'], answer:'$', explanation:'PHP variable names begin with a dollar sign.' },
  { subject:'PHP', level:'Intermediate', question:'Which superglobal contains form data sent with POST?', options:['$_GET','$_POST','$_SERVER','$_FILES'], answer:'$_POST', explanation:'The $_POST superglobal contains HTTP POST form data.' },
  { subject:'PHP', level:'Expert', question:'Which PHP feature is used to automatically load class files?', options:['autoloading','echo','include_once only','session_start'], answer:'autoloading', explanation:'Autoloading loads class definitions when they are first needed.' },
  { subject:'Android', level:'Beginner', question:'Which language is officially supported for Android development?', options:['Kotlin','COBOL','Pascal','Fortran'], answer:'Kotlin', explanation:'Kotlin is a first-class language for Android development.' },
  { subject:'Android', level:'Intermediate', question:'Which Android component displays a single focused screen?', options:['Activity','BroadcastReceiver','Service','ContentProvider'], answer:'Activity', explanation:'An Activity represents a user-facing screen.' },
  { subject:'Android', level:'Expert', question:'What is the role of a ViewModel?', options:['Store UI-related data across configuration changes','Draw app icons','Manage device charging','Replace the manifest'], answer:'Store UI-related data across configuration changes', explanation:'ViewModel retains UI state across configuration changes.' },
  { subject:'RDBMS', level:'Beginner', question:'What does a primary key do?', options:['Uniquely identifies each row','Sorts every table','Encrypts a database','Duplicates records'], answer:'Uniquely identifies each row', explanation:'A primary key uniquely identifies a record in a table.' },
  { subject:'RDBMS', level:'Intermediate', question:'Which SQL clause filters grouped results?', options:['WHERE','ORDER BY','HAVING','JOIN'], answer:'HAVING', explanation:'HAVING filters groups after aggregation.' },
  { subject:'RDBMS', level:'Expert', question:'Which normal form removes transitive dependencies of non-key attributes?', options:['1NF','2NF','3NF','4NF'], answer:'3NF', explanation:'Third normal form addresses transitive dependencies.' },
  { subject:'AI', level:'Beginner', question:'What does AI stand for?', options:['Automated Internet','Artificial Intelligence','Advanced Input','Applied Interface'], answer:'Artificial Intelligence', explanation:'AI is the field of creating systems that perform intelligent tasks.' },
  { subject:'AI', level:'Intermediate', question:'Which learning type uses labelled examples?', options:['Unsupervised learning','Supervised learning','Reinforcement learning','Transfer-only learning'], answer:'Supervised learning', explanation:'Supervised learning trains from input-output labelled examples.' },
  { subject:'AI', level:'Expert', question:'What is overfitting in machine learning?', options:['Model performs well on training data but poorly on unseen data','Model has no parameters','Dataset has no labels','Training never starts'], answer:'Model performs well on training data but poorly on unseen data', explanation:'Overfitting occurs when a model memorizes training patterns and generalizes poorly.' }
];

const quizFacts = {
  C: [
    ["compiler", "translates source code into machine code"],
    ["header file", "contains declarations shared between source files"],
    ["preprocessor", "handles directives before compilation"],
    ["array", "stores same-type elements in contiguous memory"],
    ["string", "is a character array terminated by a null character"],
    ["structure", "groups variables of different data types"],
    ["union", "allows members to share the same memory"],
    ["recursion", "occurs when a function calls itself"],
    ["stack", "follows the last-in first-out principle"],
    ["malloc", "allocates memory dynamically"],
    ["free", "releases dynamically allocated memory"],
    ["NULL pointer", "does not point to a valid object"],
    ["const", "prevents modification through an identifier"],
    ["static variable", "retains its value between function calls"],
    ["file pointer", "tracks a file stream"],
    ["fopen", "opens a file stream"],
    ["fclose", "closes an opened file stream"],
    ["typedef", "creates an alias for an existing type"],
    ["enum", "defines named integer constants"]
  ],

  Python: [
    ["list comprehension", "creates a list using a compact expression"],
    ["dictionary", "stores key-value pairs"],
    ["generator", "produces values lazily during iteration"],
    ["lambda", "creates a small anonymous function"],
    ["iterator", "provides values one at a time"],
    ["try-except", "handles exceptions during execution"],
    ["finally", "runs cleanup code whether an exception occurs or not"],
    ["with statement", "manages resources using a context manager"],
    ["*args", "collects extra positional arguments"],
    ["**kwargs", "collects extra keyword arguments"],
    ["module", "is a Python file that can be imported"],
    ["package", "organizes related Python modules"],
    ["inheritance", "lets a class derive features from another class"],
    ["polymorphism", "allows different objects to use the same interface"],
    ["__init__", "initializes a newly created object"],
    ["map", "applies a function to each item in an iterable"],
    ["filter", "selects items satisfying a condition"],
    ["zip", "combines items from multiple iterables"],
    ["deep copy", "copies nested objects independently"]
  ],

  Java: [
    ["JVM", "executes Java bytecode"],
    ["JRE", "provides the environment needed to run Java applications"],
    ["JDK", "includes tools for developing Java applications"],
    ["encapsulation", "bundles data and methods while controlling access"],
    ["abstraction", "hides implementation details and exposes essential features"],
    ["inheritance", "allows a class to acquire members from another class"],
    ["polymorphism", "allows one interface to represent different implementations"],
    ["interface", "defines a contract for implementing classes"],
    ["abstract class", "cannot be instantiated directly"],
    ["constructor", "initializes an object when it is created"],
    ["method overloading", "uses the same method name with different parameters"],
    ["method overriding", "redefines an inherited method in a subclass"],
    ["exception", "represents an abnormal event during execution"],
    ["synchronized", "controls concurrent access to a critical section"],
    ["garbage collector", "reclaims memory occupied by unreachable objects"],
    ["ArrayList", "provides a resizable array implementation"],
    ["HashMap", "stores key-value mappings"],
    ["generics", "provide compile-time type safety"],
    ["package", "groups related Java classes and interfaces"]
  ],

  "Web Programming": [
    ["DOM", "represents an HTML document as a tree of objects"],
    ["CSS selector", "targets elements to which styles are applied"],
    ["Flexbox", "arranges items along a main axis and cross axis"],
    ["CSS Grid", "creates layouts using rows and columns"],
    ["event bubbling", "moves an event from target toward ancestor elements"],
    ["event delegation", "handles child events through a common ancestor"],
    ["localStorage", "stores browser data without a built-in expiry time"],
    ["sessionStorage", "stores browser data for the current page session"],
    ["JSON", "represents structured data using text"],
    ["REST", "uses resource-oriented web interfaces and HTTP methods"],
    ["GET", "requests a representation of a resource"],
    ["POST", "submits data for processing by a server"],
    ["PUT", "replaces a resource representation"],
    ["PATCH", "partially updates a resource"],
    ["CORS", "controls cross-origin browser requests"],
    ["cookie", "stores small pieces of data associated with a website"],
    ["responsive design", "adapts page layout to different screen sizes"],
    ["semantic HTML", "uses elements that describe the meaning of content"],
    ["WebSocket", "supports two-way communication over a persistent connection"]
  ],

  "Fundamentals of Digital Computer": [
    ["Boolean algebra", "uses logical operations on binary values"],
    ["multiplexer", "selects one of several inputs for a single output"],
    ["demultiplexer", "routes one input to one of several outputs"],
    ["decoder", "converts coded inputs into distinct output lines"],
    ["encoder", "converts active input lines into a coded output"],
    ["flip-flop", "stores one bit of information"],
    ["register", "stores a group of binary bits"],
    ["counter", "changes its stored state in a defined sequence"],
    ["half adder", "adds two bits and produces sum and carry"],
    ["full adder", "adds three input bits including carry-in"],
    ["ALU", "performs arithmetic and logical operations"],
    ["control unit", "coordinates operations inside the processor"],
    ["cache memory", "keeps frequently used data near the CPU"],
    ["RAM", "provides temporary read-and-write storage"],
    ["ROM", "retains stored information without normal power"],
    ["clock signal", "coordinates timing of digital circuit operations"],
    ["parity bit", "helps detect certain data transmission errors"],
    ["two's complement", "represents signed binary integers"],
    ["instruction cycle", "describes the fetch-decode-execute process"]
  ],

  "Operating System": [
    ["kernel", "is the core part of an operating system"],
    ["system call", "lets a program request an operating system service"],
    ["thread", "is a unit of execution within a process"],
    ["scheduler", "selects which ready process runs next"],
    ["semaphore", "coordinates access to shared resources"],
    ["mutex", "provides mutual exclusion for a critical section"],
    ["paging", "divides memory into fixed-size pages and frames"],
    ["segmentation", "divides memory into logical variable-sized sections"],
    ["virtual memory", "uses secondary storage to extend the address space"],
    ["thrashing", "occurs when excessive paging reduces useful CPU work"],
    ["deadlock", "occurs when processes wait indefinitely for resources"],
    ["starvation", "occurs when a process is repeatedly denied resources"],
    ["spooling", "queues jobs for a device such as a printer"],
    ["file system", "organizes and manages files on storage devices"],
    ["device driver", "allows the OS to communicate with hardware"],
    ["interrupt", "signals an event needing processor attention"],
    ["context switch", "saves one execution context and loads another"],
    ["booting", "starts the operating system when a computer is powered on"],
    ["critical section", "is code that accesses shared data"]
  ]
};

Object.assign(quizFacts, {
  "Software Engineering": [
    ["requirement analysis", "identifies and documents stakeholder needs"],
    ["feasibility study", "evaluates whether a proposed project is practical"],
    ["software architecture", "describes the high-level structure of a system"],
    ["modularity", "divides a system into manageable components"],
    ["cohesion", "measures how closely related module responsibilities are"],
    ["coupling", "measures dependencies between modules"],
    ["prototyping model", "uses an early model to clarify requirements"],
    ["waterfall model", "organizes development into sequential phases"],
    ["Agile development", "uses iterative work and frequent feedback"],
    ["Scrum", "organizes work into time-boxed sprints"],
    ["use case", "describes interactions between an actor and a system"],
    ["UML", "provides standard diagrams for modeling software"],
    ["version control", "tracks and manages changes to source files"],
    ["code review", "examines code to improve quality"],
    ["refactoring", "improves code structure without changing behaviour"],
    ["risk management", "identifies and responds to project uncertainties"],
    ["verification", "checks whether the product is being built correctly"],
    ["validation", "checks whether the right product is being built"],
    ["maintenance", "modifies software after delivery"]
  ],

  "Computer Networks": [
    ["OSI model", "organizes network communication into seven layers"],
    ["TCP", "provides reliable ordered byte-stream delivery"],
    ["UDP", "provides connectionless datagram delivery"],
    ["IP address", "identifies an interface on an IP network"],
    ["subnet mask", "separates network bits from host bits in IPv4"],
    ["DNS", "translates domain names into IP addresses"],
    ["DHCP", "automatically provides network configuration to clients"],
    ["ARP", "maps an IPv4 address to a link-layer address"],
    ["NAT", "translates addresses between network address spaces"],
    ["switch", "forwards frames within a local area network"],
    ["router", "forwards packets between different networks"],
    ["firewall", "filters network traffic using security rules"],
    ["HTTP", "is an application protocol for web communication"],
    ["HTTPS", "protects HTTP communication using TLS"],
    ["SMTP", "is used to send email between mail systems"],
    ["packet", "is a formatted unit of network-layer data"],
    ["bandwidth", "describes a link's data-carrying capacity"],
    ["latency", "measures delay in data communication"],
    ["routing table", "stores information used to choose packet paths"]
  ],

  "Data Mining": [
    ["classification", "assigns records to predefined categories"],
    ["regression", "predicts continuous numerical values"],
    ["clustering", "groups records based on similarity"],
    ["association rule", "describes items that frequently occur together"],
    ["support", "measures how often an itemset appears in transactions"],
    ["confidence", "measures how often a rule's consequent occurs"],
    ["lift", "compares rule confidence with baseline frequency"],
    ["decision tree", "predicts outcomes using feature-based tests"],
    ["random forest", "combines predictions from multiple decision trees"],
    ["k-means", "partitions data into a chosen number of clusters"],
    ["outlier", "is a data point differing from the general pattern"],
    ["normalization", "scales feature values to a comparable range"],
    ["feature selection", "chooses relevant input variables for a model"],
    ["training set", "is used to fit a predictive model"],
    ["test set", "is used to evaluate a model on held-out data"],
    ["cross-validation", "evaluates a model across multiple data splits"],
    ["overfitting", "occurs when a model generalizes poorly to new data"],
    ["underfitting", "occurs when a model is too simple to capture patterns"],
    ["data cleaning", "detects and corrects incomplete or inconsistent data"]
  ],

  "Software Testing": [
    ["unit testing", "checks a small component in isolation"],
    ["integration testing", "checks interactions between combined components"],
    ["system testing", "evaluates the complete integrated system"],
    ["acceptance testing", "checks whether the system meets user needs"],
    ["black-box testing", "derives tests from external behaviour"],
    ["white-box testing", "uses knowledge of internal code structure"],
    ["equivalence partitioning", "divides inputs into groups expected to behave similarly"],
    ["boundary value analysis", "tests values at and near input limits"],
    ["decision table testing", "covers combinations of conditions and actions"],
    ["state transition testing", "checks states and event-triggered transitions"],
    ["smoke testing", "checks whether a build's major functions work"],
    ["sanity testing", "checks a focused area after a small change"],
    ["regression testing", "checks that changes have not broken existing behaviour"],
    ["retesting", "runs failed tests again after a defect is fixed"],
    ["test case", "specifies inputs, conditions and expected results"],
    ["test plan", "describes testing scope, approach and schedule"],
    ["defect severity", "indicates the impact of a defect"],
    ["defect priority", "indicates how urgently a defect should be fixed"],
    ["code coverage", "measures which parts of code are exercised by tests"]
  ],

  "Cyber Security": [
    ["encryption", "converts readable data into protected ciphertext"],
    ["decryption", "converts ciphertext back into readable data"],
    ["hash function", "maps input data to a fixed-length digest"],
    ["digital signature", "helps verify message authenticity and integrity"],
    ["public-key cryptography", "uses a related public and private key pair"],
    ["symmetric encryption", "uses the same secret key for encryption and decryption"],
    ["authentication", "verifies the identity of a user or system"],
    ["authorization", "determines which actions an identity may perform"],
    ["access control", "limits access to resources according to policy"],
    ["zero trust", "requires verification instead of assuming implicit trust"],
    ["patch management", "keeps software updated to address vulnerabilities"],
    ["vulnerability", "is a weakness that could be exploited"],
    ["threat", "is a potential cause of harm to a system"],
    ["risk assessment", "evaluates threats, vulnerabilities and potential impact"],
    ["backup", "keeps a recoverable copy of important data"],
    ["incident response", "organizes actions taken during a security incident"],
    ["intrusion detection system", "monitors activity for suspicious behaviour"],
    ["salting", "adds random data before password hashing"],
    ["security audit", "reviews controls against defined criteria"]
  ]
});

Object.assign(quizFacts, {
  IoT: [
    ["sensor", "measures a physical condition such as temperature"],
    ["actuator", "performs a physical action based on a control signal"],
    ["gateway", "connects IoT devices to other networks"],
    ["MQTT broker", "receives and distributes publish-subscribe messages"],
    ["CoAP", "is a lightweight web transfer protocol for constrained devices"],
    ["Zigbee", "is a low-power wireless mesh networking technology"],
    ["BLE", "supports short-range low-energy wireless communication"],
    ["RFID", "uses radio waves to identify tagged objects"],
    ["edge computing", "processes data near its source"],
    ["cloud computing", "provides computing resources over a network"],
    ["telemetry", "collects and transmits measurements from remote devices"],
    ["firmware", "is software embedded in a hardware device"],
    ["digital twin", "is a digital representation of a physical asset"],
    ["device provisioning", "configures a device to join a system securely"],
    ["OTA update", "delivers software updates over a network"],
    ["sleep mode", "reduces device power consumption"],
    ["mesh network", "allows nodes to forward data for other nodes"],
    ["sampling rate", "defines how frequently a sensor takes measurements"],
    ["interoperability", "allows different devices to work together"]
  ],

  PHP: [
    ["associative array", "stores values using named keys"],
    ["indexed array", "stores values using numeric indexes"],
    ["superglobal", "is a built-in variable available in all scopes"],
    ["session", "stores user-specific data across multiple requests"],
    ["cookie", "stores small data in the user's browser"],
    ["PDO", "provides a consistent interface for database access"],
    ["prepared statement", "separates SQL structure from supplied parameter values"],
    ["namespace", "organizes code and avoids naming conflicts"],
    ["trait", "shares reusable methods across PHP classes"],
    ["interface", "declares methods that implementing classes must provide"],
    ["abstract class", "cannot be instantiated directly"],
    ["Composer", "manages PHP project dependencies"],
    ["PSR", "defines PHP coding and interoperability standards"],
    ["type declaration", "specifies the expected type of a parameter"],
    ["exception", "represents an object describing an exceptional condition"],
    ["filter_var", "validates or sanitizes a value using a filter"],
    ["include", "inserts and evaluates another PHP file"],
    ["require", "includes a file and stops execution if it cannot be loaded"],
    ["password_hash", "creates a secure password hash"]
  ],

  Android: [
    ["Activity", "represents a user-facing screen"],
    ["Service", "performs work without providing a user interface"],
    ["BroadcastReceiver", "responds to broadcast messages"],
    ["ContentProvider", "shares structured data with other components"],
    ["Intent", "describes an action to be performed by a component"],
    ["AndroidManifest", "declares app components and important app information"],
    ["RecyclerView", "efficiently displays scrollable collections of items"],
    ["Room", "provides an abstraction layer over SQLite"],
    ["ViewModel", "holds UI-related data across configuration changes"],
    ["LiveData", "provides lifecycle-aware observable data"],
    ["WorkManager", "schedules deferrable background work"],
    ["Jetpack Compose", "builds Android interfaces using declarative Kotlin code"],
    ["Gradle", "automates Android project builds"],
    ["APK", "is an Android application package file"],
    ["AAB", "is an Android App Bundle publishing format"],
    ["resource qualifier", "selects resources for device configurations"],
    ["runtime permission", "asks users to approve sensitive app capabilities"],
    ["ANR", "means an application is not responding"],
    ["emulator", "runs a virtual Android device on a computer"]
  ],

  RDBMS: [
    ["primary key", "uniquely identifies each row in a table"],
    ["foreign key", "references a key in another or the same table"],
    ["candidate key", "is a minimal set of attributes that uniquely identifies a row"],
    ["composite key", "uses more than one attribute as a key"],
    ["unique constraint", "prevents duplicate values in constrained columns"],
    ["NOT NULL constraint", "requires a column to contain a value"],
    ["JOIN", "combines related rows from tables"],
    ["LEFT JOIN", "keeps all left-table rows and matching right-table rows"],
    ["GROUP BY", "groups rows for aggregate calculations"],
    ["HAVING", "filters groups after grouping"],
    ["index", "helps speed up data retrieval"],
    ["view", "is a stored query presented like a virtual table"],
    ["transaction", "is a logical unit of database work"],
    ["COMMIT", "makes transaction changes permanent"],
    ["ROLLBACK", "undoes uncommitted transaction changes"],
    ["ACID", "describes key properties of reliable transactions"],
    ["normalization", "organizes tables to reduce redundancy"],
    ["1NF", "requires atomic values and no repeating groups"],
    ["3NF", "reduces transitive dependencies of non-key attributes"]
  ],

  AI: [
    ["machine learning", "enables systems to learn patterns from data"],
    ["supervised learning", "trains using labelled examples"],
    ["unsupervised learning", "finds patterns without target labels"],
    ["reinforcement learning", "learns actions through rewards and penalties"],
    ["neural network", "uses connected computational units inspired by neurons"],
    ["deep learning", "uses neural networks with multiple layers"],
    ["natural language processing", "enables computers to process human language"],
    ["computer vision", "enables systems to interpret images and videos"],
    ["expert system", "uses encoded knowledge and rules to solve problems"],
    ["search algorithm", "explores possible states to find a solution"],
    ["heuristic", "uses an estimate to guide problem solving"],
    ["knowledge representation", "structures information for AI reasoning"],
    ["inference engine", "applies rules to known facts to derive conclusions"],
    ["training data", "provides examples used to fit a model"],
    ["validation data", "helps tune model choices during development"],
    ["precision", "measures the proportion of predicted positives that are correct"],
    ["recall", "measures the proportion of actual positives identified"],
    ["confusion matrix", "summarizes predicted and actual class outcomes"],
    ["generative AI", "creates new content based on learned patterns"]
  ]
});

// Generate 19 additional questions for each subject and level
const levels = ["Beginner", "Intermediate", "Expert"];
const generatedQuestions = [];

for (const [subject, facts] of Object.entries(quizFacts)) {
  for (const level of levels) {
    facts.forEach(([term, meaning], index) => {
      const distractors = [
        facts[(index + 1) % 19][0],
        facts[(index + 2) % 19][0],
        facts[(index + 3) % 19][0]
      ];

      let options = [term, ...distractors];

      // Rotate correct answer position
      const shift = index % 4;
      options = [...options.slice(shift), ...options.slice(0, shift)];

      const questionText = {
        Beginner: `Which term matches this description: ${meaning}?`,
        Intermediate: `In ${subject}, identify the concept: ${meaning}.`,
        Expert: `A developer uses a concept that ${meaning}. Which concept is it?`
      };

      generatedQuestions.push({
        subject,
        level,
        question: questionText[level],
        options,
        answer: term,
        explanation: `${term} ${meaning}.`
      });
    });
  }
}

starterQuestions.push(...generatedQuestions);

console.log("Total questions:", starterQuestions.length);