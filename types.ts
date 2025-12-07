
export interface PromptResult {
  englishPrompt: string;
  explanation: string;
  technicalDetails: string;
}

export type Language = 'vi' | 'en' | 'zh';

export enum MotionLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CINEMATIC = 'Cinematic'
}

export enum CameraStyle {
  STATIC = 'Static',
  PAN = 'Pan',
  ZOOM = 'Zoom',
  HANDHELD = 'Handheld',
  DRONE = 'Drone/Flycam'
}
