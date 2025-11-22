import { Course, Difficulty, Category } from '../../types';

export const javaCourses: Course[] = [
    {
        id: 'java-basics',
        title: 'Java Fundamentals',
        description: 'Der solide Einstieg: Syntax, Datentypen, Speicherverwaltung und Kontrollstrukturen.',
        difficulty: Difficulty.BEGINNER,
        category: Category.JAVA,
        lessons: [
            { 
                id: 'j-1', 
                title: 'Hello World & Main', 
                content: '# Einstiegspunkt\nJede Java-Anwendung startet in der `main` Methode.\n\n- `public`: Zugriff von überall\n- `static`: Existiert ohne Objektinstanz\n- `void`: Kein Rückgabewert', 
                codeExample: 'public class App {\n    public static void main(String[] args) {\n        System.out.println("Hello Java");\n    }\n}' 
            },
            { 
                id: 'j-2', 
                title: 'Primitive Datentypen', 
                content: '# Primitive Typen\nJava hat 8 primitive Typen, die direkt im Stack gespeichert werden.\n\n- `int`: Ganzzahlen (32 Bit)\n- `double`: Fließkomma (64 Bit)\n- `boolean`: true/false\n- `char`: Einzelnes Zeichen (16 Bit Unicode)', 
                codeExample: 'int age = 25;\ndouble price = 19.99;\nboolean isActive = true;\nchar grade = \'A\';' 
            },
            { 
                id: 'j-3', 
                title: 'String Handling', 
                content: '# Strings\nStrings sind **keine** Primitiven, sondern Objekte. Sie sind unveränderlich (immutable).\n\nVergleiche Strings immer mit `.equals()`, niemals mit `==` (das vergleicht Speicheradressen!).', 
                codeExample: 'String s1 = "Hallo";\nString s2 = new String("Hallo");\n\n// FALSCH: if (s1 == s2)\n// RICHTIG: if (s1.equals(s2))' 
            },
            { 
                id: 'j-4', 
                title: 'Arrays', 
                content: '# Arrays\nArrays haben eine feste Größe, die bei der Erstellung festgelegt wird.\n\nIndex startet bei 0. Zugriff über `[]`.', 
                codeExample: 'int[] numbers = new int[5];\nnumbers[0] = 10;\n\n// Oder direkt:\nString[] fruits = {"Apfel", "Birne"};' 
            },
            { 
                id: 'j-5', 
                title: 'Kontrollstrukturen', 
                content: '# If, Switch & Loops\nStandard C-Style Syntax.\n\nSeit Java 12 gibt es auch "Switch Expressions" (verkürzte Schreibweise).', 
                codeExample: 'for (int i = 0; i < 5; i++) {\n    if (i % 2 == 0) System.out.println(i);\n}\n\n// Enhanced For-Loop\nfor (String fruit : fruits) { ... }' 
            },
            {
                id: 'j-6',
                title: 'Methoden',
                content: '# Methoden\nFunktionen innerhalb von Klassen.\n\nSignatur: `Modifizierer Rückgabetyp Name(Parameter)`.\n\nWenn kein Wert zurückkommt: `void`.',
                codeExample: 'public int add(int a, int b) {\n    return a + b;\n}'
            },
            {
                id: 'j-7',
                title: 'Scope & Block',
                content: '# Scope (Gültigkeitsbereich)\nVariablen existieren nur in dem Block `{ ... }`, in dem sie definiert wurden.\n\nKlassenvariablen (Felder) sind in der ganzen Klasse sichtbar.',
                codeExample: '{ \n    int x = 5;\n}\n// x ist hier nicht mehr verfügbar'
            },
            {
                id: 'j-8',
                title: 'Wrapper Klassen',
                content: '# Wrapper\nManchmal brauchen wir Primitive als Objekte (z.B. in Listen). Dafür gibt es Wrapper:\n\n- `int` -> `Integer`\n- `double` -> `Double`\n\nDas automatische Umwandeln heißt **Autoboxing**.',
                codeExample: 'Integer num = 5; // Autoboxing von int zu Integer'
            }
        ],
        quiz: {
            id: 'q-java-1',
            passingScorePercent: 70,
            rewardPoints: 200,
            questions: [
                { id: '1', question: 'Wie vergleicht man Strings korrekt?', options: ['s1 == s2', 's1.equals(s2)', 's1 = s2'], correctAnswerIndex: 1, explanation: '== vergleicht bei Objekten die Speicheradresse, nicht den Inhalt.' },
                { id: '2', question: 'Was ist String[] args?', options: ['Zufallszahlen', 'Kommandozeilen-Argumente', 'Ein Fehler'], correctAnswerIndex: 1 },
                { id: '3', question: 'Welcher Typ ist KEIN Primitiv?', options: ['int', 'boolean', 'String', 'double'], correctAnswerIndex: 2 },
                { id: '4', question: 'Was bedeutet "void"?', options: ['Nichts zurückgeben', 'Fehler', 'Variable ist leer'], correctAnswerIndex: 0 },
                { id: '5', question: 'Was ist Autoboxing?', options: ['Automatisches Speichern', 'Auto fahren', 'Konvertierung Primitiv zu Wrapper'], correctAnswerIndex: 2 }
            ]
        }
    },
    {
        id: 'java-oop',
        title: 'Objektorientierung Deep Dive',
        description: 'Vererbung, Polymorphismus, Abstraktion und Interfaces im Detail.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.JAVA,
        lessons: [
            {
                id: 'j-oop-1',
                title: 'Klassen & Objekte',
                content: '# Blueprint\nEine Klasse ist der Bauplan, das Objekt ist das Haus.\n\nMember-Variablen nennt man "Felder" oder "Attribute".',
                codeExample: 'class Car {\n    String color;\n    void drive() { }\n}\n\nCar myCar = new Car();'
            },
            {
                id: 'j-oop-2',
                title: 'Konstruktoren',
                content: '# Konstruktor\nSpezielle Methode, die beim `new` aufgerufen wird. Heißt genau wie die Klasse und hat keinen Rückgabetyp.',
                codeExample: 'class User {\n    String name;\n    User(String name) {\n        this.name = name;\n    }\n}'
            },
            {
                id: 'j-oop-3',
                title: 'Kapselung (Encapsulation)',
                content: '# Access Modifiers\nSchütze Daten vor direktem Zugriff.\n\n- `private`: Nur innerhalb der Klasse\n- `package-private` (default): Im selben Package\n- `protected`: + Subklassen\n- `public`: Überall\n\nNutze **Getter** und **Setter**.',
                codeExample: 'private int age;\npublic int getAge() { return age; }'
            },
            {
                id: 'j-oop-4',
                title: 'Vererbung',
                content: '# Extends\nEine Klasse kann von einer anderen erben ("is-a" Beziehung). Java erlaubt nur einfache Vererbung (nur eine Elternklasse).\n\nMit `super` greift man auf die Elternklasse zu.',
                codeExample: 'class Dog extends Animal {\n    void bark() { System.out.println("Wuff"); }\n}'
            },
            {
                id: 'j-oop-5',
                title: 'Polymorphismus: Overriding',
                content: '# Override\nEine Subklasse kann eine Methode der Elternklasse überschreiben (ändern).\n\nDie Annotation `@Override` hilft dem Compiler Fehler zu finden.',
                codeExample: '@Override\nvoid makeSound() {\n    System.out.println("Miau");\n}'
            },
            {
                id: 'j-oop-6',
                title: 'Polymorphismus: Overloading',
                content: '# Overloading\nGleicher Methodenname, aber unterschiedliche Parameter (Anzahl oder Typen). Das ist **kein** Überschreiben!',
                codeExample: 'void print(String s) { ... }\nvoid print(int i) { ... }'
            },
            {
                id: 'j-oop-7',
                title: 'Abstrakte Klassen',
                content: '# Abstract\nKlassen, von denen keine Instanz erzeugt werden kann. Dienen als Basis.\n\nKönnen `abstract` Methoden enthalten (ohne Body), die Subklassen implementieren **müssen**.',
                codeExample: 'abstract class Shape {\n    abstract double area();\n}'
            },
            {
                id: 'j-oop-8',
                title: 'Interfaces',
                content: '# Interface\nEin Vertrag, welche Methoden eine Klasse haben muss. Eine Klasse kann viele Interfaces implementieren (`implements`).\n\nAlle Methoden sind implizit public abstract (vor Java 8).',
                codeExample: 'interface Flyable {\n    void fly();\n}\nclass Bird implements Flyable { ... }'
            },
            {
                id: 'j-oop-9',
                title: 'Static',
                content: '# Static\nGehört zur Klasse, nicht zum Objekt. \n\n`static` Variablen werden von allen Instanzen geteilt. `static` Methoden können nicht auf `this` zugreifen.',
                codeExample: 'class MathUtils {\n    static final double PI = 3.14;\n}'
            },
            {
                id: 'j-oop-10',
                title: 'Final',
                content: '# Final\n- Variable: Wert nicht änderbar (Konstante)\n- Methode: Nicht überschreibbar\n- Klasse: Nicht vererbbar',
                codeExample: 'final int MAX_SPEED = 100;'
            }
        ],
        quiz: {
            id: 'q-java-2',
            passingScorePercent: 75,
            rewardPoints: 400,
            questions: [
                { id: '1', question: 'Welches Keyword nutzt man für Vererbung?', options: ['implements', 'extends', 'inherits', 'super'], correctAnswerIndex: 1 },
                { id: '2', question: 'Können statische Methoden auf Instanzvariablen zugreifen?', options: ['Ja', 'Nein', 'Nur wenn sie public sind'], correctAnswerIndex: 1, explanation: 'Nein, da static Methoden ohne Objektinstanz existieren.' },
                { id: '3', question: 'Was bedeutet @Override?', options: ['Methode wird überschrieben', 'Methode wird gelöscht', 'Methode ist überladen'], correctAnswerIndex: 0 },
                { id: '4', question: 'Wie viele Klassen kann man extenden?', options: ['Unendlich', 'Genau eine', 'Bis zu 5'], correctAnswerIndex: 1 },
                { id: '5', question: 'Was ist der Default Access Modifier?', options: ['public', 'private', 'package-private (kein Keyword)', 'protected'], correctAnswerIndex: 2 },
                { id: '6', question: 'Was bewirkt "final" bei einer Klasse?', options: ['Sie ist abstract', 'Man kann nicht von ihr erben', 'Sie hat keine Methoden'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'java-spring',
        title: 'Spring Boot Enterprise',
        description: 'Der Industriestandard: Dependency Injection, REST APIs, JPA und Architecture.',
        difficulty: Difficulty.PRO,
        category: Category.JAVA,
        lessons: [
            {
                id: 'sp-1',
                title: 'Was ist Spring Boot?',
                content: '# Spring Boot\nEin Framework, das auf Spring aufbaut und "Convention over Configuration" nutzt. Es beinhaltet einen eingebetteten Server (Tomcat), sodass man direkt eine JAR starten kann.',
                codeExample: '@SpringBootApplication\npublic class MyApp {\n    public static void main(String[] args) {\n        SpringApplication.run(MyApp.class, args);\n    }\n}'
            },
            {
                id: 'sp-2',
                title: 'Dependency Injection (DI)',
                content: '# Inversion of Control\nWir erstellen Objekte nicht mit `new`. Spring verwaltet sie als "Beans" im Application Context.\n\nWir nutzen `@Autowired` (oder besser Constructor Injection), um Abhängigkeiten zu erhalten.',
                codeExample: '@Service\nclass UserService { }\n\n@Controller\nclass UserController {\n    private final UserService service;\n    // Constructor Injection\n    public UserController(UserService service) {\n        this.service = service;\n    }\n}'
            },
            {
                id: 'sp-3',
                title: 'REST Controller',
                content: '# @RestController\nDefiniert einen Endpunkt für Web-Anfragen. Rückgabewerte werden automatisch zu JSON serialisiert (dank Jackson).',
                codeExample: '@RestController\n@RequestMapping("/api/users")\nclass UserController {\n    @GetMapping\n    public List<User> getAll() { ... }\n}'
            },
            {
                id: 'sp-4',
                title: 'PathVariables & RequestParams',
                content: '# Parameter lesen\n- `@PathVariable`: Teil der URL `/users/5`\n- `@RequestParam`: Query String `/users?role=admin`\n- `@RequestBody`: JSON Body bei POST/PUT',
                codeExample: '@GetMapping("/{id}")\npublic User get(@PathVariable Long id) { ... }'
            },
            {
                id: 'sp-5',
                title: 'Service Layer',
                content: '# @Service\nHier gehört die Business-Logik hin. Der Controller empfängt den Request, validiert ihn grob und ruft den Service auf.',
                codeExample: '@Service\npublic class UserService {\n    public void registerUser(String email) {\n        if (exists(email)) throw new RuntimeException();\n        repo.save(email);\n    }\n}'
            },
            {
                id: 'sp-6',
                title: 'JPA & Hibernate',
                content: '# Spring Data JPA\nORM (Object Relational Mapping). Java Klassen werden zu Datenbanktabellen.\n\nAnnotationen:\n- `@Entity`: Es ist eine Tabelle\n- `@Id`, `@GeneratedValue`: Primärschlüssel',
                codeExample: '@Entity\nclass User {\n    @Id @GeneratedValue\n    Long id;\n    String name;\n}'
            },
            {
                id: 'sp-7',
                title: 'Repositories',
                content: '# Repository Pattern\nInterfaces, die Datenbankzugriff erlauben. Spring generiert die Implementierung automatisch ("Magic")!',
                codeExample: 'interface UserRepository extends JpaRepository<User, Long> {\n    // Spring generiert die Query aus dem Methodennamen!\n    List<User> findByNameAndActiveTrue(String name);\n}'
            },
            {
                id: 'sp-8',
                title: 'DTO Pattern',
                content: '# Data Transfer Objects\nGib niemals deine Entity direkt nach außen! Nutze DTOs (einfache POJOs oder Records), um zu steuern, welche Daten gesendet/empfangen werden.',
                codeExample: 'public record UserDto(String name, String email) {}'
            },
            {
                id: 'sp-9',
                title: 'Exception Handling',
                content: '# @ControllerAdvice\nGlobales Fehlerhandling. Fängt Exceptions ab und wandelt sie in saubere HTTP Responses um.',
                codeExample: '@RestControllerAdvice\nclass ErrorHandler {\n    @ExceptionHandler(NotFoundException.class)\n    @ResponseStatus(HttpStatus.NOT_FOUND)\n    public String handle() { return "Nicht gefunden"; }\n}'
            },
            {
                id: 'sp-10',
                title: 'Configuration',
                content: '# application.properties\nZentrale Konfiguration (DB URL, Ports, Keys).\n\nZugriff im Code via `@Value("${my.prop}")`.',
                codeExample: 'server.port=8080\nspring.datasource.url=jdbc:h2:mem:testdb'
            }
        ],
        quiz: {
            id: 'q-java-3',
            passingScorePercent: 80,
            rewardPoints: 600,
            questions: [
                { id: '1', question: 'Was ist Dependency Injection?', options: ['Manuelles new()', 'Der Container injiziert Abhängigkeiten', 'Eine Datenbank'], correctAnswerIndex: 1 },
                { id: '2', question: 'Welche Annotation markiert eine JPA Entity?', options: ['@Table', '@Object', '@Entity'], correctAnswerIndex: 2 },
                { id: '3', question: 'Was macht @RestController?', options: ['Rendert HTML', 'Erstellt REST Endpunkte & JSON Responses', 'Verbindet zur DB'], correctAnswerIndex: 1 },
                { id: '4', question: 'Wo gehört Business Logik hin?', options: ['Controller', 'Repository', 'Service'], correctAnswerIndex: 2 },
                { id: '5', question: 'Was ist ein DTO?', options: ['Database Transfer Object', 'Data Transfer Object', 'Direct Table Object'], correctAnswerIndex: 1, explanation: 'Dient dem Transport von Daten zwischen Prozessen, ohne Entities direkt zu exponieren.' },
                { id: '6', question: 'Wie liest man einen JSON Body?', options: ['@RequestParam', '@PathVariable', '@RequestBody'], correctAnswerIndex: 2 }
            ]
        }
    },
    {
        id: 'java-streams',
        title: 'Java Streams API',
        description: 'Funktionale Programmierung in Java: Filter, Map, Reduce und Collectors.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.JAVA,
        lessons: [
            {
                id: 'j-str-1',
                title: 'Intro zu Streams',
                content: `# Java Streams\nEingeführt in Java 8. Erlaubt deklarative Datenverarbeitung auf Collections.\n\nNicht zu verwechseln mit I/O Streams. Ein Stream verändert die Quelle nicht.`,
                codeExample: `List<String> names = Arrays.asList("Max", "Anna", "Tim");\nnames.stream().forEach(System.out::println);`
            },
            {
                id: 'j-str-2',
                title: 'Filter',
                content: `# Filter\nElemente aussortieren, die eine Bedingung (Predicate) nicht erfüllen.\n\nLiefert einen neuen Stream zurück.`,
                codeExample: `names.stream()\n  .filter(s -> s.startsWith("A"))\n  .forEach(System.out::println);`
            },
            {
                id: 'j-str-3',
                title: 'Map',
                content: `# Map\nElemente transformieren. 1 Input -> 1 Output.\n\nz.B. String -> Integer (Länge).`,
                codeExample: `names.stream()\n  .map(String::toUpperCase)\n  .forEach(System.out::println);`
            },
            {
                id: 'j-str-4',
                title: 'FlatMap',
                content: `# FlatMap\n"Flachklopfen". Wenn die map-Funktion eine Liste/Stream zurückgibt, hat man Streams in Streams. FlatMap macht daraus einen einzigen flachen Stream.\n\n1 Input -> N Outputs.`,
                codeExample: `List<List<String>> nested = List.of(List.of("A"), List.of("B"));\n\n// Ohne flatMap: Stream<List<String>>\n// Mit flatMap: Stream<String>\nnested.stream().flatMap(List::stream)...`
            },
            {
                id: 'j-str-5',
                title: 'Collectors',
                content: `# Collect\nAm Ende der Pipeline muss das Ergebnis wieder in eine Collection umgewandelt werden (Terminal Operation).`,
                codeExample: `List<String> filtered = list.stream()\n  .filter(s -> s.length() > 3)\n  .collect(Collectors.toList());`
            },
            {
                id: 'j-str-6',
                title: 'Reduce',
                content: `# Reduce\nReduziert den Stream auf einen einzigen Wert (z.B. Summe).\n\nNimmt einen Startwert und eine Accumulator-Funktion.`,
                codeExample: `int sum = numbers.stream()\n  .reduce(0, (a, b) -> a + b);`
            },
            {
                id: 'j-str-7',
                title: 'Sorting & Matching',
                content: `# Sorted & Match\n- \`sorted()\`: Sortiert den Stream (natürlich oder mit Comparator)\n- \`anyMatch()\`, \`allMatch()\`: Prüfen Bedingungen (geben boolean zurück)`,
                codeExample: `boolean hasAdmin = users.stream().anyMatch(u -> u.isAdmin());`
            },
            {
                id: 'j-str-8',
                title: 'Primitive Streams',
                content: `# IntStream, LongStream\nUm Boxing-Overhead zu vermeiden, gibt es spezielle Streams für Primitive.\n\nSie bieten extra Methoden wie \`sum()\`, \`average()\`.`,
                codeExample: `IntStream.range(0, 10).sum(); // 45`
            }
        ],
        quiz: {
            id: 'q-java-4',
            passingScorePercent: 70,
            rewardPoints: 350,
            questions: [
                { id: '1', question: 'Wozu dient .map()?', options: ['Zum Filtern', 'Zum Transformieren (1 zu 1)', 'Zum Sortieren'], correctAnswerIndex: 1 },
                { id: '2', question: 'Was ist .collect()?', options: ['Intermediate Operation', 'Terminal Operation', 'Start Operation'], correctAnswerIndex: 1, explanation: 'Terminal Operations lösen die Verarbeitung des Streams erst aus.' },
                { id: '3', question: 'Was macht flatMap?', options: ['Macht die Erde flach', 'Kombiniert nested Streams zu einem Stream', 'Löscht Elemente'], correctAnswerIndex: 1 },
                { id: '4', question: 'Verändert ein Stream die Quell-Liste?', options: ['Ja', 'Nein', 'Manchmal'], correctAnswerIndex: 1 },
                { id: '5', question: 'Welcher Stream ist effizienter für Zahlen?', options: ['Stream<Integer>', 'IntStream', 'ListStream'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'java-concurrency',
        title: 'Multithreading & Concurrency',
        description: 'Threads, Synchronisation, Locks, Executors und moderne Concurrency.',
        difficulty: Difficulty.PRO,
        category: Category.JAVA,
        lessons: [
            {
                id: 'j-conc-1',
                title: 'Threads erstellen',
                content: `# Threads\nCode parallel ausführen.\n\nZwei Wege:\n1. Klasse \`Thread\` erweitern\n2. Interface \`Runnable\` implementieren (besser, da Java keine Mehrfachvererbung hat)\n\nStarten immer mit \`.start()\`.`,
                codeExample: `Thread t = new Thread(() -> {\n  System.out.println("Running async");\n});\nt.start();`
            },
            {
                id: 'j-conc-2',
                title: 'Synchronized',
                content: `# Synchronisation\nWenn mehrere Threads auf die gleiche Variable zugreifen, entstehen Race Conditions.\n\n\`synchronized\` sperrt (lockt) das Objekt für andere Threads.`,
                codeExample: `public synchronized void increment() {\n  count++;\n}`
            },
            {
                id: 'j-conc-3',
                title: 'Volatile',
                content: `# Volatile\nGarantie für Sichtbarkeit ("Visibility"). Verhindert, dass Threads Werte in ihrem CPU-Cache cachen.\n\nSorgt **nicht** für Atomicity (dafür braucht man synchronized oder Atomics).`,
                codeExample: `private volatile boolean running = true;`
            },
            {
                id: 'j-conc-4',
                title: 'Wait & Notify',
                content: `# Wait und Notify\nKlassische Kommunikation zwischen Threads.\n\n- \`wait()\`: Thread schläft und gibt Lock frei\n- \`notify()\`: Weckt einen wartenden Thread`,
                codeExample: `synchronized(lock) {\n  while(!ready) lock.wait();\n}`
            },
            {
                id: 'j-conc-5',
                title: 'Executor Service',
                content: `# Thread Pools\nThreads zu erstellen ist teuer. Pools nutzen Threads wieder.\n\nNiemals Threads manuell in einer Schleife starten! Nutze Executors.`,
                codeExample: `ExecutorService executor = Executors.newFixedThreadPool(10);\nexecutor.submit(() -> task());`
            },
            {
                id: 'j-conc-6',
                title: 'Atomic Variables',
                content: `# Atomic Classes\nThread-sichere Variablen (CAS - Compare And Swap) ohne schweres Locking.\n\nSehr schnell für Zähler.`,
                codeExample: `AtomicInteger count = new AtomicInteger(0);\ncount.incrementAndGet();`
            },
            {
                id: 'j-conc-7',
                title: 'Thread-Safe Collections',
                content: `# Concurrent Collections\nNutze niemals \`ArrayList\` oder \`HashMap\` in Multi-Threaded Umgebungen ohne Sync.\n\nBesser: \`ConcurrentHashMap\`, \`CopyOnWriteArrayList\`.`,
                codeExample: `Map<String, String> map = new ConcurrentHashMap<>();`
            },
            {
                id: 'j-conc-8',
                title: 'Completable Future',
                content: `# CompletableFuture\nModernes asynchrones Programmieren (Java 8+).\n\nErlaubt Chaining und Kombinieren von asynchronen Tasks (non-blocking).`,
                codeExample: `CompletableFuture.supplyAsync(() -> "Hello")\n  .thenApply(s -> s + " World")\n  .thenAccept(System.out::println);`
            }
        ],
        quiz: {
            id: 'q-java-5',
            passingScorePercent: 80,
            rewardPoints: 700,
            questions: [
                { id: '1', question: 'Wie startet man einen Thread korrekt?', options: ['.run()', '.start()', '.execute()'], correctAnswerIndex: 1 },
                { id: '2', question: 'Was macht "synchronized"?', options: ['Macht Code schneller', 'Sperrt den Block für andere Threads (Mutual Exclusion)', 'Startet einen neuen Thread'], correctAnswerIndex: 1 },
                { id: '3', question: 'Was garantiert "volatile"?', options: ['Atomicity', 'Visibility (Sichtbarkeit im Speicher)', 'Thread Safety'], correctAnswerIndex: 1 },
                { id: '4', question: 'Welche Map ist Thread-Safe?', options: ['HashMap', 'TreeMap', 'ConcurrentHashMap'], correctAnswerIndex: 2 },
                { id: '5', question: 'Warum ExecutorService statt new Thread()?', options: ['Ressourcen sparen (Pooling)', 'Weil new Thread veraltet ist', 'Ist es nicht'], correctAnswerIndex: 0 },
                { id: '6', question: 'Was ist eine Race Condition?', options: ['Ein Wettrennen', 'Fehler durch ungeordneten Zugriff mehrerer Threads', 'Zu wenig RAM'], correctAnswerIndex: 1 }
            ]
        }
    }
];