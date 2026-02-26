import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfileView {
    displayName: string;
    totalScore: bigint;
    grade: bigint;
    lessonsCompleted: Array<LessonRecord>;
}
export interface LessonRecord {
    subject: string;
    grade: bigint;
}
export interface Lesson {
    title: string;
    content: string;
    grade: bigint;
}
export interface QuizQuestion {
    question: string;
    correctAnswer: bigint;
    options: Array<string>;
}
export interface backendInterface {
    completeLesson(subject: string, grade: bigint): Promise<void>;
    getLeaderboard(): Promise<Array<{
        displayName: string;
        score: bigint;
    }>>;
    getLessons(subject: string, grade: bigint): Promise<Array<Lesson>>;
    getProfile(): Promise<UserProfileView>;
    getQuizQuestions(subject: string, grade: bigint): Promise<Array<QuizQuestion>>;
    getSubjects(): Promise<Array<string>>;
    setProfile(displayName: string, grade: bigint): Promise<void>;
    submitQuizScore(subject: string, grade: bigint, score: bigint): Promise<void>;
}
