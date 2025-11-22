import { Course, Difficulty, Category } from '../../types';

export const cppCourses: Course[] = [
    {
        id: 'cpp-basics',
        title: 'C++ Grundlagen',
        description: 'Der Einstieg in die Systemprogrammierung: Syntax, Compiler, I/O und Referenzen.',
        difficulty: Difficulty.BEGINNER,
        category: Category.CPP,
        lessons: [
            { 
                id: 'c-1', 
                title: 'Hello World & Main', 
                content: '# Aufbau eines C++ Programms\nJedes C++ Programm startet in der `main` Funktion.\n\nWir nutzen `#include <iostream>` für Ein-/Ausgabe.', 
                codeExample: '#include <iostream>\n\nint main() {\n    std::cout << "Hello World" << std::endl;\n    return 0;\n}' 
            },
            { 
                id: 'c-2', 
                title: 'Variablen & Strenge Typisierung', 
                content: '# Datentypen\nC++ ist statisch typisiert.\n\n- `int`, `float`, `double`\n- `char` (ein Zeichen)\n- `bool` (true/false)\n- `auto` (Typinferenz seit C++11)', 
                codeExample: 'int score = 100;\ndouble pi = 3.14159;\nauto active = true; // wird zu bool' 
            },
            { 
                id: 'c-3', 
                title: 'Input & Output', 
                content: '# cin & cout\nWir nutzen den Stream-Operator `<<` für Ausgabe und `>>` für Eingabe.\n\n`std::endl` fügt einen Zeilenumbruch ein und flusht den Buffer.', 
                codeExample: 'int age;\nstd::cout << "Alter: ";\nstd::cin >> age;' 
            },
            { 
                id: 'c-4', 
                title: 'Kontrollstrukturen', 
                content: '# If & Switch\nStandard C-Syntax.\n\nWichtig: Bedingungen in `if` müssen in Klammern `()` stehen.', 
                codeExample: 'if (score > 90) {\n    std::cout << "Highscore!";\n} else {\n    std::cout << "Game Over";\n}' 
            },
            { 
                id: 'c-5', 
                title: 'Funktionen', 
                content: '# Funktionen\nMüssen deklariert werden, bevor sie aufgerufen werden (oder via Prototyp).\n\nRückgabetyp `void` bedeutet "kein Rückgabewert".', 
                codeExample: 'int add(int a, int b) {\n    return a + b;\n}' 
            },
            { 
                id: 'c-6', 
                title: 'Referenzen', 
                content: '# Referenzen (&)\nEin Alias für eine existierende Variable. Wichtig, um Kopien bei Funktionsaufrufen zu vermeiden ("Pass by Reference").\n\nIm Gegensatz zu Pointern können Referenzen nicht null sein.', 
                codeExample: 'void swap(int &a, int &b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}' 
            },
            { 
                id: 'c-7', 
                title: 'Pointer Intro', 
                content: '# Pointer (*)\nSpeichern Speicheradressen.\n- `&x` (Adresse von x)\n- `*p` (Dereferenzierung: Wert an der Adresse)\n- `nullptr` (Null-Pointer in modernem C++)', 
                codeExample: 'int x = 10;\nint* ptr = &x;\n*ptr = 20; // Ändert x auf 20' 
            },
            { 
                id: 'c-8', 
                title: 'Arrays', 
                content: '# C-Style Arrays\nFeste Größe, Speicher direkt hintereinander.\n\nAchtung: Keine Boundary-Checks (Gefahr von Buffer Overflows)!', 
                codeExample: 'int numbers[5] = {1, 2, 3, 4, 5};\nstd::cout << numbers[0];' 
            },
            { 
                id: 'c-9', 
                title: 'std::string', 
                content: '# Strings\nNutze in C++ immer `std::string` statt C-Style `char*` Arrays. Sie verwalten Speicher automatisch und bieten Hilfsmethoden.', 
                codeExample: '#include <string>\nstd::string name = "Max";\nname += " Mustermann";' 
            },
            { 
                id: 'c-10', 
                title: 'Namespaces', 
                content: '# Namensräume\nVerhindern Namenskonflikte.\n`std` ist der Standard-Namespace.\n\nMan kann `using namespace std;` nutzen, sollte es aber in Header-Dateien vermeiden.', 
                codeExample: 'namespace Game {\n    int score = 0;\n}\n// Zugriff\nGame::score = 10;' 
            }
        ],
        quiz: {
            id: 'q-cpp-1',
            passingScorePercent: 70,
            rewardPoints: 200,
            questions: [
                { id: '1', question: 'Was ist "cout"?', options: ['Ein Befehl zum Zählen', 'Standard Output Stream', 'Variable'], correctAnswerIndex: 1 },
                { id: '2', question: 'Was speichert ein Pointer?', options: ['Den Wert direkt', 'Eine Speicheradresse', 'Eine Referenz'], correctAnswerIndex: 1 },
                { id: '3', question: 'Was ist der Unterschied zwischen Referenz und Pointer?', options: ['Referenzen können null sein', 'Pointer müssen initialisiert werden', 'Referenzen können nicht null sein und nicht "re-seated" werden'], correctAnswerIndex: 2 },
                { id: '4', question: 'Was macht "auto"?', options: ['Automatisches Speichern', 'Typinferenz (Compiler errät Typ)', 'Auto fahren'], correctAnswerIndex: 1 },
                { id: '5', question: 'Wie beendet man die main Funktion erfolgreich?', options: ['return 1;', 'return true;', 'return 0;'], correctAnswerIndex: 2 },
                { id: '6', question: 'Warum std::string statt char*?', options: ['Ist schneller', 'Automatisches Speichermanagement & sicherer', 'Ist bunter'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'cpp-oop',
        title: 'OOP in C++',
        description: 'Klassen, Vererbung, Polymorphismus und Operator Overloading.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.CPP,
        lessons: [
            {
                id: 'cpp-oop-1',
                title: 'Klassen & Objekte',
                content: '# Class\nDefinition von Datentypen. Standardmäßig ist in `class` alles `private` (in `struct` alles `public`).\n\nMethoden werden oft in der Klasse deklariert und außerhalb definiert.',
                codeExample: 'class Player {\npublic:\n    void heal();\nprivate:\n    int health;\n};'
            },
            {
                id: 'cpp-oop-2',
                title: 'Header vs Source',
                content: '# Trennung\n- `.h` / `.hpp`: Deklarationen (Interface)\n- `.cpp`: Implementierung\n\nVerhindert Zirkelbezüge und beschleunigt Kompilierung.',
                codeExample: '// Player.cpp\n#include "Player.h"\nvoid Player::heal() { health = 100; }'
            },
            {
                id: 'cpp-oop-3',
                title: 'Konstruktor & Initializer List',
                content: '# Init List\nEffizienter Weg, Member zu initialisieren, bevor der Konstruktor-Body läuft. Pflicht für Referenzen oder Konstanten.',
                codeExample: 'class Point {\n    int x, y;\npublic:\n    Point(int a, int b) : x(a), y(b) {}\n};'
            },
            {
                id: 'cpp-oop-4',
                title: 'Destruktor',
                content: '# ~Destruktor\nWird aufgerufen, wenn das Objekt zerstört wird (Out of Scope oder `delete`).\n\nWichtig zum Aufräumen von Ressourcen (z.B. Speicher freigeben, Dateien schließen).',
                codeExample: '~Player() {\n    delete[] inventory;\n}'
            },
            {
                id: 'cpp-oop-5',
                title: 'Vererbung',
                content: '# Inheritance\nC++ unterstützt `public`, `protected` und `private` Vererbung. Meistens nutzt man `public`.\n\nC++ erlaubt Mehrfachvererbung (Vorsicht!).',
                codeExample: 'class Enemy : public Entity {\n    // Erbt alle public/protected Member von Entity\n};'
            },
            {
                id: 'cpp-oop-6',
                title: 'Polymorphismus & Virtual',
                content: '# Virtual\nDamit eine Methode überschrieben werden kann (`override`) und zur Laufzeit die richtige Version aufgerufen wird (Dynamic Dispatch), muss sie `virtual` sein.',
                codeExample: 'class Base { virtual void foo(); };\nclass Derived : public Base { void foo() override; };'
            },
            {
                id: 'cpp-oop-7',
                title: 'Abstrakte Klassen',
                content: '# Pure Virtual\nEine Funktion `= 0` macht die Klasse abstrakt. Man kann keine Instanz davon erstellen. Das entspricht einem Interface.',
                codeExample: 'class Shape {\npublic:\n    virtual float area() = 0;\n};'
            },
            {
                id: 'cpp-oop-8',
                title: 'Static Member',
                content: '# Static\n`static` Variablen existieren nur einmal pro Klasse, nicht pro Objekt. `static` Methoden können nur auf `static` Variablen zugreifen.',
                codeExample: 'class User {\n    static int count;\n};'
            },
            {
                id: 'cpp-oop-9',
                title: 'Const Correctness',
                content: '# Const Methods\nMarkiere Methoden, die das Objekt nicht verändern, als `const`. Das erlaubt Aufrufe auf konstanten Objekten.',
                codeExample: 'int getHealth() const {\n    return health;\n    // health = 10; -> Compiler Fehler\n}'
            },
            {
                id: 'cpp-oop-10',
                title: 'Operator Overloading',
                content: '# Operatoren\nDu kannst definieren, wie `+`, `-`, `==` etc. für deine Klasse funktionieren.',
                codeExample: 'Vector operator+(const Vector& other) {\n    return Vector(x + other.x, y + other.y);\n}'
            }
        ],
        quiz: {
            id: 'q-cpp-2',
            passingScorePercent: 75,
            rewardPoints: 400,
            questions: [
                { id: '1', question: 'Was macht der Destruktor?', options: ['Erstellt das Objekt', 'Räumt auf, wenn Objekt zerstört wird', 'Kopiert Daten'], correctAnswerIndex: 1 },
                { id: '2', question: 'Wozu dient "virtual"?', options: ['Für virtuelle Realität', 'Ermöglicht Polymorphismus (Überschreiben)', 'Macht Methoden schneller'], correctAnswerIndex: 1 },
                { id: '3', question: 'Was ist eine Initializer List?', options: ['Eine Einkaufsliste', 'Initialisiert Member vor dem Konstruktor-Body', 'Ein Array'], correctAnswerIndex: 1 },
                { id: '4', question: 'Was bedeutet "const" hinter einer Methode?', options: ['Methode gibt Konstante zurück', 'Methode verändert das Objekt nicht', 'Methode ist privat'], correctAnswerIndex: 1 },
                { id: '5', question: 'Wie definiert man eine rein virtuelle Funktion (Interface)?', options: ['virtual void x() = null;', 'virtual void x() = 0;', 'abstract void x();'], correctAnswerIndex: 1 },
                { id: '6', question: 'Was ist der Unterschied zwischen struct und class in C++?', options: ['Structs sind auf dem Stack', 'Struct Member sind default public, Class default private', 'Keiner'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'cpp-memory',
        title: 'Memory Management & RAII',
        description: 'Stack vs Heap, Smart Pointers und Move Semantics meistern.',
        difficulty: Difficulty.PRO,
        category: Category.CPP,
        lessons: [
            {
                id: 'cpp-mem-1',
                title: 'Stack vs Heap',
                content: `# Speicherbereiche\n\n**Stack:** Schnell, automatisch verwaltet. Variablen werden am Ende des Scopes \`{}\` gelöscht.\n\n**Heap:** Groß, manuell verwaltet. Lebt bis es explizit gelöscht wird.`,
                codeExample: `void func() {\n  int stackVar = 10; // Stack\n  int* heapVar = new int(10); // Heap\n}`
            },
            {
                id: 'cpp-mem-2',
                title: 'New & Delete',
                content: `# Raw Pointers\nHistorisch: \`new\` reserviert, \`delete\` gibt frei.\n\n**Gefahr:** Memory Leaks, wenn \`delete\` vergessen wird oder eine Exception fliegt. Nutze in modernem C++ fast nur noch Smart Pointer!`,
                codeExample: `int* arr = new int[100];\n// ...\ndelete[] arr; // Array delete wichtig!`
            },
            {
                id: 'cpp-mem-3',
                title: 'RAII Pattern',
                content: `# RAII\n**Resource Acquisition Is Initialization**.\nDas wichtigste Idiom in C++.\n\nRessourcen (Speicher, Dateien, Locks) werden im Konstruktor belegt und im Destruktor freigegeben. Da Destruktoren automatisch aufgerufen werden, gibt es keine Leaks.`,
                codeExample: `class FileHandler {\n    FileHandler() { file.open(); }\n    ~FileHandler() { file.close(); }\n};`
            },
            {
                id: 'cpp-mem-4',
                title: 'Unique Pointer',
                content: `# std::unique_ptr\nBesitzt ein Objekt exklusiv. Kann nicht kopiert, nur bewegt (moved) werden.\n\nLöscht das Objekt automatisch, wenn der Pointer out-of-scope geht.`,
                codeExample: `#include <memory>\nauto p = std::make_unique<int>(5);\n// auto p2 = p; // Fehler! Kopieren verboten`
            },
            {
                id: 'cpp-mem-5',
                title: 'Shared Pointer',
                content: `# std::shared_ptr\nNutzt Reference Counting. Mehrere Pointer teilen sich ein Objekt. Erst wenn der *letzte* Pointer geht, wird gelöscht.\n\nKleiner Performance-Overhead.`,
                codeExample: `auto p1 = std::make_shared<int>(10);\nauto p2 = p1; // Ref-Count = 2`
            },
            {
                id: 'cpp-mem-6',
                title: 'Weak Pointer',
                content: `# std::weak_ptr\nBricht zyklische Referenzen bei Shared Pointern (A zeigt auf B, B auf A -> Memory Leak).\n\nBeobachtet das Objekt nur, besitzt es nicht.`,
                codeExample: `std::weak_ptr<int> wp = sp;\nif (auto locked = wp.lock()) {\n    // Sicherer Zugriff\n}`
            },
            {
                id: 'cpp-mem-7',
                title: 'Move Semantics',
                content: `# Move Semantics (C++11)\nStatt teure Deep-Copies zu machen (z.B. einen riesigen Vektor kopieren), werden Ressourcen "gestohlen".\n\nNutzt R-Value Referenzen (\`&&\`) und \`std::move\`.`,
                codeExample: `std::vector<int> v1 = hugeVector;\nstd::vector<int> v2 = std::move(v1);\n// v1 ist jetzt leer, v2 hat die Daten (Zeiger wurde nur umgebogen)`
            },
            {
                id: 'cpp-mem-8',
                title: 'Rule of Five',
                content: `# Die Regel der 5\nWenn du einen Destruktor implementierst, brauchst du wahrscheinlich auch:\n1. Copy Konstruktor\n2. Copy Assignment Operator\n3. Move Konstruktor\n4. Move Assignment Operator`,
                codeExample: `class Buffer {\n  ~Buffer(); // Destruktor\n  Buffer(const Buffer&); // Copy\n  Buffer(Buffer&&); // Move\n};`
            }
        ],
        quiz: {
            id: 'q-cpp-3',
            passingScorePercent: 80,
            rewardPoints: 600,
            questions: [
                { id: '1', question: 'Was ist ein Memory Leak?', options: ['Zu wenig RAM', 'Speicher wird reserviert aber nicht freigegeben', 'Festplatte voll'], correctAnswerIndex: 1 },
                { id: '2', question: 'Welches Pattern löst Ressourcen-Probleme automatisch?', options: ['Singleton', 'RAII', 'Factory'], correctAnswerIndex: 1, explanation: 'Resource Acquisition Is Initialization bindet Ressourcen an die Lebenszeit von Objekten.' },
                { id: '3', question: 'Welchen Smart Pointer nutzt man standardmäßig?', options: ['unique_ptr', 'shared_ptr', 'weak_ptr'], correctAnswerIndex: 0, explanation: 'Unique Ptr ist der Standard: Schnell und sicher. Shared nur nutzen, wenn Besitz geteilt werden muss.' },
                { id: '4', question: 'Was macht std::move?', options: ['Verschiebt Datei', 'Konvertiert zu R-Value (ermöglicht Move)', 'Löscht Objekt'], correctAnswerIndex: 1 },
                { id: '5', question: 'Was passiert bei delete[]?', options: ['Löscht einen Zeiger', 'Löscht ein Array und ruft Destruktoren für alle Elemente auf', 'Löscht nur das erste Element'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'cpp-stl',
        title: 'STL & Modern C++',
        description: 'Vektoren, Maps, Algorithmen, Lambdas und moderne Features.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.CPP,
        lessons: [
            {
                id: 'stl-1',
                title: 'Container Übersicht',
                content: `# STL Container\nStandard Template Library.\n\n- Sequenziell: \`vector\`, \`list\`, \`deque\`\n- Assoziativ: \`map\`, \`set\`\n- Unordered (Hash): \`unordered_map\``,
                codeExample: '#include <vector>\n#include <map>'
            },
            {
                id: 'stl-2',
                title: 'std::vector',
                content: `# Vector\nEin dynamisches Array. Der wichtigste Container in C++.\n- Schneller Zugriff per Index O(1)\n- Elemente liegen im Speicher hintereinander (Cache Friendly)\n- \`push_back\` fügt am Ende an`,
                codeExample: 'std::vector<int> v = {1, 2, 3};\nv.push_back(4);'
            },
            {
                id: 'stl-3',
                title: 'Map vs Unordered Map',
                content: `# Maps\nKey-Value Speicher.\n\n- \`std::map\`: Sortiert (Baumstruktur), O(log n)\n- \`std::unordered_map\`: Unsortiert (Hashmap), O(1) im Durchschnitt`,
                codeExample: 'std::map<string, int> scores;\nscores["Max"] = 100;'
            },
            {
                id: 'stl-4',
                title: 'Iteratoren',
                content: `# Iteratoren\nObjekte, die Container durchlaufen (wie Pointer). Jede STL Klasse bietet \`.begin()\` und \`.end()\`.`,
                codeExample: 'for(auto it = v.begin(); it != v.end(); ++it) {\n    std::cout << *it;\n}'
            },
            {
                id: 'stl-5',
                title: 'Algorithmen',
                content: `# <algorithm>\nMächtige Funktionen für Container.\n- \`std::sort\`\n- \`std::find\`\n- \`std::transform\``,
                codeExample: 'std::sort(v.begin(), v.end());\nif (std::find(v.begin(), v.end(), 5) != v.end()) { ... }'
            },
            {
                id: 'stl-6',
                title: 'Lambdas',
                content: `# Lambda Funktionen\nAnonyme Funktionen, oft für Algorithmen genutzt.\n\nSyntax: \`[Capture](Params) { Body }\``,
                codeExample: 'std::for_each(v.begin(), v.end(), [](int n) {\n    std::cout << n << " ";\n});'
            },
            {
                id: 'stl-7',
                title: 'Optional & Variant',
                content: `# Modern Types (C++17)\n- \`std::optional\`: Kann einen Wert haben oder leer sein (besser als null/Magic Numbers).\n- \`std::variant\`: Type-Safe Union (kann Int ODER String sein).`,
                codeExample: 'std::optional<int> findId() {\n    return std::nullopt; // leer\n}'
            },
            {
                id: 'stl-8',
                title: 'Auto & Range-Based Loop',
                content: `# Syntax Sugar\nDie modernste Art zu iterieren.`,
                codeExample: 'for (const auto& item : container) {\n    std::cout << item;\n}'
            }
        ],
        quiz: {
            id: 'q-cpp-4',
            passingScorePercent: 75,
            rewardPoints: 350,
            questions: [
                { id: '1', question: 'Welcher Container ist meistens die beste Wahl?', options: ['std::list', 'std::vector', 'std::deque'], correctAnswerIndex: 1, explanation: 'Vektoren sind Cache-freundlich und schnell.' },
                { id: '2', question: 'Was ist der Unterschied zwischen map und unordered_map?', options: ['Map ist sortiert, Unordered nicht', 'Unordered ist langsamer', 'Gibt keinen'], correctAnswerIndex: 0 },
                { id: '3', question: 'Wozu dient [ ] in einem Lambda?', options: ['Array Zugriff', 'Capture Clause (Zugriff auf äußere Variablen)', 'Parameter'], correctAnswerIndex: 1 },
                { id: '4', question: 'Was ist std::optional?', options: ['Eine Option im Menü', 'Ein Wrapper für Werte, die fehlen können', 'Ein Pointer'], correctAnswerIndex: 1 },
                { id: '5', question: 'Was repräsentiert iterator.end()?', options: ['Das letzte Element', 'Das Element NACH dem letzten Element', 'Null'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'cpp-game',
        title: 'Game Dev & Performance',
        description: 'Architekturmuster für Spiele: Game Loop, Pooling und Datenorientierung.',
        difficulty: Difficulty.PRO,
        category: Category.CPP,
        lessons: [
            {
                id: 'gd-1',
                title: 'The Game Loop',
                content: `# Game Loop\nSpiele sind Endlosschleifen.\n\n1. **Input** verarbeiten\n2. **Update** (Physik, KI, Logik)\n3. **Render** (Zeichnen)\n\nZiel: Konstante 60 FPS (oder mehr).`,
                codeExample: 'while (gameRunning) {\n    processInput();\n    update();\n    render();\n}'
            },
            {
                id: 'gd-2',
                title: 'Delta Time',
                content: `# Frame Unabhängigkeit\nNicht jeder PC ist gleich schnell. Damit Spielfiguren sich immer gleich schnell bewegen, multiplizieren wir Bewegungen mit \`deltaTime\` (Zeit seit dem letzten Frame).`,
                codeExample: 'position.x += speed * deltaTime;'
            },
            {
                id: 'gd-3',
                title: 'Object Pooling',
                content: `# Speicher Performance\n\`new\` und \`delete\` sind langsam. In Spielen (z.B. Kugeln) oft tödlich für die Framerate.\n\n**Lösung:** Pooling. Objekte wiederverwenden statt zerstören/erstellen.`,
                codeExample: 'Bullet* b = pool.get(); // Nimm inaktives Objekt\n// ...\nb->setActive(false); // "Löschen" heißt nur deaktivieren'
            },
            {
                id: 'gd-4',
                title: 'Data Locality',
                content: `# CPU Cache\nCPUs laden Daten in "Cache Lines". Wenn Daten verstreut im RAM liegen (Pointer Chasing), wartet die CPU.\n\nArray-Strukturen (Contiguous Memory) sind viel schneller als Listen von Pointern.`,
                codeExample: '// Schlecht: vector<Entity*> entities\n// Gut: vector<Entity> entities'
            },
            {
                id: 'gd-5',
                title: 'ECS (Entity Component System)',
                content: `# ECS Architektur\nStatt tiefer Vererbungshierarchien (\`class Orc : public Enemy : public Actor ...\`) nutzt man Komposition.\n\n- **Entity**: Nur eine ID\n- **Component**: Nur Daten (Health, Position)\n- **System**: Nur Logik (MovementSystem iteriert über alle Position+Velocity Components).`,
                codeExample: 'struct Position { float x, y; };\nstruct Velocity { float dx, dy; };\n// System updated alle Positionen basierend auf Velocity'
            },
            {
                id: 'gd-6',
                title: 'Bitwise Flags',
                content: `# Bitmasken\nEffizientes Speichern von Zuständen. Ein Integer kann 32 Booleans speichern.\n\nNutzung: Kollisions-Layer, Status-Effekte.`,
                codeExample: 'const int FLYING = 1 << 0; // 0001\nconst int INVISIBLE = 1 << 1; // 0010\n\nstate |= FLYING; // Setzen\nif (state & FLYING) // Prüfen'
            },
            {
                id: 'gd-7',
                title: 'Spatial Partitioning',
                content: `# Kollisionsoptimierung\nJedes Objekt mit jedem zu prüfen ist O(n^2). Zu langsam!\n\nNutze **Quadtrees** oder **Grids**, um nur Objekte in der Nähe zu prüfen.`,
                codeExample: '// Prüfe nur Objekte im gleichen Grid-Sektor'
            },
            {
                id: 'gd-8',
                title: 'Profiling',
                content: `# Messen statt Raten\nOptimiere niemals blind ("Premature Optimization"). Nutze Profiler, um "Hotspots" zu finden.\n\nDie 80/20 Regel: 80% der Zeit wird in 20% des Codes verbracht.`,
                codeExample: 'Timer t; \nupdatePhysics(); \ncout << t.elapsed();'
            }
        ],
        quiz: {
            id: 'q-cpp-5',
            passingScorePercent: 80,
            rewardPoints: 600,
            questions: [
                { id: '1', question: 'Warum nutzt man Delta Time?', options: ['Für Zeitlupen', 'Damit das Spiel auf allen PCs gleich schnell läuft', 'Für die Uhrzeit'], correctAnswerIndex: 1 },
                { id: '2', question: 'Was ist Object Pooling?', options: ['Objekte schwimmen lassen', 'Wiederverwendung statt new/delete', 'Mehrere Objekte verschmelzen'], correctAnswerIndex: 1 },
                { id: '3', question: 'Warum ist Data Locality wichtig?', options: ['Spart Festplattenplatz', 'Nutzt den CPU Cache effizient (weniger Cache Misses)', 'Sieht schöner aus'], correctAnswerIndex: 1 },
                { id: '4', question: 'Was ist ECS?', options: ['Entity Component System', 'Extra Cool Stuff', 'Error Checking System'], correctAnswerIndex: 0 },
                { id: '5', question: 'Wofür nutzt man Bit Flags?', options: ['Grafikberechnung', 'Effizientes Speichern mehrerer Zustände in einer Zahl', 'Verschlüsselung'], correctAnswerIndex: 1 },
                { id: '6', question: 'Was ist die "Golden Rule" der Optimierung?', options: ['Alles in Assembler schreiben', 'Messen (Profilen) statt Raten', 'Keine Klassen nutzen'], correctAnswerIndex: 1 }
            ]
        }
    }
];