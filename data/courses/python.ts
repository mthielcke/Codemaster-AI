import { Course, Difficulty, Category } from '../../types';

export const pythonCourses: Course[] = [
    {
        id: 'py-basics',
        title: 'Python Einstieg',
        description: 'Syntax, Datenstrukturen, Schleifen und Module.',
        difficulty: Difficulty.BEGINNER,
        category: Category.PYTHON,
        lessons: [
            { id: 'py-1', title: 'Hello World & Syntax', content: '# Hello Python\nPython ist bekannt für lesbaren Code und verwendet Einrückungen (Indentation) statt Klammern für Code-Blöcke.', codeExample: 'print("Hello World")\nif True:\n    print("Eingerückt!")' },
            { id: 'py-2', title: 'Variablen & Typen', content: '# Dynamische Typisierung\nKeine Typdeklaration nötig. Python erkennt, ob es ein Integer, Float oder String ist.', codeExample: 'x = 5\nprice = 19.99\nname = "Anna"' },
            { id: 'py-3', title: 'Listen', content: '# Listen\nListen sind geordnete, veränderbare Sammlungen. Sie können verschiedene Datentypen enthalten.', codeExample: 'items = [1, "Apfel", 3.5]\nitems.append("Banane")\nprint(items[0]) # 1' },
            { id: 'py-4', title: 'Dictionaries', content: '# Dictionaries\nKey-Value Paare (ähnlich wie JSON Objekte oder Maps). Zugriff erfolgt über den Key.', codeExample: 'user = {"name": "Tom", "age": 30}\nprint(user["name"])\nuser["city"] = "Berlin"' },
            { id: 'py-5', title: 'Kontrollstrukturen', content: '# If, Elif, Else\nEntscheidungen treffen.\n\n# Loops\n`for` iteriert über Sequenzen, `while` läuft solange eine Bedingung wahr ist.', codeExample: 'if x > 10:\n    print("Groß")\n\nfor i in range(5):\n    print(i)' },
            { id: 'py-6', title: 'Funktionen', content: '# Def\nFunktionen werden mit `def` definiert. Sie können Parameter und Rückgabewerte haben.', codeExample: 'def greet(name, shout=False):\n    msg = f"Hi {name}"\n    return msg.upper() if shout else msg' },
            { id: 'py-7', title: 'Sets & Tuples', content: '# Tuples\nWie Listen, aber unveränderbar (immutable). `(1, 2)`\n\n# Sets\nUngeordnete Sammlungen ohne Duplikate. `{1, 2, 3}`', codeExample: 'coords = (10, 20)\n# coords[0] = 5 -> Error!\n\nunique_ids = {1, 2, 2, 3} # {1, 2, 3}' },
            { id: 'py-8', title: 'Error Handling', content: '# Try & Except\nFange Fehler ab, damit das Programm nicht abstürzt.', codeExample: 'try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Nicht durch Null teilen!")' },
            { id: 'py-9', title: 'Module & Imports', content: '# Module\nNutze Code aus anderen Dateien oder der Standardbibliothek.', codeExample: 'import math\nprint(math.sqrt(16))\n\nfrom datetime import datetime\nprint(datetime.now())' },
            { id: 'py-10', title: 'File I/O', content: '# Dateien lesen/schreiben\nDer `with` Context Manager schließt die Datei automatisch.', codeExample: 'with open("test.txt", "w") as f:\n    f.write("Hallo Datei")' }
        ],
        quiz: {
            id: 'q-py-1',
            passingScorePercent: 70,
            rewardPoints: 200,
            questions: [
                { id: '1', question: 'Wie definiert man eine Funktion?', options: ['func name()', 'def name():', 'function name{}', 'void name()'], correctAnswerIndex: 1 },
                { id: '2', question: 'Was unterscheidet ein Tuple von einer Liste?', options: ['Tuples sind schneller', 'Tuples sind unveränderbar (immutable)', 'Tuples können nur Zahlen speichern'], correctAnswerIndex: 1 },
                { id: '3', question: 'Welches Keyword fängt Fehler ab?', options: ['catch', 'rescue', 'except', 'error'], correctAnswerIndex: 2 },
                { id: '4', question: 'Was gibt range(3) zurück (konzeptionell)?', options: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3'], correctAnswerIndex: 1 },
                { id: '5', question: 'Wie fügt man einer Liste ein Element hinzu?', options: ['.push()', '.add()', '.append()', '.insert()'], correctAnswerIndex: 2 },
                { id: '6', question: 'Was ist ein Dictionary?', options: ['Eine Liste', 'Ein Key-Value Speicher', 'Ein Modul'], correctAnswerIndex: 1 }
            ]
        }
    },
    {
        id: 'py-data',
        title: 'Data Science mit Pandas',
        description: 'Datenanalyse, DataFrames, Visualisierung und Cleaning.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.PYTHON,
        lessons: [
            {
                id: 'py-ds-1',
                title: 'Intro zu Pandas',
                content: `# Pandas\nDie wichtigste Bibliothek für Datenanalyse in Python. Basiert auf NumPy.\n\nZentrale Datenstruktur: **DataFrame** (Tabelle) und **Series** (Spalte).`,
                codeExample: `import pandas as pd\n\ndata = {'Name': ['Tom', 'Jerry'], 'Age': [20, 22]}\ndf = pd.DataFrame(data)\nprint(df)`
            },
            {
                id: 'py-ds-2',
                title: 'Daten laden und inspizieren',
                content: `# CSV Lesen\nPandas macht es einfach, Daten zu importieren.\n\n- \`read_csv()\`\n- \`head()\` (erste Zeilen)\n- \`info()\` (Datentypen und Speicher)`,
                codeExample: `df = pd.read_csv('data.csv')\nprint(df.head())\nprint(df.describe())`
            },
            {
                id: 'py-ds-3',
                title: 'Selektion und Filter',
                content: `# Daten Filtern\nZugriff auf Spalten und Zeilen.\n\n- \`df['col']\` für Spalte\n- \`df[df['age'] > 18]\` für Filter (Boolean Indexing)`,
                codeExample: `adults = df[df['Age'] >= 18]\nnames = df[['Name', 'Age']]`
            },
            {
                id: 'py-ds-4',
                title: 'Datenbereinigung (Cleaning)',
                content: `# Cleaning\nUmgang mit fehlenden Werten (NaN) und Duplikaten.\n\n- \`dropna()\` (Zeilen löschen)\n- \`fillna(0)\` (Werte auffüllen)\n- \`drop_duplicates()\``,
                codeExample: `clean_df = df.dropna()\n# oder Durchschnitt einsetzen\ndf['Age'].fillna(df['Age'].mean(), inplace=True)`
            },
            {
                id: 'py-ds-5',
                title: 'Aggregation & GroupBy',
                content: `# GroupBy\nDaten gruppieren und Aggregationsfunktionen anwenden (sum, mean, count, max).\n\nVergleichbar mit SQL GROUP BY.`,
                codeExample: `avg_age_by_city = df.groupby('City')['Age'].mean()`
            },
            {
                id: 'py-ds-6',
                title: 'Merging & Joins',
                content: `# Merging\nVerbinden von zwei DataFrames anhand eines Schlüssels.\n\nModi: 'inner', 'left', 'right', 'outer'.`,
                codeExample: `merged = pd.merge(users, orders, on='user_id', how='inner')`
            },
            {
                id: 'py-ds-7',
                title: 'Apply & Lambda',
                content: `# Apply\nAnwenden einer Funktion auf jede Zeile oder Spalte. Mächtig für komplexe Transformationen.`,
                codeExample: `df['Name_Upper'] = df['Name'].apply(lambda x: x.upper())`
            },
            {
                id: 'py-ds-8',
                title: 'Visualisierung Basics',
                content: `# Plotting\nPandas nutzt Matplotlib im Hintergrund.\n\nMethoden: \`.plot()\`, \`.hist()\`, \`.scatter()\`.`,
                codeExample: `import matplotlib.pyplot as plt\n\ndf['Age'].hist()\nplt.show()`
            }
        ],
        quiz: {
            id: 'q-py-2',
            passingScorePercent: 75,
            rewardPoints: 350,
            questions: [
                { id: '1', question: 'Was ist ein DataFrame?', options: ['Eine Tabelle mit Zeilen/Spalten', 'Ein Bildformat', 'Ein String'], correctAnswerIndex: 0 },
                { id: '2', question: 'Wie lädt man eine CSV?', options: ['pd.load_csv', 'pd.read_csv', 'pd.open'], correctAnswerIndex: 1 },
                { id: '3', question: 'Was macht groupby?', options: ['Sortiert Daten', 'Gruppiert Daten für Aggregationen', 'Löscht Duplikate'], correctAnswerIndex: 1 },
                { id: '4', question: 'Wie füllt man fehlende Werte?', options: ['fillmissing()', 'fillna()', 'repair()'], correctAnswerIndex: 1 },
                { id: '5', question: 'Welche Funktion verbindet zwei DataFrames?', options: ['pd.connect', 'pd.join', 'pd.merge'], correctAnswerIndex: 2 }
            ]
        }
    },
    {
        id: 'py-web',
        title: 'Webdev mit Flask',
        description: 'Baue Webanwendungen und APIs mit Flask.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.PYTHON,
        lessons: [
            {
                id: 'py-flask-1',
                title: 'Was ist Flask?',
                content: `# Flask\nEin "Micro-Framework" für Python. Es ist minimalistisch, aber erweiterbar.\n\nIdeal für kleine Apps, Prototypen und APIs.`,
                codeExample: `from flask import Flask\napp = Flask(__name__)`
            },
            {
                id: 'py-flask-2',
                title: 'Routing',
                content: `# Routen\nDer Decorator \`@app.route\` verbindet eine URL mit einer Python-Funktion (View).`,
                codeExample: `@app.route("/")\ndef home():\n    return "Hello Flask"`
            },
            {
                id: 'py-flask-3',
                title: 'Variable Rules',
                content: `# Dynamische URLs\nMan kann Parameter aus der URL extrahieren.`,
                codeExample: `@app.route("/user/<username>")\ndef profile(username):\n    return f"User: {username}"`
            },
            {
                id: 'py-flask-4',
                title: 'Templates (Jinja2)',
                content: `# HTML Templates\nStatt HTML Strings zurückzugeben, nutzt man \`render_template\`. Jinja2 erlaubt Logik im HTML.`,
                codeExample: `<!-- index.html -->\n<h1>Hallo {{ name }}</h1>\n\n# app.py\nreturn render_template("index.html", name="Max")`
            },
            {
                id: 'py-flask-5',
                title: 'HTTP Methoden',
                content: `# GET & POST\nStandardmäßig erlauben Routen nur GET. Für Formulare braucht man POST.`,
                codeExample: `@app.route("/login", methods=["GET", "POST"])\ndef login():\n    if request.method == "POST":\n        # logik...`
            },
            {
                id: 'py-flask-6',
                title: 'Request Object',
                content: `# Request Daten\nZugriff auf Form-Daten, Query-Parameter oder JSON.`,
                codeExample: `from flask import request\n\nname = request.form.get("username")\nsearch = request.args.get("q") # ?q=searchterm`
            },
            {
                id: 'py-flask-7',
                title: 'JSON APIs',
                content: `# APIs bauen\nFlask kann Dictionaries direkt als JSON zurückgeben (oder \`jsonify\` nutzen).`,
                codeExample: `@app.route("/api/data")\ndef get_data():\n    return {"status": "ok", "values": [1,2,3]}`
            },
            {
                id: 'py-flask-8',
                title: 'Static Files',
                content: `# CSS & JS\nStatische Dateien gehören in den Ordner \`static\`.`,
                codeExample: `<link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">`
            }
        ],
        quiz: {
            id: 'q-py-3',
            passingScorePercent: 70,
            rewardPoints: 400,
            questions: [
                { id: '1', question: 'Welcher Decorator definiert eine Route?', options: ['@app.url', '@app.route', '@app.path'], correctAnswerIndex: 1 },
                { id: '2', question: 'Wie heißt die Template Engine von Flask?', options: ['Pug', 'Handlebars', 'Jinja2'], correctAnswerIndex: 2 },
                { id: '3', question: 'Welches Objekt enthält Formulardaten?', options: ['response', 'session', 'request'], correctAnswerIndex: 2 },
                { id: '4', question: 'Wo speichert man CSS Dateien standardmäßig?', options: ['/assets', '/public', '/static'], correctAnswerIndex: 2 },
                { id: '5', question: 'Wie erlaubt man POST Requests?', options: ['methods=["POST"]', 'allow_post=True', 'post_only=True'], correctAnswerIndex: 0 }
            ]
        }
    },
    {
        id: 'py-ml',
        title: 'Machine Learning Intro',
        description: 'Scikit-Learn, Regression, Klassifikation und Preprocessing.',
        difficulty: Difficulty.PRO,
        category: Category.PYTHON,
        lessons: [
            {
                id: 'py-ml-1',
                title: 'Was ist ML?',
                content: `# Machine Learning\nComputer lernen aus Daten statt explizit programmiert zu werden.\n\n**Typen:**\n- Supervised (mit Labels)\n- Unsupervised (ohne Labels)\n- Reinforcement (Belohnungssystem)`,
                codeExample: `# Pseudocode\nmodel.fit(daten, lösungen)\nvorhersage = model.predict(neue_daten)`
            },
            {
                id: 'py-ml-2',
                title: 'NumPy Basics',
                content: `# NumPy\nDie Basis für ML. Schnelle Arrays und Matrizenoperationen.\n\nML Modelle erwarten meist NumPy Arrays als Input, keine Python Listen.`,
                codeExample: `import numpy as np\n\narr = np.array([1, 2, 3])\nmatrix = np.zeros((3,3))\nprint(arr * 2) # Vektoroperation`
            },
            {
                id: 'py-ml-3',
                title: 'Scikit-Learn Workflow',
                content: `# Scikit-Learn\nDer Standard für klassisches ML in Python.\n\n**Workflow:**\n1. Daten splitten (Train/Test)\n2. Modell wählen\n3. Fit (Training)\n4. Predict & Evaluate`,
                codeExample: `from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)`
            },
            {
                id: 'py-ml-4',
                title: 'Preprocessing',
                content: `# Skalierung\nViele Algorithmen (z.B. SVM, KNN) funktionieren schlecht, wenn Daten unterschiedliche Skalen haben (z.B. Alter vs Gehalt).\n\nLösung: StandardScaler.`,
                codeExample: `from sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)`
            },
            {
                id: 'py-ml-5',
                title: 'Lineare Regression',
                content: `# Lineare Regression\nVorhersage eines numerischen Wertes (z.B. Hauspreis).\n\nVersucht eine Gerade durch die Datenpunkte zu legen, die den Fehler minimiert.`,
                codeExample: `from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)`
            },
            {
                id: 'py-ml-6',
                title: 'Klassifikation',
                content: `# Klassifikation\nVorhersage einer Kategorie (z.B. Spam/Nicht-Spam).\n\nBeliebte Algorithmen: Decision Trees, Random Forest, SVM.`,
                codeExample: `from sklearn.ensemble import RandomForestClassifier\nclf = RandomForestClassifier()\nclf.fit(X_train, y_train)`
            },
            {
                id: 'py-ml-7',
                title: 'Evaluation',
                content: `# Metriken\nWie gut ist das Modell?\n\n- **Accuracy**: % richtig (Vorsicht bei ungleichen Klassen!)\n- **Confusion Matrix**: Wo macht es Fehler?\n- **MSE**: Mean Squared Error (bei Regression)`,
                codeExample: `from sklearn.metrics import accuracy_score\nprint(accuracy_score(y_test, y_pred))`
            },
            {
                id: 'py-ml-8',
                title: 'Modell Speichern',
                content: `# Persistence\nTrainierte Modelle können gespeichert und später geladen werden.\n\nTools: \`pickle\` oder \`joblib\`.`,
                codeExample: `import joblib\n# Speichern\njoblib.dump(model, 'mein_modell.pkl')\n# Laden\nloaded_model = joblib.load('mein_modell.pkl')`
            }
        ],
        quiz: {
            id: 'q-py-4',
            passingScorePercent: 80,
            rewardPoints: 600,
            questions: [
                { id: '1', question: 'Was ist Supervised Learning?', options: ['Lernen mit Labels (Lösungen)', 'Lernen ohne Daten', 'Lernen durch Ausprobieren'], correctAnswerIndex: 0 },
                { id: '2', question: 'Welche Library ist Standard für klassisches ML?', options: ['Pandas', 'Scikit-Learn', 'React'], correctAnswerIndex: 1 },
                { id: '3', question: 'Was tut model.fit()?', options: ['Testet das Modell', 'Trainiert das Modell', 'Löscht das Modell'], correctAnswerIndex: 1 },
                { id: '4', question: 'Warum skaliert man Daten?', options: ['Damit sie weniger Platz brauchen', 'Damit Algorithmen besser konvergieren', 'Damit sie schöner aussehen'], correctAnswerIndex: 1 },
                { id: '5', question: 'Welche Metrik nutzt man für Regression?', options: ['Accuracy', 'Mean Squared Error (MSE)', 'F1-Score'], correctAnswerIndex: 1 },
                { id: '6', question: 'Was macht train_test_split?', options: ['Teilt Daten in Training und Prüfung', 'Dupliziert Daten', 'Löscht kaputte Daten'], correctAnswerIndex: 0 }
            ]
        }
    },
    {
        id: 'py-auto',
        title: 'Automatisierung & Scripting',
        description: 'Dateisystem, Web Scraping, APIs und Systembefehle.',
        difficulty: Difficulty.INTERMEDIATE,
        category: Category.PYTHON,
        lessons: [
            {
                id: 'py-auto-1',
                title: 'OS Modul',
                content: `# Betriebssystem\nMit dem \`os\` Modul kannst du Ordner erstellen, Dateien umbenennen und Pfade verwalten.`,
                codeExample: `import os\n\ncurrent_dir = os.getcwd()\nfiles = os.listdir('.')\nos.mkdir('backup')`
            },
            {
                id: 'py-auto-2',
                title: 'Shutil',
                content: `# Shell Utilities\nFür High-Level Dateioperationen wie Kopieren oder Verschieben von ganzen Ordnern.`,
                codeExample: `import shutil\n\nshutil.copy('source.txt', 'dest.txt')\nshutil.make_archive('backup', 'zip', 'data_folder')`
            },
            {
                id: 'py-auto-3',
                title: 'HTTP Requests',
                content: `# Requests Library\nDer Standard für HTTP in Python (muss installiert werden: \`pip install requests\`). Viel einfacher als \`urllib\`.`,
                codeExample: `import requests\n\nresp = requests.get('https://api.github.com')\nif resp.status_code == 200:\n    print(resp.json())`
            },
            {
                id: 'py-auto-4',
                title: 'Web Scraping Basics',
                content: `# BeautifulSoup\nHTML parsen und Daten extrahieren.\n\n1. HTML holen (requests)\n2. Parsen (BeautifulSoup)\n3. Elemente finden`,
                codeExample: `from bs4 import BeautifulSoup\n\nsoup = BeautifulSoup(html_content, 'html.parser')\ntitle = soup.find('h1').text`
            },
            {
                id: 'py-auto-5',
                title: 'JSON Parsing',
                content: `# JSON\nPython hat eingebauten JSON Support.`,
                codeExample: `import json\n\ndata = '{"name": "Max", "id": 1}'\nparsed = json.loads(data)\n\nstringified = json.dumps(parsed, indent=2)`
            },
            {
                id: 'py-auto-6',
                title: 'CSV Verarbeitung',
                content: `# CSV Modul\nWenn man kein Pandas nutzen möchte, reicht das eingebaute \`csv\` Modul für einfache Scripts.`,
                codeExample: `import csv\n\nwith open('data.csv') as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row)`
            },
            {
                id: 'py-auto-7',
                title: 'Subprocess',
                content: `# Systembefehle\nAndere Programme oder Shell-Befehle ausführen.`,
                codeExample: `import subprocess\n\nsubprocess.run(["ls", "-l"])\n# oder output fangen\nres = subprocess.check_output(["echo", "Hello"])`
            },
            {
                id: 'py-auto-8',
                title: 'Environment Variables',
                content: `# Config & Secrets\nSensible Daten (API Keys) niemals hardcoden! Nutze \`os.environ\`.`,
                codeExample: `import os\napi_key = os.environ.get('API_KEY')\n\nif not api_key:\n    raise Exception("API Key fehlt!")`
            }
        ],
        quiz: {
            id: 'q-py-5',
            passingScorePercent: 70,
            rewardPoints: 300,
            questions: [
                { id: '1', question: 'Welche Lib nutzt man bevorzugt für HTTP Requests?', options: ['urllib', 'requests', 'http.client'], correctAnswerIndex: 1 },
                { id: '2', question: 'Wofür ist BeautifulSoup?', options: ['HTML Parsing/Scraping', 'Bilder bearbeiten', 'Datenbanken'], correctAnswerIndex: 0 },
                { id: '3', question: 'Wie liest man JSON ein?', options: ['json.read()', 'json.parse()', 'json.loads()'], correctAnswerIndex: 2 },
                { id: '4', question: 'Wie führt man einen Shell-Befehl aus?', options: ['os.system', 'subprocess.run', 'Beides möglich'], correctAnswerIndex: 2 },
                { id: '5', question: 'Wie greift man auf Env-Variablen zu?', options: ['os.environ.get()', 'env.read()', 'config.get()'], correctAnswerIndex: 0 }
            ]
        }
    }
];