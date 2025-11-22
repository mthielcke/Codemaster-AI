import { UserProfile, RANKS } from '../types';

const STORAGE_KEY = 'ts_masterclass_user';

const DEFAULT_PROFILE: UserProfile = {
  totalPoints: 0,
  completedCourseIds: [],
  rank: RANKS[0].name
};

export const getUserProfile = (): UserProfile => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return DEFAULT_PROFILE;
  try {
    return JSON.parse(stored);
  } catch {
    return DEFAULT_PROFILE;
  }
};

export const calculateRank = (points: number): string => {
  // Find the highest rank where minPoints is <= current points
  const rank = [...RANKS].reverse().find(r => points >= r.minPoints);
  return rank ? rank.name : RANKS[0].name;
};

export const saveUserProfile = (profile: UserProfile): void => {
  const updatedProfile = {
    ...profile,
    rank: calculateRank(profile.totalPoints)
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProfile));
};

export const addPoints = (points: number, courseId: string): UserProfile => {
  const current = getUserProfile();
  
  // Prevent double points for same course? 
  // For now, let's say you only get points if you haven't completed it before
  if (current.completedCourseIds.includes(courseId)) {
    return current;
  }

  const newProfile: UserProfile = {
    ...current,
    totalPoints: current.totalPoints + points,
    completedCourseIds: [...current.completedCourseIds, courseId]
  };

  saveUserProfile(newProfile);
  return newProfile; // Returns updated profile with new rank calculated in save
};