import { Course, Difficulty, Category } from '../../types';

export const typescriptCourses: Course[] = [
    {
        id: 'ts-basics',
        title: 'TypeScript Grundlagen',
        description: 'Der perfekte Einstieg. Lerne Typen, Interfaces, Enums und moderne Syntax.',
        difficulty: Difficulty.BEGINNER,
        category: Category.TYPESCRIPT,
        lessons: [
          {
            id: 'ts-intro',
            title: 'Was ist TypeScript?',
            content: `# Einführung in TypeScript\nTypeScript ist ein "Typed Superset" von JavaScript. Das bedeutet, jeder gültige JS-Code ist auch TS-Code, aber TS fügt statische Typisierung hinzu.\n\n## Vorteile\n- **Fehlererkennung** zur Kompilierzeit (nicht erst zur Laufzeit)\n- **Intellisense** und Autocomplete in der IDE\n- Einfacheres Refactoring großer Codebases`,
            codeExample: `const greeting: string = "Hallo Welt";\nconsole.log(greeting);`
          },
          {
            id: 'ts-types',
            title: 'Primitive Typen',
            content: `# Primitive Typen\nTS unterstützt alle JS Typen und fügt explizite Annotationen hinzu.\n\n- \`string\`: Text\n- \`number\`: Zahlen (auch Floats)\n- \`boolean\`: true/false\n- \`any\`: Deaktiviert den Type-Checker (Vermeiden!)\n- \`void\`: Kein Rückgabewert bei Funktionen`,
            codeExample: `let age: number = 25;\nlet isStudent: boolean = true;\nlet name: string = "Max";`
          },
          {
            id: 'ts-arrays-tuples',
            title: 'Arrays & Tuples',
            content: `# Arrays und Tuples\n\n**Arrays**: Listen von gleichen Typen.\n**Tuples**: Arrays mit fester Länge und festen Typen an spezifischen Positionen.`,
            codeExample: `// Array\nlet list: number[] = [1, 2, 3];\n\n// Tuple (String, dann Number)\nlet person: [string, number] = ["Alice", 30];`
          },
          {
            id: 'ts-interfaces',
            title: 'Interfaces',
            content: `# Interfaces\nInterfaces definieren die Form ("Shape") eines Objekts. Sie existieren nur in TS und werden beim Kompilieren entfernt.\n\nSie können erweitert werden (\`extends\`).`,
            codeExample: `interface User {\n  id: number;\n  name: string;\n  email?: string; // Optional\n}\n\nconst u: User = { id: 1, name: "Bob" };`
          },
          {
            id: 'ts-types-vs-interfaces',
            title: 'Type Alias vs Interface',
            content: `# Type Alias\nNeben Interfaces gibt es \`type\`. \n\n**Unterschied:**\n- Interfaces sind besser für Objekte und können gemerged werden.\n- Types können Primitives, Unions und Tuples beschreiben.\n\nFaustregel: Nutze Interfaces für Objekte/Klassen, Types für alles andere.`,
            codeExample: `type ID = string | number;\n\ninterface Point {\n  x: number;\n  y: number;\n}`
          },
          {
            id: 'ts-functions',
            title: 'Funktionen',
            content: `# Typisierte Funktionen\nArgumente und Rückgabewerte sollten typisiert werden.\n\nDu kannst auch optionale Parameter (\`?\`) oder Default-Werte definieren.`,
            codeExample: `function add(a: number, b: number = 0): number {\n  return a + b;\n}\n\nconst multiply = (x: number, y: number): number => x * y;`
          },
          {
            id: 'ts-enums',
            title: 'Enums',
            content: `# Enums\nEnums (Enumerations) erlauben es, eine Menge von benannten Konstanten zu definieren. Das macht den Code lesbarer als "Magic Strings" oder Zahlen.`,
            codeExample: `enum Status {\n  Pending,\n  Active,\n  Deleted\n}\n\nlet currentStatus: Status = Status.Active;`
          },
          {
            id: 'ts-union-intersection',
            title: 'Union & Intersection',
            content: `# Union Types (|)\nEine Variable kann einen von mehreren Typen annehmen.\n\n# Intersection Types (&)\nKombiniert mehrere Typen zu einem neuen (alle Eigenschaften müssen vorhanden sein).`,
            codeExample: `// Union\nlet id: string | number;\nid = 10; // OK\nid = "A-1"; // OK\n\n// Intersection\ntype Employee = Person & Worker;`
          },
          {
            id: 'ts-chaining',
            title: 'Optional Chaining & Coalescing',
            content: `# Moderne Operatoren\n\n- **Optional Chaining (?.)**: Greift sicher auf verschachtelte Properties zu.\n- **Nullish Coalescing (??)**: Fallback nur bei \`null\` oder \`undefined\` (nicht bei 0 oder false).`,
            codeExample: `const user = { profile: { name: "Tim" } };\n\n// Sicherer Zugriff\nconsole.log(user?.settings?.theme);\n\n// Fallback\nconst limit = config.limit ?? 10;`
          },
          {
            id: 'ts-config',
            title: 'tsconfig.json',
            content: `# Konfiguration\nDie \`tsconfig.json\` im Root-Verzeichnis steuert den Compiler.\n\nWichtige Optionen:\n- \`strict\`: Aktiviert strikte Type-Checks (empfohlen!)\n- \`target\`: Zu welcher JS Version kompiliert wird (z.B. ES6)\n- \`outDir\`: Wo die JS Dateien landen.`,
            codeExample: `{\n  "compilerOptions": {\n    "strict": true,\n    "target": "ES2020",\n    "moduleResolution": "node"\n  }\n}`
          }
        ],
        quiz: {
            id: 'q-ts-1',
            passingScorePercent: 70,
            rewardPoints: 150,
            questions: [
                { id: '1', question: 'Welcher Typ deaktiviert die Überprüfung?', options: ['void', 'unknown', 'any', 'object'], correctAnswerIndex: 2 },
                { id: '2', question: 'Was ist ein Tuple?', options: ['Ein Objekt', 'Ein Array mit fester Struktur', 'Eine Datenbank'], correctAnswerIndex: 1 },
                { id: '3', question: 'Wie markiert man ein Property als optional?', options: ['name!: string', 'name?: string', 'name*: string', 'optional name: string'], correctAnswerIndex: 1, explanation: 'Das Fragezeichen (?) markiert Properties oder Parameter als optional.' },
                { id: '4', question: 'Was macht der Operator ??', options: ['Logisches ODER', 'Fallback bei null/undefined', 'Optional Chaining'], correctAnswerIndex: 1 },
                { id: '5', question: 'Welche Datei steuert den TS Compiler?', options: ['package.json', 'tsconfig.json', 'webpack.config.js'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'ts-react',
        title: 'React mit TypeScript',
        description: 'Moderne React Patterns: Typisierte Props, Hooks, Events und Context.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.TYPESCRIPT,
        lessons: [
            {
                id: 'ts-react-1',
                title: 'Setup mit Vite',
                content: `# React & TS Setup\nAm einfachsten startet man heute mit Vite.\n\n\`npm create vite@latest my-app -- --template react-ts\`\n\nDateien haben die Endung \`.tsx\`.`,
                codeExample: `// App.tsx\nfunction App() {\n  return <h1>Hello TS React</h1>\n}`
            },
            {
                id: 'ts-react-2',
                title: 'Typisierte Props',
                content: `# Props Interface\nDefiniere Interfaces für deine Komponenten-Props. Verwende \`React.ReactNode\` für \`children\`.`,
                codeExample: `interface ButtonProps {\n  label: string;\n  onClick: () => void;\n  disabled?: boolean;\n}\n\nexport const Button = ({ label, onClick }: ButtonProps) => {\n  return <button onClick={onClick}>{label}</button>;\n}`
            },
            {
                id: 'ts-react-3',
                title: 'useState Hook',
                content: `# useState\nTS kann den Typ oft "inferen" (erraten). Bei komplexen Typen oder null-Werten muss man Generics nutzen.`,
                codeExample: `// Inferred als number\nconst [count, setCount] = useState(0);\n\n// Explizit (User oder null)\nconst [user, setUser] = useState<User | null>(null);`
            },
            {
                id: 'ts-react-4',
                title: 'Event Handling',
                content: `# Events\nFormular- und Maus-Events müssen typisiert werden, um auf Eigenschaften wie \`e.target.value\` sicher zuzugreifen.\n\nHäufige Typen:\n- \`React.ChangeEvent<HTMLInputElement>\`\n- \`React.FormEvent\``,
                codeExample: `const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {\n  console.log(e.target.value);\n};`
            },
            {
                id: 'ts-react-5',
                title: 'useRef',
                content: `# useRef\nAuch Refs benötigen Typen, besonders wenn sie auf DOM-Elemente zeigen. Der Startwert ist oft \`null\`.`,
                codeExample: `const inputRef = useRef<HTMLInputElement>(null);\n\nconst focus = () => {\n  inputRef.current?.focus();\n};`
            },
            {
                id: 'ts-react-6',
                title: 'useEffect & Async',
                content: `# useEffect\nDer Hook selbst gibt nichts zurück. Async-Funktionen müssen innerhalb des Effects definiert werden.`,
                codeExample: `useEffect(() => {\n  const fetchData = async () => {\n    const data = await api.get();\n    setData(data);\n  };\n  fetchData();\n}, []);`
            },
            {
                id: 'ts-react-7',
                title: 'Context API',
                content: `# Context\nContext braucht einen Default-Wert. Oft muss man den Context-Typ so definieren, dass er auch \`undefined\` sein kann, oder einen Initialwert bereitstellen.`,
                codeExample: `interface ThemeContextType { mode: 'light' | 'dark' }\n\nconst ThemeContext = createContext<ThemeContextType | undefined>(undefined);`
            },
            {
                id: 'ts-react-8',
                title: 'Custom Hooks',
                content: `# Custom Hooks\nWichtig ist, den Rückgabewert korrekt zu typisieren (oft als Tuple oder Objekt).`,
                codeExample: `function useToggle(initial: boolean = false): [boolean, () => void] {\n  const [state, setState] = useState(initial);\n  const toggle = () => setState(s => !s);\n  return [state, toggle];\n}`
            }
        ],
        quiz: {
            id: 'q-ts-2',
            passingScorePercent: 75,
            rewardPoints: 300,
            questions: [
                { id: '1', question: 'Welche Dateiendung nutzt React mit TS?', options: ['.js', '.ts', '.jsx', '.tsx'], correctAnswerIndex: 3 },
                { id: '2', question: 'Wie typisiert man ein Input-Change Event?', options: ['Event', 'React.ChangeEvent<HTMLInputElement>', 'HTMLElement', 'OnChangeEvent'], correctAnswerIndex: 1 },
                { id: '3', question: 'Was muss man bei useRef<HTMLInputElement>(null) beim Zugriff beachten?', options: ['Nichts', 'Optional Chaining (.current?) nutzen', 'Sofort casten'], correctAnswerIndex: 1, explanation: 'Die Ref ist anfangs null, daher muss man prüfen, ob current existiert.' },
                { id: '4', question: 'Wie übergibt man Generics an useState?', options: ['useState<User>(...)', 'useState(User)', 'useState: User'], correctAnswerIndex: 0 },
                { id: '5', question: 'Wofür steht Props?', options: ['Properties', 'Proposals', 'Prepares'], correctAnswerIndex: 0 }
            ]
        }
    },
    {
        id: 'ts-node',
        title: 'Node.js Backend & TS',
        description: 'Professionelle Backend-Entwicklung: Express, Middleware und Controller Pattern.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.TYPESCRIPT,
        lessons: [
            {
                id: 'ts-node-1',
                title: 'Setup & ts-node',
                content: `# Node Setup\nNode versteht nativ kein TypeScript (meistens). Wir nutzen \`ts-node\` für Development und \`tsc\` für Production.\n\nPakete:\n\`npm i -D typescript ts-node @types/node\``,
                codeExample: `// package.json scripts\n"dev": "ts-node src/index.ts",\n"build": "tsc"`
            },
            {
                id: 'ts-node-2',
                title: 'Express Typisierung',
                content: `# Express Types\nInstalliere \`@types/express\`. Das gibt dir Zugriff auf \`Request\`, \`Response\` und \`NextFunction\` Interfaces.`,
                codeExample: `import express, { Request, Response } from 'express';\n\nconst app = express();\n\napp.get('/', (req: Request, res: Response) => {\n  res.send('Hello');\n});`
            },
            {
                id: 'ts-node-3',
                title: 'Custom Request Properties',
                content: `# Request Erweitern\nOft fügen Middlewares Daten zum Request hinzu (z.B. \`req.user\`). In TS müssen wir das Interface erweitern (Declaration Merging) oder Casten.`,
                codeExample: `// Global Type Definition (d.ts)\ndeclare global {\n  namespace Express {\n    interface Request {\n      user?: { id: string };\n    }\n  }\n}`
            },
            {
                id: 'ts-node-4',
                title: 'Middleware Typisieren',
                content: `# Middleware\nEine Middleware Funktion hat 3 Parameter: req, res, next.`,
                codeExample: `import { Request, Response, NextFunction } from 'express';\n\nconst logger = (req: Request, res: Response, next: NextFunction) => {\n  console.log(req.method, req.url);\n  next();\n};`
            },
            {
                id: 'ts-node-5',
                title: 'Controller Pattern',
                content: `# Controller\nTrenne Logik von Routen. Controller-Funktionen sollten explizit typisiert werden, z.B. mit \`RequestHandler\`.`,
                codeExample: `import { RequestHandler } from 'express';\n\nexport const getUsers: RequestHandler = async (req, res) => {\n  const users = await db.findUsers();\n  res.json(users);\n};`
            },
            {
                id: 'ts-node-6',
                title: 'Environment Variables',
                content: `# process.env\nTS weiß nicht, welche Env-Variablen existieren. Sie sind standardmäßig \`string | undefined\`.\n\nErstelle eine Config-Datei oder nutze Libraries wie \`dotenv\` und validiere sie beim Start.`,
                codeExample: `const PORT = process.env.PORT || 3000;\n// PORT ist string | number`
            },
            {
                id: 'ts-node-7',
                title: 'DTOs & Validation',
                content: `# Data Transfer Objects\nNutze Klassen oder Libraries wie **Zod**, um Input-Daten zu validieren. TS Typen existieren nur zur Build-Zeit, Validierung passiert zur Laufzeit!`,
                codeExample: `import { z } from 'zod';\n\nconst UserSchema = z.object({ username: z.string() });\ntype UserDto = z.infer<typeof UserSchema>;`
            },
            {
                id: 'ts-node-8',
                title: 'Datenbank Modelle',
                content: `# ORMs\nTools wie Prisma oder TypeORM generieren TS-Typen aus deinem Datenbankschema automatisch. Das sorgt für Typensicherheit bis in die Datenbank.`,
                codeExample: `// Prisma Beispiel\nconst user = await prisma.user.findUnique({\n  where: { id: 1 }\n});\n// user ist automatisch typisiert!`
            }
        ],
        quiz: {
            id: 'q-ts-3',
            passingScorePercent: 75,
            rewardPoints: 350,
            questions: [
                { id: '1', question: 'Welches Paket liefert Typen für Node?', options: ['node-types', '@types/node', 'ts-init'], correctAnswerIndex: 1 },
                { id: '2', question: 'Welches Interface beschreibt den HTTP Request?', options: ['IncomingMessage', 'Request', 'HttpRequest', 'Req'], correctAnswerIndex: 1 },
                { id: '3', question: 'Warum braucht man Zod oder Joi?', options: ['Weil TS keine Laufzeit-Validierung macht', 'Weil TS zu langsam ist', 'Für Datenbanken'], correctAnswerIndex: 0, explanation: 'TypeScript Typen verschwinden nach dem Kompilieren. Zod prüft die echten Daten zur Laufzeit.' },
                { id: '4', question: 'Was ist ts-node?', options: ['Eine Datenbank', 'Ein TS Compiler', 'Führt TS direkt aus (REPL/Dev)', 'Ein Framework'], correctAnswerIndex: 2 },
                { id: '5', question: 'Was ist Declaration Merging?', options: ['Dateien löschen', 'Interfaces erweitern', 'Variablen überschreiben'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'ts-advanced',
        title: 'Advanced Types',
        description: 'Meistere Generics, Conditional Types, infer und Discriminated Unions.',
        difficulty: Difficulty.PRO,
        category: Category.TYPESCRIPT,
        lessons: [
            {
                id: 'ts-adv-1',
                title: 'Generics Deep Dive',
                content: `# Generics\nGenerics sind Platzhalter für Typen. Sie erlauben wiederverwendbaren Code. Konvention ist oft \`T\`, \`U\`, \`V\`.\n\nMan kann Generics auch einschränken (\`extends\`).`,
                codeExample: `function getLength<T extends { length: number }>(arg: T): number {\n    return arg.length;\n}`
            },
            {
                id: 'ts-adv-2',
                title: 'Utility Types: Partial & Record',
                content: `# Eingebaute Helfer\n\n- **Partial<T>**: Macht alles optional.\n- **Required<T>**: Macht alles pflichtig.\n- **Record<K, T>**: Erstellt ein Objekt-Typ mit Keys K und Values T.`,
                codeExample: `const hexMap: Record<string, string> = {\n  red: "#ff0000",\n  blue: "#0000ff"\n};`
            },
            {
                id: 'ts-adv-3',
                title: 'Pick & Omit',
                content: `# Keys manipulieren\n\n- **Pick<T, K>**: Wählt nur bestimmte Keys aus T.\n- **Omit<T, K>**: Entfernt bestimmte Keys aus T.`,
                codeExample: `interface Todo { id: string; title: string; completed: boolean; }\n\ntype TodoPreview = Pick<Todo, "title" | "completed">;`
            },
            {
                id: 'ts-adv-4',
                title: 'Discriminated Unions',
                content: `# Discriminated Unions\nEin extrem mächtiges Pattern. Man kombiniert Union Types mit einem gemeinsamen Literal-Feld (dem "Diskriminator"). TS kann dann den Typ automatisch einschränken.`,
                codeExample: `interface Circle { kind: "circle"; radius: number; }\ninterface Square { kind: "square"; side: number; }\n\ntype Shape = Circle | Square;\n\nfunction getArea(s: Shape) {\n  if (s.kind === "circle") return Math.PI * s.radius ** 2;\n  return s.side * s.side; // TS weiß hier, dass es Square ist!\n}`
            },
            {
                id: 'ts-adv-5',
                title: 'Conditional Types',
                content: `# Conditional Types\nLogik im Typ-System: \`T extends U ? X : Y\`.\n\nFunktioniert wie ein Ternary Operator, aber für Typen.`,
                codeExample: `type IsString<T> = T extends string ? true : false;\n\ntype A = IsString<string>; // true\ntype B = IsString<number>; // false`
            },
            {
                id: 'ts-adv-6',
                title: 'Das "infer" Keyword',
                content: `# infer\nInnerhalb von Conditional Types erlaubt \`infer\` das Extrahieren von Typen. Z.B. den Rückgabetyp einer Funktion oder den Inhalt eines Arrays herausfinden.`,
                codeExample: `type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;\n\nfunction demo() { return 42; }\ntype DemoReturn = ReturnType<typeof demo>; // number`
            },
            {
                id: 'ts-adv-7',
                title: 'Template Literal Types',
                content: `# Template Literals\nErlaubt String-Manipulation auf Typ-Ebene.\n\nKombination von Strings zu neuen Typen.`,
                codeExample: `type Color = "red" | "blue";\ntype Quantity = "light" | "dark";\n\ntype Palette = \`\${Quantity}-\${Color}\`;\n// "light-red" | "light-blue" | "dark-red" | ...`
            }
        ],
        quiz: {
             id: 'q-ts-4',
             passingScorePercent: 80,
             rewardPoints: 500,
             questions: [
                 { id: '1', question: 'Was ist "T" in Generics?', options: ['Ein fixer Typ', 'Ein Platzhalter', 'Ein Fehler'], correctAnswerIndex: 1 },
                 { id: '2', question: 'Was macht Record<string, number>?', options: ['Objekt mit String Keys und Number Values', 'Ein Array', 'Ein String'], correctAnswerIndex: 0 },
                 { id: '3', question: 'Was ist der "Diskriminator" in Discriminated Unions?', options: ['Eine CSS Klasse', 'Ein gemeinsames Literal-Feld (z.B. kind)', 'Eine Funktion'], correctAnswerIndex: 1, explanation: 'Das Feld (oft "kind" oder "type") muss einen eindeutigen Literal-Typ haben, damit TS unterscheiden kann.' },
                 { id: '4', question: 'Wozu dient das Keyword "infer"?', options: ['Zum Importieren', 'Zum Extrahieren von Typen in Conditions', 'Zum Löschen'], correctAnswerIndex: 1 },
                 { id: '5', question: 'Was ergibt Pick<User, "id">?', options: ['User ohne id', 'Nur das Feld id vom User', 'Neuer User'], correctAnswerIndex: 1 },
                 { id: '6', question: 'Wie schränkt man Generics ein?', options: ['T implements X', 'T extends X', 'T equals X'], correctAnswerIndex: 1 }
             ]
        }
    },
    {
        id: 'ts-patterns',
        title: 'Design Patterns in TS',
        description: 'Klassische Patterns (GoF) modern in TypeScript implementiert.',
        difficulty: Difficulty.PRO,
        category: Category.TYPESCRIPT,
        lessons: [
            {
                id: 'ts-pat-1',
                title: 'Singleton Pattern',
                content: `# Singleton\nStellt sicher, dass eine Klasse nur eine Instanz hat.\n\nNutzung: Datenbank-Verbindungen, Logger, Config.\n\nIn TS: \`private constructor\` und \`static getInstance()\`.`,
                codeExample: `class Settings {\n  private static instance: Settings;\n  private constructor() {}\n  static get() {\n    if (!Settings.instance) Settings.instance = new Settings();\n    return Settings.instance;\n  }\n}`
            },
            {
                id: 'ts-pat-2',
                title: 'Factory Pattern',
                content: `# Factory\nErzeugt Objekte, ohne die genaue Klasse im Client offenzulegen.`,
                codeExample: `type LogType = 'file' | 'console';\n\nclass LoggerFactory {\n  static createLogger(type: LogType): Logger {\n    if (type === 'file') return new FileLogger();\n    return new ConsoleLogger();\n  }\n}`
            },
            {
                id: 'ts-pat-3',
                title: 'Observer Pattern',
                content: `# Observer\nEin Subjekt benachrichtigt Beobachter bei Änderungen. Basis für RxJS oder Event Listener.\n\nDefiniere ein Interface \`Observer\` mit einer \`update\` Methode.`,
                codeExample: `interface Observer { update(val: number): void }\n\nclass Subject {\n  private observers: Observer[] = [];\n  notify(val: number) { this.observers.forEach(o => o.update(val)); }\n}`
            },
            {
                id: 'ts-pat-4',
                title: 'Strategy Pattern',
                content: `# Strategy\nKapselt Algorithmen und macht sie austauschbar zur Laufzeit.\n\nNützlich z.B. für verschiedene Sortiermethoden oder Payment-Provider.`,
                codeExample: `interface PaymentStrategy { pay(amount: number): void }\n\nclass Paypal implements PaymentStrategy {\n  pay(amount: number) { console.log('Paypal', amount); }\n}\n\nclass Checkout {\n  constructor(private strategy: PaymentStrategy) {}\n  process(a: number) { this.strategy.pay(a); }\n}`
            },
            {
                id: 'ts-pat-5',
                title: 'Decorator Pattern',
                content: `# Decorator\nFügt Verhalten zu Klassen oder Methoden hinzu, ohne sie zu ändern. In TS experimentell (\`experimentalDecorators: true\`) oder via Stage-3 Standard.\n\nEs ist eine Funktion, die die Klasse/Methode wrappt.`,
                codeExample: `function Log(target: any, key: string, desc: PropertyDescriptor) {\n  const original = desc.value;\n  desc.value = function(...args: any[]) {\n    console.log("Call:", key);\n    return original.apply(this, args);\n  };\n}`
            },
            {
                id: 'ts-pat-6',
                title: 'Adapter Pattern',
                content: `# Adapter\nMacht inkompatible Schnittstellen kompatibel. "Wrapper" um eine alte Klasse, damit sie mit neuerem Code funktioniert.`,
                codeExample: `class OldSystem { specificRequest() { return "Old"; } }\n\nclass Adapter implements Target {\n  constructor(private old: OldSystem) {}\n  request() { return this.old.specificRequest(); }\n}`
            }
        ],
        quiz: {
             id: 'q-ts-5',
             passingScorePercent: 80,
             rewardPoints: 600,
             questions: [
                 { id: '1', question: 'Welches Pattern garantiert genau eine Instanz?', options: ['Prototype', 'Singleton', 'Builder'], correctAnswerIndex: 1 },
                 { id: '2', question: 'Welches Pattern kapselt austauschbare Algorithmen?', options: ['Strategy', 'Observer', 'Decorator'], correctAnswerIndex: 0 },
                 { id: '3', question: 'Was benötigt man für Decorators in TS (traditionell)?', options: ['experimentalDecorators: true', 'strict: false', 'Gar nichts'], correctAnswerIndex: 0 },
                 { id: '4', question: 'Wozu dient der Adapter?', options: ['Zum Löschen von Daten', 'Zum Verbinden inkompatibler Interfaces', 'Zum Erstellen von Singletons'], correctAnswerIndex: 1 },
                 { id: '5', question: 'Was ist ein privater Konstruktor?', options: ['Ein Fehler', 'Verhindert Instanziierung von außen (für Singleton)', 'Macht die Klasse schneller'], correctAnswerIndex: 1 }
             ]
        }
    }
];