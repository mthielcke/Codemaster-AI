import { Lesson } from '../types';

// Helper to generate placeholder lessons for courses not yet fully detailed
export const generateLessons = (count: number, prefix: string, lang: string): Lesson[] => {
    const lessons: Lesson[] = [];
    for (let i = 0; i < count; i++) {
        lessons.push({
            id: `${prefix}-${i}`,
            title: `Lektion ${i + 1}: Vertiefung in ${lang}`,
            content: `
# ${lang} Praxis: Teil ${i + 1}

In dieser Lektion vertiefen wir das Verständnis für **${lang}**.

## Kernkonzepte
1. Struktur und Syntax
2. Best Practices in ${lang}
3. Fehlerbehandlung

Dies ist eine Platzhalter-Lektion. Wir arbeiten daran, diese Kurse bald mit hochwertigem Inhalt zu füllen.
            `,
            codeExample: `// Beispiel Code für Lektion ${i+1} in ${lang}
function demo${i}() {
    console.log("Learning ${lang}...");
    // Implement logic here
}
`
        });
    }
    return lessons;
};