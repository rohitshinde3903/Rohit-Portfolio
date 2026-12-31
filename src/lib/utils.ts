import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (ClassValue | string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export const RESUME_URL = '/resume/Rohit_Shinde_AI_Engineer.pdf';
export const RESUME_FILENAME = 'Rohit_Shinde_AI_Engineer.pdf';

export function openResume(e?: React.MouseEvent) {
  if (e) {
    e.preventDefault();
  }
  window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
}
