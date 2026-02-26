import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type { Lesson, QuizQuestion, UserProfileView } from "../backend.d";

// ---- Profile ----
export function useGetProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfileView>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getProfile();
    },
    enabled: !!actor && !isFetching,
    retry: 1,
  });
}

// ---- Subjects ----
export function useGetSubjects() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["subjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSubjects();
    },
    enabled: !!actor && !isFetching,
  });
}

// ---- Lessons ----
export function useGetLessons(subject: string, grade: number) {
  const { actor, isFetching } = useActor();
  return useQuery<Lesson[]>({
    queryKey: ["lessons", subject, grade],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLessons(subject, BigInt(grade));
    },
    enabled: !!actor && !isFetching && !!subject && grade > 0,
  });
}

// ---- Quiz Questions ----
export function useGetQuizQuestions(subject: string, grade: number) {
  const { actor, isFetching } = useActor();
  return useQuery<QuizQuestion[]>({
    queryKey: ["quiz", subject, grade],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuizQuestions(subject, BigInt(grade));
    },
    enabled: !!actor && !isFetching && !!subject && grade > 0,
  });
}

// ---- Leaderboard ----
export function useGetLeaderboard() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<{ displayName: string; score: bigint }>>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard();
    },
    enabled: !!actor && !isFetching,
  });
}

// ---- Mutations ----
export function useSetProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      displayName,
      grade,
    }: {
      displayName: string;
      grade: number;
    }) => {
      if (!actor) throw new Error("No actor");
      await actor.setProfile(displayName, BigInt(grade));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

export function useCompleteLesson() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      subject,
      grade,
    }: {
      subject: string;
      grade: number;
    }) => {
      if (!actor) throw new Error("No actor");
      await actor.completeLesson(subject, BigInt(grade));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

export function useSubmitQuizScore() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      subject,
      grade,
      score,
    }: {
      subject: string;
      grade: number;
      score: number;
    }) => {
      if (!actor) throw new Error("No actor");
      await actor.submitQuizScore(subject, BigInt(grade), BigInt(score));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });
}
