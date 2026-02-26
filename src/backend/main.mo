import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Score "mo:core/Int";
import Runtime "mo:core/Runtime";

actor {
  type Lesson = {
    title : Text;
    content : Text;
    grade : Nat;
  };

  type QuizQuestion = {
    question : Text;
    options : [Text];
    correctAnswer : Nat;
  };

  type LessonRecord = {
    subject : Text;
    grade : Nat;
  };

  type UserProfile = {
    displayName : Text;
    grade : Nat;
    totalScore : Nat;
    lessonsCompleted : List.List<LessonRecord>;
  };

  type UserProfileView = {
    displayName : Text;
    grade : Nat;
    totalScore : Nat;
    lessonsCompleted : [LessonRecord];
  };

  let subjects = List.fromArray(["Math", "Science", "History", "English", "Geography", "Art", "Music", "Computer Science", "Physical Education"]);
  let lessons = Map.empty<Text, [Lesson]>();
  let quizzes = Map.empty<Text, [QuizQuestion]>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let userScores = Map.empty<Principal, List.List<{ subject : Text; grade : Nat; score : Nat }>>();

  module UserProfile {
    public func compare(userProfile1 : UserProfile, userProfile2 : UserProfile) : Order.Order {
      Nat.compare(userProfile2.totalScore, userProfile1.totalScore);
    };
  };

  public query ({ caller }) func getSubjects() : async [Text] {
    subjects.toArray();
  };

  public query ({ caller }) func getLessons(subject : Text, grade : Nat) : async [Lesson] {
    switch (lessons.get(subject)) {
      case (null) { [] };
      case (?subjectLessons) {
        subjectLessons.filter(func(lesson) { lesson.grade == grade });
      };
    };
  };

  public query ({ caller }) func getQuizQuestions(subject : Text, grade : Nat) : async [QuizQuestion] {
    switch (quizzes.get(subject)) {
      case (null) { [] };
      case (?questions) { questions };
    };
  };

  public shared ({ caller }) func completeLesson(subject : Text, grade : Nat) : async () {
    let profile = internalGetUserProfile(caller);

    let updatedLessons = List.fromArray<LessonRecord>(profile.lessonsCompleted.toArray());
    updatedLessons.add({ subject; grade });

    let updatedProfile = {
      displayName = profile.displayName;
      grade = profile.grade;
      totalScore = profile.totalScore;
      lessonsCompleted = updatedLessons;
    };

    userProfiles.add(caller, updatedProfile);
  };

  public shared ({ caller }) func submitQuizScore(subject : Text, grade : Nat, score : Nat) : async () {
    let profile = internalGetUserProfile(caller);
    let currentScores = userScores.get(caller);

    let scoreRecord = { subject; grade; score };
    let updatedScores = switch (currentScores) {
      case (null) {
        let newList = List.empty<{ subject : Text; grade : Nat; score : Nat }>();
        newList.add(scoreRecord);
        newList;
      };
      case (?scores) {
        scores.add(scoreRecord);
        scores;
      };
    };

    userScores.add(caller, updatedScores);

    let newTotalScore = updatedScores.toArray().foldLeft(0, func(acc, s) { acc + s.score });
    let updatedProfile = {
      displayName = profile.displayName;
      grade = profile.grade;
      totalScore = newTotalScore;
      lessonsCompleted = List.fromArray<LessonRecord>(profile.lessonsCompleted.toArray());
    };
    userProfiles.add(caller, updatedProfile);
  };

  public query ({ caller }) func getLeaderboard() : async [{ displayName : Text; score : Nat }] {
    userProfiles.values().toArray().sort().sliceToArray(0, 10).map(
      func(p) {
        {
          displayName = p.displayName;
          score = p.totalScore;
        };
      }
    );
  };

  public shared ({ caller }) func setProfile(displayName : Text, grade : Nat) : async () {
    let existingProfile = userProfiles.get(caller);

    let updatedProfile = switch (existingProfile) {
      case (null) {
        {
          displayName;
          grade;
          totalScore = 0;
          lessonsCompleted = List.empty<LessonRecord>();
        };
      };
      case (?profile) {
        {
          displayName;
          grade;
          totalScore = profile.totalScore;
          lessonsCompleted = List.fromArray<LessonRecord>(profile.lessonsCompleted.toArray());
        };
      };
    };

    userProfiles.add(caller, updatedProfile);
  };

  public query ({ caller }) func getProfile() : async UserProfileView {
    let profile = internalGetUserProfile(caller);
    {
      displayName = profile.displayName;
      grade = profile.grade;
      totalScore = profile.totalScore;
      lessonsCompleted = profile.lessonsCompleted.toArray();
    };
  };

  func internalGetUserProfile(caller : Principal) : UserProfile {
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User profile not set") };
      case (?profile) { profile };
    };
  };
};
