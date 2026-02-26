export interface SubjectMeta {
  name: string;
  emoji: string;
  colorClass: string;
  bgLight: string;
  textColor: string;
  borderColor: string;
}

export const SUBJECT_META: Record<string, SubjectMeta> = {
  Math: {
    name: "Math",
    emoji: "➗",
    colorClass: "subject-math",
    bgLight: "bg-blue-100",
    textColor: "text-blue-700",
    borderColor: "border-blue-300",
  },
  Science: {
    name: "Science",
    emoji: "🔬",
    colorClass: "subject-science",
    bgLight: "bg-emerald-100",
    textColor: "text-emerald-700",
    borderColor: "border-emerald-300",
  },
  History: {
    name: "History",
    emoji: "📜",
    colorClass: "subject-history",
    bgLight: "bg-amber-100",
    textColor: "text-amber-700",
    borderColor: "border-amber-300",
  },
  English: {
    name: "English",
    emoji: "📚",
    colorClass: "subject-english",
    bgLight: "bg-purple-100",
    textColor: "text-purple-700",
    borderColor: "border-purple-300",
  },
  Geography: {
    name: "Geography",
    emoji: "🌍",
    colorClass: "subject-geo",
    bgLight: "bg-teal-100",
    textColor: "text-teal-700",
    borderColor: "border-teal-300",
  },
  Art: {
    name: "Art",
    emoji: "🎨",
    colorClass: "subject-art",
    bgLight: "bg-pink-100",
    textColor: "text-pink-700",
    borderColor: "border-pink-300",
  },
  Music: {
    name: "Music",
    emoji: "🎵",
    colorClass: "subject-music",
    bgLight: "bg-violet-100",
    textColor: "text-violet-700",
    borderColor: "border-violet-300",
  },
  "Computer Science": {
    name: "Computer Science",
    emoji: "💻",
    colorClass: "subject-cs",
    bgLight: "bg-indigo-100",
    textColor: "text-indigo-700",
    borderColor: "border-indigo-300",
  },
  "Physical Education": {
    name: "Physical Education",
    emoji: "⚽",
    colorClass: "subject-pe",
    bgLight: "bg-orange-100",
    textColor: "text-orange-700",
    borderColor: "border-orange-300",
  },
};

export const DEFAULT_SUBJECTS = [
  "Math",
  "Science",
  "History",
  "English",
  "Geography",
  "Art",
  "Music",
  "Computer Science",
  "Physical Education",
];

export function getSubjectMeta(name: string): SubjectMeta {
  return (
    SUBJECT_META[name] ?? {
      name,
      emoji: "📖",
      colorClass: "",
      bgLight: "bg-gray-100",
      textColor: "text-gray-700",
      borderColor: "border-gray-300",
    }
  );
}

// Maps subject colors for pill/badge display
export const SUBJECT_GRADIENT: Record<string, string> = {
  Math: "from-blue-400 to-blue-600",
  Science: "from-emerald-400 to-emerald-600",
  History: "from-amber-400 to-amber-600",
  English: "from-purple-400 to-purple-600",
  Geography: "from-teal-400 to-teal-600",
  Art: "from-pink-400 to-pink-600",
  Music: "from-violet-400 to-violet-600",
  "Computer Science": "from-indigo-400 to-indigo-600",
  "Physical Education": "from-orange-400 to-orange-600",
};

export const SUBJECT_SOLID: Record<string, string> = {
  Math: "bg-blue-500",
  Science: "bg-emerald-500",
  History: "bg-amber-500",
  English: "bg-purple-500",
  Geography: "bg-teal-500",
  Art: "bg-pink-500",
  Music: "bg-violet-500",
  "Computer Science": "bg-indigo-500",
  "Physical Education": "bg-orange-500",
};
